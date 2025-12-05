const API_BASE = "https://api.themoviedb.org/3";
const IMG_BASE = "https://image.tmdb.org/t/p";
const API_KEY = import.meta.env.VITE_TMDB_API_KEY as string;

if (!API_KEY) {
  console.warn("Missing VITE_TMDB_API_KEY");
}

export const tmdb = {
  async discoverRandom(pageCount = 500) {
    const randomPage = Math.max(1, Math.floor(Math.random() * pageCount));
    const url = `${API_BASE}/discover/movie?api_key=${API_KEY}&page=${randomPage}&sort_by=popularity.desc`;
    const res = await fetch(url);
    if (!res.ok) throw new Error("Failed to fetch discover movies");
    return res.json();
  },
  async searchMovies(query: string, page = 1) {
    const url = `${API_BASE}/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(
      query
    )}&page=${page}&include_adult=false`;
    const res = await fetch(url);
    if (!res.ok) throw new Error("Failed to search movies");
    return res.json();
  },
  posterUrl(path: string | null, size: "w342" | "w500" | "original" = "w342") {
    return path ? `${IMG_BASE}/${size}${path}` : null;
  },
  async getMovieDetails(id: number) {
    const url = `${API_BASE}/movie/${id}?api_key=${API_KEY}&append_to_response=videos,credits`;
    const res = await fetch(url);
    if (!res.ok) throw new Error("Failed to fetch movie details");
    return res.json();
  },
};
