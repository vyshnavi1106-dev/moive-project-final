import { Skeleton } from "@mui/material";
import type { Movie } from "../types";
import MovieCard from "./MovieCard";
import "./MovieGrid.css"; // styles below

type Props = {
  movies: Movie[];
  loading?: boolean;
  favoriteIds: number[];
  onToggleFav: (id: number) => void;
};

export default function MovieGrid({
  movies,
  loading = false,
  favoriteIds,
  onToggleFav,
}: Props) {
  if (loading) {
    return (
      <div className="mg-grid">
        {Array.from({ length: 12 }).map((_, i) => (
          <div key={i} className="mg-item">
            <Skeleton
              variant="rectangular"
              sx={{
                width: "100%",
                height: 0,
                paddingTop: "150%",
                borderRadius: 2,
              }}
            />
            <Skeleton />
            <Skeleton width="60%" />
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="mg-grid">
      {movies.map((movie) => (
        <div key={movie.id} className="mg-item">
          <MovieCard
            movie={movie}
            fav={favoriteIds.includes(movie.id)}
            onToggleFav={onToggleFav}
          />
        </div>
      ))}
    </div>
  );
}
