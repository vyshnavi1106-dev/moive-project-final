import { createTheme } from "@mui/material/styles";
export const theme = createTheme({
  palette: {
    mode: "light",
    primary: { main: "#e50914" },
    background: { default: "#ffffff", paper: "#f5f5f5" },
    text: { primary: "#000000", secondary: "#333333" },
  },
  shape: { borderRadius: 10 },
});
