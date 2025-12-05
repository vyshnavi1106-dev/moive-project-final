import { Container, Typography, Box } from "@mui/material";

export default function About() {
  return (
    <Container maxWidth="md" sx={{ py: 5 }}>
      <Box>
        <Typography variant="h4" gutterBottom>
          About Movie App
        </Typography>
        <Typography variant="body1" paragraph>
          Movie App is a modern web application that allows you to discover,
          search, and save your favorite movies. Browse trending and popular
          films, view detailed information, and manage your personal favorites
          list with ease. The app uses The Movie Database (TMDb) API to provide
          up-to-date movie data, including posters, ratings, cast, trailers, and
          more.
        </Typography>
        <Typography variant="body1" paragraph>
          Features:
        </Typography>
        <ul>
          <li>Search for movies by title</li>
          <li>View trending and popular movies</li>
          <li>See detailed movie information, including cast and trailers</li>
          <li>Add or remove movies from your favorites</li>
          <li>Responsive design for all devices</li>
        </ul>
        <Typography variant="body2" color="text.secondary" sx={{ mt: 3 }}>
          This project is for educational and demonstration purposes only. Movie
          data is provided by TMDb but this app is not endorsed or certified by
          TMDb.
        </Typography>
      </Box>
    </Container>
  );
}
