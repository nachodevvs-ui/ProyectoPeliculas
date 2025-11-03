import './App.css'
import { useMovies } from './hooks/useMovies.js'
import { Movies } from './components/Movies.jsx'
import { useState, useEffect, useRef, useCallback } from 'react'
import debounce from 'just-debounce-it'

function useSearch() {
  const [search, updateSearch] = useState('')
  const [error, setError] = useState(null)
  const isFirstInput = useRef(true)

  useEffect(() => {
    if (isFirstInput.current) {
      isFirstInput.current = search === ''
      return
    }

    if (search === '') return setError('No se puede buscar una película vacía')
    if (/^\d+$/.test(search)) return setError('No se puede buscar solo con números')
    if (search.length < 3) return setError('Debe tener al menos 3 caracteres')

    setError(null)
  }, [search])

  return { search, updateSearch, error }
}

function App() {
  const [sort, setSort] = useState(false)
  const { search, updateSearch, error } = useSearch()
  const { movies, loading, getMovies, error: apiError } = useMovies({ search, sort })

  const debouncedGetMovies = useCallback(
    debounce(search => getMovies({ search }), 300),
    [getMovies]
  )

  const handleSubmit = e => {
    e.preventDefault()
    getMovies({ search })
  }

  const handleSort = () => setSort(!sort)

  const handleChange = e => {
    const newSearch = e.target.value
    updateSearch(newSearch)
    debouncedGetMovies(newSearch)
  }

  // --- NUEVO: mostrar algunas películas al cargar ---
  useEffect(() => {
    getMovies({ search: 'Avengers' }) // búsqueda por defecto
  }, [getMovies])

  return (
    <div className='home'>
      <header className='header'>
        <h1 className='title'>PELISPLAY</h1>
        <form className='search-form' onSubmit={handleSubmit}>
          <input
            type='text'
            value={search}
            onChange={handleChange}
            placeholder='Buscar... (Avengers, Matrix, Star Wars...)'
            style={{ borderColor: error ? 'red' : 'transparent', color: '#000' }}
          />
          <div className='options'>
            <label>
              <input type='checkbox' checked={sort} onChange={handleSort} />
              Ordenar por título
            </label>
            <button type='submit'>Buscar</button>
          </div>
        </form>
        {error && <p className='error'>{error}</p>}
        {apiError && <p className='error'>{apiError}</p>}
      </header>

      <main className='results'>
        {loading ? <p className='loading'>Cargando...</p> : <Movies movies={movies} />}
      </main>
    </div>
  )
}

export default App
