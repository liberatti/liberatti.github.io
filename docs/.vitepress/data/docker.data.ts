export interface DockerRepoStats {
  name: string
  fullName: string
  description: string
  pulls: number
  pullsFormatted: string
  dockerHubUrl: string
  badgeUrl: string
}

export interface DockerStats {
  totalPulls: number
  totalPullsFormatted: string
  totalBadgeUrl: string
  repos: DockerRepoStats[]
}

declare const data: DockerStats
export { data }

const DOCKER_USER = 'liberatti'
const FALLBACK_REPOS: Array<{ name: string; description: string; pulls: number }> = [
  {
    name: 'nxguard',
    description:
      'NXGuard is a high-performance, secure API Gateway and Reverse Proxy powered by Nginx',
    pulls: 9176
  },
  {
    name: 'ipxa',
    description: 'IP Reputation and Network Intelligence Monitoring',
    pulls: 6821
  },
  {
    name: 'mt5bridge',
    description:
      'Headless Docker designed to run MetaTrader 5 (MT5), exposing all official methods through a REST API',
    pulls: 1897
  },
  {
    name: 'linkon',
    description:
      'Fast, secure public ingress and automated routing for WireGuard® endpoints.',
    pulls: 737
  }
]

function formatCount(count: number): string {
  if (count >= 1_000_000) {
    return `${(count / 1_000_000).toFixed(1).replace(/\.0$/, '')}M`
  }
  if (count >= 1_000) {
    return `${(count / 1_000).toFixed(1).replace(/\.0$/, '')}k`
  }
  return String(count)
}

function buildStats(
  items: Array<{ name: string; description: string; pulls: number }>
): DockerStats {
  const repos: DockerRepoStats[] = items
    .sort((a, b) => b.pulls - a.pulls)
    .map((item) => ({
      name: item.name,
      fullName: `${DOCKER_USER}/${item.name}`,
      description: item.description,
      pulls: item.pulls,
      pullsFormatted: formatCount(item.pulls),
      dockerHubUrl: `https://hub.docker.com/r/${DOCKER_USER}/${item.name}`,
      badgeUrl: `https://img.shields.io/docker/pulls/${DOCKER_USER}/${item.name}?style=flat-square&logo=docker&logoColor=white&color=2496ED&label=Docker%20Pulls`
    }))

  const totalPulls = repos.reduce((sum, repo) => sum + repo.pulls, 0)
  const totalPullsFormatted = formatCount(totalPulls)
  const totalBadgeUrl = `https://img.shields.io/badge/Docker%20Pulls-${encodeURIComponent(totalPullsFormatted)}-2496ED?style=flat-square&logo=docker&logoColor=white`

  return {
    totalPulls,
    totalPullsFormatted,
    totalBadgeUrl,
    repos
  }
}

export default {
  async load(): Promise<DockerStats> {
    try {
      const items: Array<{ name: string; description: string; pulls: number }> = []
      let nextUrl: string | null =
        `https://hub.docker.com/v2/repositories/${DOCKER_USER}/?page_size=100`

      while (nextUrl) {
        const res = await fetch(nextUrl, {
          headers: { Accept: 'application/json' },
          signal: AbortSignal.timeout(10_000)
        })
        if (!res.ok) {
          throw new Error(`Docker Hub API responded with ${res.status}`)
        }
        const json = (await res.json()) as {
          next?: string | null
          results?: Array<{
            name: string
            description?: string
            pull_count?: number
          }>
        }
        for (const repo of json.results ?? []) {
          items.push({
            name: repo.name,
            description: repo.description ?? '',
            pulls: repo.pull_count ?? 0
          })
        }
        nextUrl = json.next ?? null
      }

      if (items.length === 0) {
        return buildStats(FALLBACK_REPOS)
      }

      return buildStats(items)
    } catch (error) {
      console.warn('[docker.data] Failed to fetch Docker Hub stats, using fallback:', error)
      return buildStats(FALLBACK_REPOS)
    }
  }
}
