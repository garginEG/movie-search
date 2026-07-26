export async function learnMovies(title) {
    const response = await fetch(`https://www.omdbapi.com/?apikey=ea534c0&s=${title}`)
    const userZapros = await response.json()
    return userZapros
}