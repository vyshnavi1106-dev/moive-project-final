import { Box, Typography } from "@mui/material";

export default function AppFooter() {
  return (
    <Box
      component="footer"
      sx={{
        mt: 6,
        py: 1,
        bgcolor: "#e50914",
        textAlign: "center",
        color: "#fff",
        position: "relative",
        bottom: 0,
        width: "100%",
      }}
    >
      <Typography variant="body2" color="inherit">
        © {new Date().getFullYear()} Movie App. All rights reserved.
      </Typography>
    </Box>
  );
}
