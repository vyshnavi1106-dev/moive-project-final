// src/pages/Favorites.tsx
import { Container, Stack, Typography } from "@mui/material";
import { useEffect, useState } from "react";
import MovieGrid from "../components/MovieGrid";
import { useFavorites } from "../hooks/useFavorites";
import type { Movie } from "../types";

export default function Favorites() {
  const favs = useFavorites();
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let cancelled = false;

    async function loadFavorites() {
      setLoading(true);
      try {
        const apiKey = import.meta.env.VITE_TMDB_API_KEY as string;
        const newMovies: Movie[] = [];

        for (const id of favs.ids) {
          const res = await fetch(
            `https://api.themoviedb.org/3/movie/${id}?api_key=${apiKey}`
          );
          if (res.ok) {
            const m = (await res.json()) as Movie;
            newMovies.push(m);
          }
        }

        if (!cancelled) {
          setMovies(newMovies);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    if (favs.ids.length) {
      loadFavorites();
    } else {
      setMovies([]);
    }

    return () => {
      cancelled = true;
    };
  }, [favs.ids]);

  return (
    <Container maxWidth="lg" sx={{ py: 3 }}>
      <Stack spacing={3}>
        <Typography variant="h6">Your Favorites</Typography>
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
