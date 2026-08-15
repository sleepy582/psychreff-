import React from 'react'
import SearchBar from '../components/SearchBar'
import { useRouter } from 'next/router'
import { useFavorites } from '../hooks/useFavorites'
import { useRecent } from '../hooks/useRecent'

export default function HomePage() {
  const router = useRouter()
  const fav = useFavorites()
  const recent = useRecent()

  function onSelect(id: string) {
    recent.push(id)
    router.push(`/substances/${id}`)
  }

  return (
    <div className="min-h-screen p-4">
      <header className="sticky top-0 bg-transparent pt-safe z-10">
        <h1 className="text-2xl font-semibold">Psyche</h1>
        <p className="text-sm text-muted-foreground">Mobile-first PsyLog viewer</p>
      </header>

      <main className="mt-4 space-y-4">
        <section>
          <SearchBar onSelect={onSelect} />
        </section>

        <section>
          <h2 className="text-lg font-medium">Recently viewed</h2>
          <div className="mt-2 text-sm text-muted-foreground">{recent.recent.length ? recent.recent.join(', ') : 'No recent items'}</div>
        </section>

        <section>
          <h2 className="text-lg font-medium">Favorites</h2>
          <div className="mt-2 text-sm text-muted-foreground">{fav.favorites.length ? fav.favorites.join(', ') : 'No favorites yet'}</div>
        </section>
      </main>

      <footer className="fixed bottom-4 left-4 right-4">
        <nav className="bg-card p-3 rounded-2xl flex justify-around">
          <button className="text-sm">Home</button>
          <button className="text-sm">Explore</button>
          <button className="text-sm">Compare</button>
          <button className="text-sm">Favorites</button>
        </nav>
      </footer>
    </div>
  )
}
