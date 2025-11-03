import { useState } from 'react'


export function Movies({ movies }) {
  const [selectedMovie, setSelectedMovie] = useState(null)

  if (!movies || movies.length === 0) return <p style={{ color: '#fff' }}>No se encontraron películas</p>

  return (
    <>
      <ul className="movies-list">
        {movies.map(movie => (
          <li
            key={movie.imdbID}
            className="movie-item"
            onClick={() => setSelectedMovie(movie)}
          >
            <img
              src={movie.Poster !== 'N/A' ? movie.Poster : '/no-poster.png'}
              alt={movie.Title}
            />
            <p className="movie-title">{movie.Title}</p>
          </li>
        ))}
      </ul>

      {selectedMovie && (
        <div className="modal" onClick={() => setSelectedMovie(null)}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <img
              src={selectedMovie.Poster !== 'N/A' ? selectedMovie.Poster : '/no-poster.png'}
              alt={selectedMovie.Title}
            />
            <div className="modal-info">
              <h2>{selectedMovie.Title}</h2>
              <p><strong>Año:</strong> {selectedMovie.Year}</p>
              <p><strong>Tipo:</strong> {selectedMovie.Type}</p>
              <button onClick={() => setSelectedMovie(null)}>Cerrar</button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
