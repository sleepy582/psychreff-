import React, { useEffect, useState } from 'react'

export default function SearchBar({ onSelect }: { onSelect?: (id: string) => void }) {
  const [q, setQ] = useState('')
  const [results, setResults] = useState<any[]>([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => {
      if (!q || q.trim().length < 1) { setResults([]); setLoading(false); return }
      setLoading(true)
      fetch(`/api/search?q=${encodeURIComponent(q)}`)
        .then(r => r.json())
        .then((data) => { setResults(data.slice(0, 12)); setLoading(false) })
        .catch(() => { setResults([]); setLoading(false) })
    }, 180)
    return () => clearTimeout(t)
  }, [q])

  return (
    <div className="relative">
      <input
        value={q}
        onChange={e => setQ(e.target.value)}
        aria-label="Search substances"
        placeholder="Search substances…"
        className="w-full p-3 rounded-xl bg-black/20 placeholder:opacity-50"
      />

      {(results.length > 0 || loading) && (
        <div className="absolute left-0 right-0 mt-2 bg-card rounded-xl border p-2 z-50">
          {loading && <div className="p-2">Searching…</div>}
          {!loading && results.map(r => (
            <div key={r.id} className="p-2 rounded hover:bg-white/2 cursor-pointer" onClick={() => onSelect?.(String(r.id))}>
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-medium">{r.name ?? 'Unknown'}</div>
                  <div className="text-xs text-muted-foreground">{r.aliases && r.aliases.length ? r.aliases[0] : r.category ?? ''}</div>
                </div>
                <div className="text-xs text-muted-foreground">{r.category}</div>
              </div>
            </div>
          ))}
          {!loading && results.length === 0 && <div className="p-2 text-sm text-muted-foreground">No results</div>}
        </div>
      )}
    </div>
  )
}
