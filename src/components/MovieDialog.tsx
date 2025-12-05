import {
  Dialog,
  DialogTitle,
  DialogContent,
  Typography,
  Chip,
  Stack,
  IconButton,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import type { Movie } from "../types";
import { tmdb } from "../api/tmdb";

interface MovieDialogProps {
  open: boolean;
  movie: Movie | null;
  onClose: () => void;
}

export default function MovieDialog({
  open,
  movie,
  onClose,
}: MovieDialogProps) {
  if (!movie) return null;
  const poster = tmdb.posterUrl(movie.poster_path, "w500");
  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>
        {movie.title}
        <IconButton
          aria-label="close"
          onClick={onClose}
          sx={{ position: "absolute", right: 8, top: 8 }}
        >
          <CloseIcon />
        </IconButton>
      </DialogTitle>
      <DialogContent dividers>
        <Stack direction="row" spacing={2} alignItems="flex-start">
          {poster && (
            <img
              src={poster}
              alt={movie.title}
              style={{ width: 120, borderRadius: 8 }}
            />
          )}
          <Stack spacing={1}>
            <Typography variant="body1">{movie.overview}</Typography>
            <Stack direction="row" spacing={1}>
              {movie.release_date && (
                <Chip label={new Date(movie.release_date).getFullYear()} />
              )}
              {typeof movie.vote_average === "number" && (
                <Chip color="primary" label={movie.vote_average.toFixed(1)} />
              )}
            </Stack>
            {movie.genres && (
              <Stack direction="row" spacing={1}>
                {movie.genres.map((g) => (
                  <Chip key={g.id} label={g.name} variant="outlined" />
                ))}
              </Stack>
            )}
          </Stack>
        </Stack>
      </DialogContent>
    </Dialog>
  );
}
