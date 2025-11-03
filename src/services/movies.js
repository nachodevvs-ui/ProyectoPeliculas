export async function searchMovies({ search }) {
  if (!search) return []
  
  const res = await fetch(`https://www.omdbapi.com/?apikey=TU_API_KEY&s=${search}`)
  const data = await res.json()
  
  if (data.Response === "True") return data.Search
  return []
}
