import React from 'react'

export default function InteractionsList({ interactions }: { interactions?: Array<any> | null }) {
  if (!interactions || interactions.length === 0) return <div className="card p-3 rounded-lg">No interaction data available</div>
  return (
    <div className="space-y-3">
      {interactions.map((it, i) => (
        <div key={i} className="card p-3 rounded-lg">
          <div className="flex items-center justify-between">
            <div className="font-medium">{it.substance ?? 'Unknown'}</div>
            <div className="text-sm text-muted-foreground">{it.severity ?? 'Unknown'}</div>
          </div>
          {it.notes && <div className="text-sm text-muted-foreground mt-2">{it.notes}</div>}
        </div>
      ))}
    </div>
  )
}
