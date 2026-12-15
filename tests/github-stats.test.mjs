import test from 'node:test'
import assert from 'node:assert/strict'
import { createStatsCache, fetchGithubStats, CACHE_SECONDS, RETRY_SECONDS } from '../lib/github-stats.server.mjs'

const repo = (name, stars, fork = false, isPrivate = false) => ({
  full_name: name, stargazers_count: stars, forks_count: 1, fork, private: isPrivate
})
const bot = repo('wangrongding/wechat-bot', 11595)
const opal = repo('lengsukq/OpalDesk', 418)
const coding = repo('lengsukq/coding-tools-mcp', 90, true)
const fallback = {
  snapshotDate: '2026-12-08T00:00:00Z',
  totalRepos: 2, originalRepos: 1, totalStars: 246, originalStars: 208, totalForks: 17,
  repos: {
    'lengsukq/opaldesk': { stars: 208, forks: 13 },
    'lengsukq/coding-tools-mcp': { stars: 38, forks: 4 },
    'wangrongding/wechat-bot': { stars: 11588, forks: 1308 }
  }
}
const successful = url => new Response(JSON.stringify(url.includes('/users/') ? [opal, coding] : bot))
test('public count and stars exclude contributed project and private repos', async () => {
  const stats = await fetchGithubStats(fallback, async url => new Response(JSON.stringify(
    url.includes('/users/') ? [opal, coding, repo('lengsukq/private', 1000, false, true)] : bot
  )))
  assert.equal(stats.totalStars, 508)
  assert.equal(stats.originalStars, 418)
  assert.equal(stats.totalRepos, 2)
  assert.equal(stats.repos['wangrongding/wechat-bot'].stars, 11595)
})
test('pagination includes all public repositories and does not double count', async () => {
  const first = [opal, ...Array.from({length:99}, (_, i) => repo('lengsukq/test-' + i, 1))]
  const stats = await fetchGithubStats(fallback, async url => new Response(JSON.stringify(
    url.includes('/repos/wangrongding') ? bot : url.endsWith('&page=1') ? first : [opal, coding]
  )))
  assert.equal(stats.totalRepos, 101)
  assert.equal(stats.totalStars, 607)
})
test('concurrent cold starts share a lookup and cache is refreshed after expiry', async () => {
  let count = 0
  let now = 100000
  const cache = createStatsCache(fallback, {now: () => now, fetcher: async url => { count++; return successful(url) }})
  const [a,b,c] = await Promise.all([cache(),cache(),cache()])
  assert.equal(count, 2)
  assert.equal(a.stats.totalStars, 508)
  assert.deepEqual(a,b)
  assert.deepEqual(a,c)
  await cache()
  assert.equal(count, 2)
  now += CACHE_SECONDS * 1000
  await cache()
  assert.equal(count, 4)
})
test('rate limiting preserves last good timestamp and backs off', async () => {
  let count = 0, now = 100000, fail = false
  const cache = createStatsCache(fallback, {now: () => now, warn: () => {}, fetcher: async url => {
    count++
    return fail ? new Response('', {status: 429}) : successful(url)
  }})
  const first = await cache()
  now += CACHE_SECONDS * 1000
  fail = true
  const second = await cache()
  assert.equal(second.isFresh, false)
  assert.deepEqual(second.stats, first.stats)
  await cache()
  assert.equal(count, 4)
  now += RETRY_SECONDS * 1000
  fail = false
  assert.equal((await cache()).isFresh, true)
  assert.equal(count, 6)
})
test('invalid data falls back without pretending it is current', async () => {
  for (const bad of [null, {}, [opal], [{...opal, stargazers_count: null}]]) {
    const cache = createStatsCache(fallback, { warn: () => {}, fetcher: async url =>
      new Response(JSON.stringify(url.includes('/users/') ? bad : bot)) })
    const result = await cache()
    assert.deepEqual(result, { stats: fallback, isFresh: false })
  }
})
