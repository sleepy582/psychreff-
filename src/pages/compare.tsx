import React, { useMemo, useState } from 'react'
import { useSubstancesList } from '../hooks/useSubstancesList'
import { useSubstance } from '../hooks/useSubstance'

export default function ComparePage() {
  const { data: list } = useSubstancesList()
  const [a, setA] = useState<string | null>(null)
  const [b, setB] = useState<string | null>(null)

  const { data: subA } = useSubstance(a ?? undefined)
  const { data: subB } = useSubstance(b ?? undefined)

  const fields = useMemo(() => {
    const f = new Set<string>()
    if (subA) Object.keys(subA).forEach(k => (f.add(k)))
    if (subB) Object.keys(subB).forEach(k => (f.add(k)))
    return Array.from(f)
  }, [subA, subB])

  return (
    <div className="min-h-screen p-4">
      <h1 className="text-2xl font-semibold">Compare substances</h1>
      <div className="mt-4 grid grid-cols-2 gap-3">
        <select value={a ?? ''} onChange={e => setA(e.target.value || null)} className="p-2 bg-card rounded">
          <option value="">Select A</option>
          {list && list.map((s:any) => <option key={s.id} value={s.id}>{s.name}</option>)}
        </select>
        <select value={b ?? ''} onChange={e => setB(e.target.value || null)} className="p-2 bg-card rounded">
          <option value="">Select B</option>
          {list && list.map((s:any) => <option key={s.id} value={s.id}>{s.name}</option>)}
        </select>
      </div>

      <div className="mt-6 overflow-auto">
        <table className="w-full table-auto">
          <thead>
            <tr>
              <th className="text-left">Field</th>
              <th className="text-left">A</th>
              <th className="text-left">B</th>
            </tr>
          </thead>
          <tbody>
            {fields.map(f => (
              <tr key={f} className="border-t border-white/5">
                <td className="align-top py-2 text-sm font-medium">{f}</td>
                <td className="py-2 text-sm">{renderValue((subA as any)?.[f])}</td>
                <td className="py-2 text-sm">{renderValue((subB as any)?.[f])}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

function renderValue(v: any) {
  if (v == null) return <em className="text-muted-foreground">Unknown</em>
  if (Array.isArray(v)) return v.join(', ')
  if (typeof v === 'object') return JSON.stringify(v)
  return String(v)
}
