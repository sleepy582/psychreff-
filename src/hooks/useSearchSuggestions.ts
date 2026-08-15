// src/hooks/useSearchSuggestions.ts
import useSWR from 'swr'

export function useSearchSuggestions(q: string) {
  const { data, error } = useSWR(() => q && q.length > 0 ? `/api/search?q=${encodeURIComponent(q)}` : null, (url: string) => fetch(url).then(r => r.json()))
  return { data: data || [], isLoading: !error && !data, isError: !!error }
}
