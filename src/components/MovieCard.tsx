import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import FavoriteIcon from "@mui/icons-material/Favorite";
import {
  Card,
  CardActionArea,
  CardContent,
  CardMedia,
  Chip,
  IconButton,
  Stack,
  Tooltip,
  Typography,
} from "@mui/material";
import type { Movie } from "../types";
import { tmdb } from "../api/tmdb";
import { useState } from "react";
// import MovieDialog from "./MovieDialog";
import MovieDetailsDialog from "./MovieDetailsDialog";

type Props = {
  movie: Movie;
  fav: boolean;
  onToggleFav: (id: number) => void;
};

export default function MovieCard({ movie, fav, onToggleFav }: Props) {
  const poster = tmdb.posterUrl(movie.poster_path, "w500");
  const [open, setOpen] = useState(false);

  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  return (
    <>
      <Card sx={{ height: "100%", bgcolor: "background.paper" }}>
        <CardActionArea
          sx={{
            height: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "stretch",
          }}
          onClick={handleOpen}
        >
          {poster ? (
            <CardMedia
              component="img"
              image={poster}
              alt={movie.title}
              sx={{ aspectRatio: "2 / 3", objectFit: "cover" }}
            />
          ) : (
            <CardContent
              sx={{
                aspectRatio: "2 / 3",
                display: "grid",
                placeItems: "center",
              }}
            >
              <Typography>No image</Typography>
            </CardContent>
          )}
          <CardContent sx={{ flexGrow: 1, width: "100%" }}>
            <Stack
              direction="row"
              justifyContent="space-between"
              alignItems="start"
              spacing={1}
            >
              <Typography variant="subtitle1" noWrap title={movie.title}>
                {movie.title}
              </Typography>
              <Tooltip
                title={fav ? "Remove from favorites" : "Add to favorites"}
              >
                <IconButton
                  color={fav ? "error" : "default"}
                  size="small"
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    onToggleFav(movie.id);
                  }}
                >
                  {fav ? <FavoriteIcon /> : <FavoriteBorderIcon />}
                </IconButton>
              </Tooltip>
            </Stack>
            <Stack
              direction="row"
              spacing={1}
              sx={{ mt: 1, alignItems: "center" }}
            >
              {movie.release_date && (
                <Chip
                  size="small"
                  label={new Date(movie.release_date).getFullYear()}
                />
              )}
              {typeof movie.vote_average === "number" && (
                <Chip
                  size="small"
                  color="primary"
                  label={movie.vote_average.toFixed(1)}
                />
              )}
            </Stack>
          </CardContent>
        </CardActionArea>
      </Card>
      <MovieDetailsDialog open={open} tmdbId={movie.id} onClose={handleClose} />
    </>
  );
}
