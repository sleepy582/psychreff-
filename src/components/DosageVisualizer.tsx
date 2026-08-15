import React from 'react'
import type { DosageRange } from '../lib/zod/psylog'

function formatRange(r: DosageRange) {
  const a = r.min_mg ?? null
  const b = r.max_mg ?? null
  if (a == null && b == null) return r.label ?? 'Range'
  if (a != null && b != null) return `${a}–${b} mg`
  if (a != null) return `≥ ${a} mg`
  return `≤ ${b} mg`
}

export default function DosageVisualizer({ ranges }: { ranges?: DosageRange[] | null }) {
  if (!ranges || ranges.length === 0) {
    return <div className="card p-3 rounded-lg">Dosage information unavailable</div>
  }

  const numeric = ranges.flatMap(r => [r.min_mg, r.max_mg].filter(x => typeof x === 'number') as number[])
  const max = numeric.length ? Math.max(...numeric) : null

  return (
    <div className="card p-3 rounded-lg">
      {max ? (
        <div>
          <div className="relative h-8 bg-white/2 rounded-md overflow-hidden mb-3">
            {ranges.map((r, i) => {
              const left = ((r.min_mg ?? 0) / max) * 100
              const right = ((r.max_mg ?? max) / max) * 100
              const width = Math.max(3, right - left)
              return (
                <div key={i} style={{ left: `${left}%`, width: `${width}%` }} className={`absolute top-0 bottom-0 bg-accent/30 rounded`} title={r.label}></div>
              )
            })}
          </div>
          <ul className="space-y-2">
            {ranges.map((r, i) => (
              <li key={i}>
                <div className="flex items-center justify-between">
                  <div className="text-sm font-medium">{r.label ?? 'Dose'}</div>
                  <div className="text-sm text-muted-foreground">{formatRange(r)}</div>
                </div>
                {r.notes && <div className="text-xs text-muted-foreground">{r.notes}</div>}
              </li>
            ))}
          </ul>
        </div>
      ) : (
        <div>
          <p className="mb-2">Numeric dosage values not provided. See ranges below.</p>
          <ul className="space-y-2">
            {ranges.map((r, i) => (
              <li key={i}><strong>{r.label ?? 'Dose'}</strong>{r.notes ? ` — ${r.notes}` : ''}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}
