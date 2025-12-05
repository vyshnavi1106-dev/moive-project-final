// src/App.tsx
import { useState } from "react";
import { CssBaseline, ThemeProvider } from "@mui/material";
import { theme } from "./theme";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import AppHeader from "./components/AppHeader";
import AppFooter from "./components/AppFooter";
import Home from "./pages/Home";
import Favorites from "./pages/Favorites";
import About from "./pages/About";

import MenuIcon from "@mui/icons-material/Menu";
import HomeIcon from "@mui/icons-material/Home";
import FavoriteIcon from "@mui/icons-material/Favorite";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";

import {
  Drawer,
  IconButton,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Divider,
  Box as MuiBox,
  Toolbar,
  useTheme,
  useMediaQuery,
} from "@mui/material";

import { Link as RouterLink } from "react-router-dom";

export default function App() {
  // drawer widths
  const COLLAPSED_WIDTH = 64;
  const EXPANDED_WIDTH = 220;

  const [drawerOpen, setDrawerOpen] = useState(false);
  const themeM = useTheme();
  const mdUp = useMediaQuery(themeM.breakpoints.up("md"));

  const handleDrawerOpen = () => setDrawerOpen(true);
  const handleDrawerClose = () => setDrawerOpen(false);

  // When on small screens we don't want a permanent drawer pushing content.
  // You can keep the same drawer logic but conditionally render if mdUp.
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <BrowserRouter>
        <MuiBox sx={{ display: "flex" }}>
          {/* ---------- Left drawer (permanent on md+, can be hover-expanded) ---------- */}
          {mdUp ? (
            <MuiBox
              component="nav"
              sx={{
                width: drawerOpen ? EXPANDED_WIDTH : COLLAPSED_WIDTH,
                flexShrink: 0,
                position: "fixed",
                top: 0,
                left: 0,
                height: "100vh",
                bgcolor: "background.paper",
                borderRight: (t) =>
                  t.palette.mode === "light"
                    ? "1px solid #eee"
                    : "1px solid rgba(255,255,255,0.06)",
                overflow: "hidden",
                transition: "width 0.2s",
                zIndex: (t) => t.zIndex.appBar - 1,
              }}
              onMouseEnter={handleDrawerOpen}
              onMouseLeave={handleDrawerClose}
            >
              {/* place a small header area with toggle icon */}
              <MuiBox
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: drawerOpen ? "flex-end" : "center",
                  px: 1,
                  py: 2,
                }}
              >
                <IconButton
                  onClick={() => setDrawerOpen((s) => !s)}
                  size="large"
                  aria-label="toggle drawer"
                >
                  <MenuIcon />
                </IconButton>
              </MuiBox>

              <Divider />

              <List>
                <ListItem disablePadding>
                  <ListItemButton
                    component={RouterLink}
                    to="/"
                    sx={{
                      justifyContent: drawerOpen ? "initial" : "center",
                      px: 2,
                    }}
                  >
                    <ListItemIcon
                      sx={{
                        minWidth: 0,
                        mr: drawerOpen ? 2 : "auto",
                        justifyContent: "center",
                      }}
                    >
                      <HomeIcon sx={{ color: "#e50914" }} />
                    </ListItemIcon>
                    {drawerOpen && <ListItemText primary="Home" />}
                  </ListItemButton>
                </ListItem>

                <Divider sx={{ my: 0.5 }} />

                <ListItem disablePadding>
                  <ListItemButton
                    component={RouterLink}
                    to="/favorites"
                    sx={{
                      justifyContent: drawerOpen ? "initial" : "center",
                      px: 2,
                    }}
                  >
                    <ListItemIcon
                      sx={{
                        minWidth: 0,
                        mr: drawerOpen ? 2 : "auto",
                        justifyContent: "center",
                      }}
                    >
                      <FavoriteIcon sx={{ color: "#e50914" }} />
                    </ListItemIcon>
                    {drawerOpen && <ListItemText primary="Favorites" />}
                  </ListItemButton>
                </ListItem>

                <Divider sx={{ my: 0.5 }} />

                <ListItem disablePadding>
                  <ListItemButton
                    component={RouterLink}
                    to="/about"
                    sx={{
                      justifyContent: drawerOpen ? "initial" : "center",
                      px: 2,
                    }}
                  >
                    <ListItemIcon
                      sx={{
                        minWidth: 0,
                        mr: drawerOpen ? 2 : "auto",
                        justifyContent: "center",
                      }}
                    >
                      <InfoOutlinedIcon sx={{ color: "#e50914" }} />
                    </ListItemIcon>
                    {drawerOpen && <ListItemText primary="About us" />}
                  </ListItemButton>
                </ListItem>
              </List>
            </MuiBox>
          ) : (
            // ---------- Mobile: temporary drawer that overlays content ----------
            <Drawer anchor="left" open={drawerOpen} onClose={handleDrawerClose}>
              <MuiBox
                sx={{ width: EXPANDED_WIDTH }}
                role="presentation"
                onClick={handleDrawerClose}
              >
                <List>
                  <ListItem disablePadding>
                    <ListItemButton component={RouterLink} to="/">
                      <ListItemIcon>
                        <HomeIcon sx={{ color: "#e50914" }} />
                      </ListItemIcon>
                      <ListItemText primary="Home" />
                    </ListItemButton>
                  </ListItem>

                  <ListItem disablePadding>
                    <ListItemButton component={RouterLink} to="/favorites">
                      <ListItemIcon>
                        <FavoriteIcon sx={{ color: "#e50914" }} />
                      </ListItemIcon>
                      <ListItemText primary="Favorites" />
                    </ListItemButton>
                  </ListItem>

                  <ListItem disablePadding>
                    <ListItemButton component={RouterLink} to="/about">
                      <ListItemIcon>
                        <InfoOutlinedIcon sx={{ color: "#e50914" }} />
                      </ListItemIcon>
                      <ListItemText primary="About us" />
                    </ListItemButton>
                  </ListItem>
                </List>
              </MuiBox>
            </Drawer>
          )}

          {/* ---------- Main content area ---------- */}
          <MuiBox
            component="main"
            sx={{
              flexGrow: 1,
              // shift content to the right by the drawer width when on md+, otherwise 0
              ml: {
                md: `${drawerOpen ? EXPANDED_WIDTH : COLLAPSED_WIDTH}px`,
                xs: 0,
              },
              transition: "margin-left 0.2s",
            }}
          >
            {/* ensure AppHeader sits on top and content starts below it */}
            <AppHeader />

            {/* Toolbar spacer: if your AppHeader uses AppBar with default height, keep this */}
            <Toolbar />

            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/favorites" element={<Favorites />} />
              <Route path="/about" element={<About />} />
            </Routes>

            <AppFooter />
          </MuiBox>
        </MuiBox>
      </BrowserRouter>
    </ThemeProvider>
  );
}
