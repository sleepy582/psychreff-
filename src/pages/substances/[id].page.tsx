import React from 'react'
import { useSubstance } from '../../hooks/useSubstance'
import DosageVisualizer from '../../components/DosageVisualizer'
import Timeline from '../../components/Timeline'
import EffectsGrid from '../../components/EffectsGrid'
import InteractionsList from '../../components/InteractionsList'
import { useRouter } from 'next/router'
import { useFavorites } from '../../hooks/useFavorites'

export default function SubstancePageWrapper() {
  const router = useRouter()
  const id = router.query.id as string | undefined
  const { data } = useSubstance(id)
  const fav = useFavorites()

  if (!id || !data) return <div className="p-4">Loading…</div>

  const routes = Array.isArray(data.routes) ? data.routes : []
  const firstRoute = routes[0]

  const dosageForRoute = firstRoute && data.dosage && data.dosage[firstRoute] ? data.dosage[firstRoute] : null

  return (
    <div className="min-h-screen p-4">
      <header className="mb-3">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold">{data.name ?? 'Unknown'}</h1>
            <p className="text-sm text-muted-foreground">{data.aliases && data.aliases.length ? data.aliases.join(', ') : ''}</p>
          </div>
          <div>
            <button onClick={() => fav.toggle(String(data.id))} className="p-2 rounded-lg bg-white/3">{fav.isFavorite(String(data.id)) ? '★' : '☆'}</button>
          </div>
        </div>
      </header>

      <section className="mb-4">
        <div className="grid grid-cols-2 gap-3">
          <div className="card p-3 rounded-lg">Category<br/><strong>{data.category ?? 'Unknown'}</strong></div>
          <div className="card p-3 rounded-lg">Routes<br/><strong>{routes.length ? routes.join(', ') : 'Unknown'}</strong></div>
        </div>
      </section>

      <section className="mb-4">
        <h2 className="text-lg font-medium">Dosage ({firstRoute ?? 'route'})</h2>
        <div className="mt-2"><DosageVisualizer ranges={dosageForRoute} /></div>
      </section>

      <section className="mb-4">
        <h2 className="text-lg font-medium">Duration / Timeline</h2>
        <div className="mt-2"><Timeline stages={data.duration ?? null} /></div>
      </section>

      <section className="mb-4">
        <h2 className="text-lg font-medium">Subjective Effects</h2>
        <div className="mt-2"><EffectsGrid effects={data.effects ?? null} /></div>
      </section>

      <section className="mb-4">
        <h2 className="text-lg font-medium">Interactions</h2>
        <div className="mt-2"><InteractionsList interactions={data.interactions ?? null} /></div>
      </section>

      <section className="mb-8">
        <h2 className="text-lg font-medium">Summary</h2>
        <div className="mt-2 card p-3 rounded-lg">{data.summary ?? 'No summary available'}</div>
      </section>
    </div>
  )
}
