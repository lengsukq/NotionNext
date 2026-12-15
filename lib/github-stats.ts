import snapshot from './github-stats.snapshot.json'

export interface RepoStats {
  stars: number
  forks: number
}

export interface GithubStats {
  snapshotDate: string
  totalRepos: number
  originalRepos: number
  totalStars: number
  originalStars: number
  totalForks: number
  repos: Record<string, RepoStats>
}

export const fallbackStats: GithubStats = snapshot

export function repoStats(stats: GithubStats, repo: string): RepoStats {
  const key = (repo.includes('/') ? repo : 'lengsukq/' + repo).toLowerCase()
  return stats.repos[key] ?? fallbackStats.repos[key] ?? { stars: 0, forks: 0 }
}

export function compactStars(stars: number): string {
  return stars >= 1000 ? (Math.floor(stars / 100) / 10).toFixed(1) + 'K+' : String(stars)
}

export function statsDate(stats: GithubStats): string {
  return stats.snapshotDate.slice(0, 10)
}
