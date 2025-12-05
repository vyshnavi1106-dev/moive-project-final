// src/pages/Home.tsx
import { Container, Stack, Typography } from "@mui/material";
import { useEffect, useMemo, useState } from "react";
import { tmdb } from "../api/tmdb";
import MovieGrid from "../components/MovieGrid";
import SearchBar from "../components/SearchBar";
import type { Movie } from "../types";
import { useFavorites } from "../hooks/useFavorites";

type MoviePage = {
  results: Movie[];
};

export default function Home() {
  const [loading, setLoading] = useState(false);
  const [movies, setMovies] = useState<Movie[]>([]);
  const [query, setQuery] = useState("");
  const favs = useFavorites();

  const title = useMemo(
    () => (query ? `Results for “${query}”` : "Discover Movies"),
    [query]
  );

  useEffect(() => {
    let cancelled = false;

    async function load() {
      setLoading(true);
      try {
        const data: MoviePage = query
          ? await tmdb.searchMovies(query)
          : await tmdb.discoverRandom();
        if (!cancelled) setMovies(data.results ?? []);
      } catch {
        if (!cancelled) setMovies([]);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, [query]);

  return (
    <Container maxWidth="lg" sx={{ py: 3 }}>
      <Stack spacing={3}>
        <SearchBar initial={query} onSearch={setQuery} />
        <Typography variant="h6">{title}</Typography>
        <MovieGrid
          movies={movies}
          loading={loading}
          favoriteIds={favs.ids}
          onToggleFav={favs.toggle}
        />
      </Stack>
    </Container>
  );
}
