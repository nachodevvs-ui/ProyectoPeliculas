import { useState, useCallback, useRef, useMemo } from 'react'

export function useMovies({ search, sort }) {
  const [movies, setMovies] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const previousSearch = useRef('')

  const getMovies = useCallback(async ({ search }) => {
    if (!search || search === previousSearch.current) return

    try {
      setLoading(true)
      setError(null)
      previousSearch.current = search

      const res = await fetch(
        `https://www.omdbapi.com/?apikey=123eeb38&s=${encodeURIComponent(search)}`
      )
      
      const data = await res.json()

      if (data.Response === 'True') {
        setMovies(data.Search)
      } else {
        setMovies([])
        setError(data.Error)
      }
    } catch (e) {
      setError('Error al buscar películas')
    } finally {
      setLoading(false)
    }
  }, [])

  const sortedMovies = useMemo(() => {
    if (!movies) return []
    return sort ? [...movies].sort((a, b) => a.Title.localeCompare(b.Title)) : movies
  }, [sort, movies])

  return { movies: sortedMovies, getMovies, loading, error }
}
