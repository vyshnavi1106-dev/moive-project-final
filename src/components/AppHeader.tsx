// src/components/AppHeader.tsx
import MovieFilterIcon from "@mui/icons-material/MovieFilter";
import FavoriteIcon from "@mui/icons-material/Favorite";
import HomeIcon from "@mui/icons-material/Home";
import {
  Box,
  Button,
  Container,
  Toolbar,
  Typography,
  AppBar,
} from "@mui/material";
import { Link as RouterLink } from "react-router-dom";

export default function AppHeader() {
  return (
    <AppBar position="sticky" elevation={0}>
      <Container maxWidth="lg">
        <Toolbar disableGutters sx={{ gap: 2 }}>
          <MovieFilterIcon sx={{ mr: 1 }} />
          <Typography variant="h6" sx={{ flexGrow: 1 }}>
            Movie App
          </Typography>

          <Box sx={{ display: "flex", gap: 1 }}>
            <Button
              color="inherit"
              startIcon={<HomeIcon />}
              component={RouterLink}
              to="/"
            >
              Home
            </Button>

            <Button
              color="inherit"
              startIcon={<FavoriteIcon />}
              component={RouterLink}
              to="/favorites"
            >
              Favorites
            </Button>
          </Box>
        </Toolbar>
      </Container>
    </AppBar>
  );
}
