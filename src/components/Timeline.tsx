import React from 'react'
import type { z } from 'zod'

export default function Timeline({ stages }: { stages?: Array<any> | null }) {
  if (!stages || stages.length === 0) return <div className="card p-3 rounded-lg">Duration information unavailable</div>

  return (
    <div className="card p-3 rounded-lg">
      <ol className="space-y-4">
        {stages.map((s, i) => (
          <li key={i} className="flex items-start gap-3">
            <div className="w-12 text-xs text-muted-foreground">{s.stage ?? s.name ?? `Stage ${i+1}`}</div>
            <div className="flex-1">
              <div className="font-medium">{s.notes ?? ''}</div>
              <div className="text-xs text-muted-foreground">{(s.min_minutes ?? '') || ''}{s.min_minutes && s.max_minutes ? ` — ${s.max_minutes} min` : ''}</div>
            </div>
          </li>
        ))}
      </ol>
    </div>
  )
}
