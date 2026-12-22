const platformProfiles = [
  {
    name: 'LeetCode',
    handle: 'bind_anjali17',
    profile: 'https://leetcode.com/u/bind_anjali17/',
  },
  {
    name: 'CodeChef',
    handle: 'bindanjali98',
    profile: 'https://www.codechef.com/users/bindanjali98',
  },
  {
    name: 'Codeforces',
    handle: 'anjalibind17',
    profile: 'https://codeforces.com/profile/anjalibind17',
  },
  {
    name: 'GeeksforGeeks',
    handle: 'anjali513',
    profile: 'https://www.geeksforgeeks.org/profile/anjali513?tab=activity',
  },
]

const fetchJson = async (url, options = {}) => {
  const response = await fetch(url, {
    ...options,
    headers: {
      'User-Agent': 'Mozilla/5.0 Portfolio Stats Fetcher',
      ...options.headers,
    },
    cache: 'no-store',
    signal: AbortSignal.timeout(8000),
  })

  if (!response.ok) throw new Error(`Request failed with ${response.status}`)
  return response.json()
}

const fetchText = async (url) => {
  const response = await fetch(url, {
    cache: 'no-store',
    signal: AbortSignal.timeout(8000),
    headers: {
      'User-Agent': 'Mozilla/5.0 Portfolio Stats Fetcher',
    },
  })

  if (!response.ok) throw new Error(`Request failed with ${response.status}`)
  return response.text()
}

const readBetween = (text, pattern) => {
  const match = text.match(pattern)
  return match ? match[1].trim() : null
}

const toNumber = (value) => {
  if (value === null || value === undefined || value === '') return null
  const number = Number(String(value).replace(/,/g, '').replace(/[^\d.]/g, ''))
  return Number.isFinite(number) ? number : null
}

const getCodeChefStars = (rating) => {
  if (!rating) return null
  if (rating >= 2500) return '7 Star'
  if (rating >= 2200) return '6 Star'
  if (rating >= 2000) return '5 Star'
  if (rating >= 1800) return '4 Star'
  if (rating >= 1600) return '3 Star'
  if (rating >= 1400) return '2 Star'
  return '1 Star'
}

const getLeetCodeStats = async ({ handle, name, profile }) => {
  const query = `
    query userProfile($username: String!) {
      matchedUser(username: $username) {
        submitStatsGlobal {
          acSubmissionNum {
            difficulty
            count
          }
        }
        profile {
          ranking
        }
      }
      userContestRanking(username: $username) {
        rating
        globalRanking
      }
    }
  `

  const payload = await fetchJson('https://leetcode.com/graphql/', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Referer: profile,
    },
    body: JSON.stringify({ query, variables: { username: handle } }),
  })

  const solved = payload.data?.matchedUser?.submitStatsGlobal?.acSubmissionNum?.find((item) => item.difficulty === 'All')?.count
  const contestRating = payload.data?.userContestRanking?.rating
  const ranking = payload.data?.matchedUser?.profile?.ranking || payload.data?.userContestRanking?.globalRanking

  return {
    name,
    handle,
    profile,
    solved: solved ?? null,
    rating: contestRating ? Math.round(contestRating) : null,
    rank: ranking || null,
  }
}

const getCodeChefStats = async ({ handle, name, profile }) => {
  const html = await fetchText(profile)
  const rating = readBetween(html, /class="rating-number">([^<]+)</)
  const stars = readBetween(html, /class="rating-star">([^<]+)</)
  const highestRating = readBetween(html, /Highest Rating[\s\S]*?(\d{3,5})/i)
  const solved = readBetween(html, /Total Problems Solved[\s\S]*?([\d,]+)/i)
  const rank = readBetween(html, /Global Rank[\s\S]*?([\d,]+)/i)
  const numericRating = toNumber(rating)
  const numericHighestRating = toNumber(highestRating)

  return {
    name,
    handle,
    profile,
    solved: toNumber(solved),
    rating: numericRating,
    highestRating: numericHighestRating || numericRating,
    stars: stars || getCodeChefStars(numericRating),
    rank: toNumber(rank),
  }
}

const getCodeforcesStats = async ({ handle, name, profile }) => {
  const [userInfo, submissions] = await Promise.all([
    fetchJson(`https://codeforces.com/api/user.info?handles=${handle}`),
    fetchJson(`https://codeforces.com/api/user.status?handle=${handle}`),
  ])

  if (!Array.isArray(submissions.result)) throw new Error('Missing submissions')
  const user = userInfo.result?.[0] || {}
  const solvedSet = new Set(
    (submissions.result || [])
      .filter((submission) => submission.verdict === 'OK' && submission.problem)
      .map((submission) => `${submission.problem.contestId || 'gym'}-${submission.problem.index}`),
  )

  return {
    name,
    handle,
    profile,
    solved: solvedSet.size,
    rating: user.rating || null,
    maxRating: user.maxRating || null,
    rank: user.rank || null,
  }
}

const getGeeksForGeeksStats = async (platform) => {
  // GFG embeds the profile fields in an escaped JSON string.
  const html = (await fetchText(platform.profile)).replace(/\\"/g, '"')
  return {
    ...platform,
    solved: toNumber(readBetween(html, /"total_problems_solved":\s*(\d+)/)),
    score: toNumber(readBetween(html, /"score":\s*(\d+)/)),
    monthlyScore: toNumber(readBetween(html, /"monthly_score":\s*(\d+)/)),
  }
}

export const getCodingPlatformStats = async () => {
  const fetchers = {
    LeetCode: getLeetCodeStats,
    CodeChef: getCodeChefStats,
    Codeforces: getCodeforcesStats,
    GeeksforGeeks: getGeeksForGeeksStats,
  }

  const settled = await Promise.allSettled(
    platformProfiles.map((platform) => fetchers[platform.name](platform)),
  )

  return settled.map((result, index) => {
    if (result.status === 'fulfilled' && Number.isInteger(result.value.solved)) return result.value

    return {
      ...platformProfiles[index],
      error: 'Stats unavailable right now',
    }
  })
}

export default async function handler(request, response) {
  if (request.method !== 'GET') {
    response.setHeader('Allow', 'GET')
    return response.status(405).json({ error: 'Method not allowed.' })
  }

  const platforms = await getCodingPlatformStats()
  response.setHeader('Cache-Control', 'no-store, max-age=0')
  return response.status(200).json({
    platforms,
    updatedAt: new Date().toISOString(),
  })
}
