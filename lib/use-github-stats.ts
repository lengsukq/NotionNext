import { useEffect, useState } from 'react'
import { fallbackStats, type GithubStats } from './github-stats'

export function useGithubStats(): GithubStats {
  const [stats, setStats] = useState(fallbackStats)
  useEffect(() => {
    const controller = new AbortController()
    const timeout = setTimeout(() => controller.abort(), 8000)
    fetch('/api/github-stats', { signal: controller.signal })
      .then(response => {
        if (!response.ok) throw new Error('HTTP ' + response.status)
        return response.json() as Promise<GithubStats>
      })
      .then(next => {
        if (!controller.signal.aborted && Date.parse(next.snapshotDate) >= Date.parse(fallbackStats.snapshotDate)) setStats(next)
      })
      .catch(error => {
        if (!controller.signal.aborted) console.warn('GitHub stats unavailable; showing dated snapshot:', error)
      })
      .finally(() => clearTimeout(timeout))
    return () => { clearTimeout(timeout); controller.abort() }
  }, [])
  return stats
}
