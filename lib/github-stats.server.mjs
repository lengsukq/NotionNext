// Public GitHub data only; no access token is needed or exposed.
const API = 'https://api.github.com'
const OWNER = 'lengsukq'
const BOT = 'wangrongding/wechat-bot'
const PAGE_SIZE = 100
const MAX_PAGES = 10
export const CACHE_SECONDS = 3600
export const RETRY_SECONDS = 300
const TIMEOUT_MS = 5000

function isRepo(repo) {
  return repo && typeof repo.full_name === 'string' &&
    typeof repo.private === 'boolean' && typeof repo.fork === 'boolean' &&
    Number.isSafeInteger(repo.stargazers_count) && repo.stargazers_count >= 0 &&
    Number.isSafeInteger(repo.forks_count) && repo.forks_count >= 0
}

async function getJson(fetcher, path, signal) {
  const response = await fetcher(API + path, {
    headers: { Accept: 'application/vnd.github+json', 'X-GitHub-Api-Version': '2022-11-28' },
    signal
  })
  if (!response.ok) throw new Error('GitHub HTTP ' + response.status)
  return response.json()
}

async function getPublicRepos(fetcher, signal) {
  const repos = new Map()
  for (let page = 1; page <= MAX_PAGES; page++) {
    const batch = await getJson(fetcher, '/users/' + OWNER + '/repos?type=owner&per_page=' + PAGE_SIZE + '&page=' + page, signal)
    if (!Array.isArray(batch) || !batch.every(isRepo)) throw new Error('Invalid repository list')
    for (const repo of batch) {
      const key = repo.full_name.toLowerCase()
      if (!repo.private && key.startsWith(OWNER + '/')) repos.set(key, repo)
    }
    if (batch.length < PAGE_SIZE) return [...repos.values()]
  }
  throw new Error('Repository pagination limit reached')
}

export async function fetchGithubStats(fallback, fetcher = fetch, now = Date.now) {
  const signal = AbortSignal.timeout(TIMEOUT_MS)
  const [repos, bot] = await Promise.all([
    getPublicRepos(fetcher, signal),
    getJson(fetcher, '/repos/' + BOT, signal)
  ])
  if (!isRepo(bot) || bot.private || bot.full_name.toLowerCase() !== BOT) throw new Error('Invalid contributed repository')
  const originals = repos.filter(repo => !repo.fork)
  const sum = (list, field) => list.reduce((total, repo) => total + repo[field], 0)
  const featured = Object.fromEntries([...repos, bot]
    .filter(repo => Object.hasOwn(fallback.repos, repo.full_name.toLowerCase()))
    .map(repo => [repo.full_name.toLowerCase(), { stars: repo.stargazers_count, forks: repo.forks_count }]))
  if (Object.keys(featured).length !== Object.keys(fallback.repos).length) throw new Error('Incomplete featured repository list')
  return {
    snapshotDate: new Date(now()).toISOString(),
    totalRepos: repos.length, originalRepos: originals.length,
    totalStars: sum(repos, 'stargazers_count'), originalStars: sum(originals, 'stargazers_count'),
    totalForks: sum(repos, 'forks_count'), repos: featured
  }
}

// Single-flight refresh: concurrent requests share one GitHub lookup. Keep last
// good data and its actual timestamp if GitHub is offline or rate-limited.
export function createStatsCache(fallback, { fetcher = fetch, now = Date.now, warn = console.warn } = {}) {
  let stats = fallback
  let expiresAt = 0
  let isFresh = false
  let pending
  return async function getStats() {
    if (now() < expiresAt) return { stats, isFresh }
    if (pending) return pending
    pending = (async () => {
      try {
        stats = await fetchGithubStats(fallback, fetcher, now)
        isFresh = true
        expiresAt = now() + CACHE_SECONDS * 1000
      } catch (error) {
        warn('GitHub portfolio refresh failed:', error.message)
        isFresh = false
        expiresAt = now() + RETRY_SECONDS * 1000
      }
      return { stats, isFresh }
    })()
    try { return await pending } finally { pending = undefined }
  }
}
