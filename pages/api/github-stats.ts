import type { NextApiRequest, NextApiResponse } from 'next'
import { fallbackStats, type GithubStats } from '../../lib/github-stats'
import { CACHE_SECONDS, RETRY_SECONDS, createStatsCache } from '../../lib/github-stats.server.mjs'

const getStats = createStatsCache(fallbackStats)

export default async function handler(req: NextApiRequest, res: NextApiResponse<GithubStats | { error: string }>) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET')
    return res.status(405).json({ error: 'Method not allowed' })
  }
  const { stats, isFresh } = await getStats()
  const ttl = isFresh ? CACHE_SECONDS : RETRY_SECONDS
  res.setHeader('Cache-Control', 'public, max-age=60')
  res.setHeader('CDN-Cache-Control', 'public, s-maxage=' + ttl + ', stale-while-revalidate=86400')
  return res.status(200).json(stats)
}
