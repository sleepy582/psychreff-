import { useEffect, useState } from 'react'

export function useRecent(max = 20) {
  const KEY = 'psyche:recent'
  const [recent, setRecent] = useState<string[]>([])

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY)
      setRecent(raw ? JSON.parse(raw) : [])
    } catch { setRecent([]) }
  }, [])

  function push(id: string) {
    const next = [id, ...recent.filter(x => x !== id)].slice(0, max)
    setRecent(next)
    try { localStorage.setItem(KEY, JSON.stringify(next)) } catch {}
  }

  return { recent, push }
}
