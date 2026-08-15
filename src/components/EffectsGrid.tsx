import React from 'react'

export default function EffectsGrid({ effects }: { effects?: Record<string, string[]> | null }) {
  if (!effects || Object.keys(effects).length === 0) return <div className="card p-3 rounded-lg">No effects data available</div>
  return (
    <div className="grid gap-3 md:grid-cols-2">
      {Object.entries(effects).map(([group, list]) => (
        <div key={group} className="card p-3 rounded-lg">
          <div className="font-medium mb-2">{group}</div>
          <ul className="list-disc pl-4 space-y-1 text-sm">
            {list.map((e, i) => <li key={i}>{e}</li>)}
          </ul>
        </div>
      ))}
    </div>
  )
}
