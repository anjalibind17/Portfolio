import { useCallback, useEffect, useRef, useState } from 'react'
import { FiArrowUpRight, FiRefreshCw } from 'react-icons/fi'
import { codingPlatforms } from '../assets/assets'
import { api } from '../lib/api'

const storageKey = 'portfolio.platforms.v1'
const refreshInterval = 60_000

function readSaved() {
  try {
    return JSON.parse(localStorage.getItem(storageKey)) || {}
  } catch {
    return {}
  }
}

function lastSync(value) {
  return new Date(value).toLocaleString('en-IN', {
    day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit',
  })
}

export const CodingPlatforms = () => {
  const [stats, setStats] = useState(readSaved)
  const [refreshing, setRefreshing] = useState(false)
  const [failed, setFailed] = useState([])
  const busy = useRef(false)
  const lastAttempt = useRef(0)

  const refresh = useCallback(async () => {
    if (busy.current) return
    busy.current = true
    lastAttempt.current = Date.now()
    setRefreshing(true)
    try {
      const { platforms, updatedAt } = await api.getCodingPlatforms()
      const valid = platforms.filter(item => !item.error && Number.isInteger(item.solved))
      const updates = Object.fromEntries(valid.map(item => [item.handle, { ...item, updatedAt }]))
      setStats(previous => ({ ...previous, ...updates }))
      setFailed(codingPlatforms.filter(item => !updates[item.handle]).map(item => item.handle))
    } catch {
      setFailed(codingPlatforms.map(item => item.handle))
    } finally {
      setRefreshing(false)
      busy.current = false
    }
  }, [])

  useEffect(() => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(stats))
    } catch {
      // Private browsing may disable persistent storage.
    }
  }, [stats])

  useEffect(() => {
    const onReturn = () => {
      if (!document.hidden && Date.now() - lastAttempt.current > 5000) refresh()
    }
    refresh()
    const timer = window.setInterval(onReturn, refreshInterval)
    window.addEventListener('focus', onReturn)
    document.addEventListener('visibilitychange', onReturn)
    return () => {
      window.clearInterval(timer)
      window.removeEventListener('focus', onReturn)
      document.removeEventListener('visibilitychange', onReturn)
    }
  }, [refresh])

  return <section id="platforms">
    <div className="platform-heading">
      <div><h2>Coding Platforms</h2><p>Checks for new solves every minute and when you return.</p></div>
      <button disabled={refreshing} onClick={refresh}>
        <FiRefreshCw className={refreshing ? 'animate-spin' : ''}/>
        {refreshing ? 'Refreshing…' : 'Refresh stats'}
      </button>
    </div>
    <div className="platform-grid">
      {codingPlatforms.map(platform => {
        const { icon: Icon, name, handle, profile } = platform
        const saved = stats[handle]
        const stale = failed.includes(handle)
        const metrics = {
          LeetCode: [['Rating','rating'], ['Rank','rank']],
          CodeChef: [['Rating','rating'], ['Highest rating','highestRating']],
          Codeforces: [['Rating','rating'], ['Max rating','maxRating']],
          GeeksforGeeks: [['Score','score'], ['Monthly score','monthlyScore']],
        }
        return <article key={name}>
          <a href={profile} target="_blank" rel="noreferrer">
            <span><Icon className={platform.color}/></span>
            <div><h3>{name}</h3>@{handle}</div><FiArrowUpRight/>
          </a>
          <dl>
            {[['Solved','solved'], ...metrics[name]].map(([label,key]) =>
              <div key={key}><dt>{label}</dt><dd>{(saved?.[key] ?? platform[key])?.toLocaleString('en-IN') ?? '—'}</dd></div>
            )}
          </dl>
          <p role="status" className={stale ? 'stale' : ''}>
            {stale && 'Sync unavailable · '}
            {saved ? 'Updated ' + lastSync(saved.updatedAt) : refreshing ? 'Checking profile…' : 'Showing saved profile totals'}
          </p>
        </article>
      })}
    </div>
  </section>
}
