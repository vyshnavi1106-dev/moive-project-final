import { useEffect, useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography,
  Box,
  CircularProgress,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import type { Movie } from "../types";
import { tmdb } from "../api/tmdb";

interface MovieDetailsDialogProps {
  open: boolean;
  tmdbId: number | null;
  onClose: () => void;
}

export default function MovieDetailsDialog({
  open,
  tmdbId,
  onClose,
}: MovieDetailsDialogProps) {
  const [movie, setMovie] = useState<Movie | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const theme = useTheme();
  const fullScreen = useMediaQuery(theme.breakpoints.down("md"));

  useEffect(() => {
    if (!open || !tmdbId) return;
    let active = true;
    (async () => {
      setLoading(true);
      setError("");
      setMovie(null);
      try {
        const data = await tmdb.getMovieDetails(tmdbId);
        if (!active) return;
        setMovie(data);
      } catch (err) {
        if (!active) return;
        setError((err as Error).message || "Failed to load details");
      } finally {
        if (active) setLoading(false);
      }
    })();
    return () => {
      active = false;
    };
  }, [open, tmdbId]);

  function trailerUrl(): string | undefined {
    if (!movie || !movie.videos || !movie.videos.results) return undefined;
    const v = movie.videos.results.find(
      (x) => x.type === "Trailer" && x.site === "YouTube"
    );
    return v ? `https://www.youtube.com/watch?v=${v.key}` : undefined;
  }

  return (
    <Dialog
      open={!!open}
      onClose={onClose}
      fullScreen={fullScreen}
      maxWidth="lg"
      fullWidth
    >
      <DialogTitle>{movie ? movie.title : "Movie details"}</DialogTitle>
      <DialogContent dividers>
        {loading && (
          <Box display="flex" justifyContent="center" py={4}>
            <CircularProgress />
          </Box>
        )}
        {error && <Typography color="error">{error}</Typography>}
        {!loading && movie && (
          <Box
            display="flex"
            flexDirection={{ xs: "column", md: "row" }}
            gap={3}
          >
            <Box sx={{ width: { xs: "100%", md: 320 }, flexShrink: 0 }}>
              <img
                src={
                  movie.poster_path
                    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
                    : "/no-poster.png"
                }
                alt={movie.title}
                style={{ width: "100%", borderRadius: 8 }}
              />
            </Box>
            <Box sx={{ flex: 1 }}>
              <Typography
                variant="subtitle1"
                gutterBottom
                color="text.secondary"
              >
                {movie.release_date} •{" "}
                {movie.runtime ? `${movie.runtime} min` : ""} •{" "}
                {movie.genres?.map((g) => g.name).join(", ")}
              </Typography>
              <Typography variant="body1" paragraph sx={{ lineHeight: 1.6 }}>
                <strong>Overview:</strong> {movie.overview}
              </Typography>
              <Typography variant="body2">
                <strong>Director:</strong>{" "}
                {movie.credits?.crew?.find(
                  (c: { job: string; name: string }) => c.job === "Director"
                )?.name || "—"}
              </Typography>
              <Typography variant="body2" paragraph>
                <strong>Cast:</strong>{" "}
                {movie.credits?.cast
                  ?.slice(0, 6)
                  .map((c: { name: string }) => c.name)
                  .join(", ")}
              </Typography>
              {trailerUrl() && (
                <Box sx={{ mt: 2 }}>
                  <Button
                    variant="contained"
                    color="primary"
                    component="a"
                    href={trailerUrl() as string}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Watch Trailer
                  </Button>
                </Box>
              )}
            </Box>
          </Box>
        )}
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Close</Button>
      </DialogActions>
    </Dialog>
  );
}
