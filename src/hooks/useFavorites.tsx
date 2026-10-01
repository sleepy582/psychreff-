import React, { useEffect, useState } from 'react'

export function useFavorites() {
  const KEY = 'psyche:favorites'
  const [favorites, setFavorites] = useState<string[]>([])

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY)
      setFavorites(raw ? JSON.parse(raw) : [])
    } catch (e) {
      setFavorites([])
    }
  }, [])

  function save(next: string[]) {
    setFavorites(next)
    try { localStorage.setItem(KEY, JSON.stringify(next)) } catch {}
  }

  function add(id: string) {
    save(Array.from(new Set([id, ...favorites])))
  }
  function remove(id: string) {
    save(favorites.filter(x => x !== id))
  }
  function toggle(id: string) {
    if (favorites.includes(id)) remove(id); else add(id)
  }

  return { favorites, add, remove, toggle, isFavorite: (id: string) => favorites.includes(id) }
}
