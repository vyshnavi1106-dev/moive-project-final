// src/components/ResponsiveNav.tsx
import React from "react";
import MovieFilterIcon from "@mui/icons-material/MovieFilter";
import FavoriteIcon from "@mui/icons-material/Favorite";
import HomeIcon from "@mui/icons-material/Home";
import MenuIcon from "@mui/icons-material/Menu";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import {
  AppBar,
  Box,
  Button,
  Container,
  Drawer,
  IconButton,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  ListItemButton,
  Toolbar,
  Typography,
  useTheme,
  useMediaQuery,
} from "@mui/material";
import { Link as RouterLink } from "react-router-dom";

const COLLAPSED_WIDTH = 64; // small visible rail
const EXPANDED_WIDTH = 220; // expanded width on hover/open

export default function ResponsiveNav({
  // expose widths if you want to customise when importing
  collapsed = COLLAPSED_WIDTH,
  expanded = EXPANDED_WIDTH,
  onDrawerToggle,
}: {
  collapsed?: number;
  expanded?: number;
  onDrawerToggle?: (open: boolean) => void;
}) {
  const theme = useTheme();
  const mdUp = useMediaQuery(theme.breakpoints.up("md"));
  const [open, setOpen] = React.useState(false); // controls temporary drawer on small screens
  const [expandedRail, setExpandedRail] = React.useState(false); // controls hover-expansion on md+

  const handleOpen = () => {
    setOpen(true);
    onDrawerToggle?.(true);
  };
  const handleClose = () => {
    setOpen(false);
    onDrawerToggle?.(false);
  };

  return (
    <>
      <AppBar
        position="fixed"
        elevation={0}
        sx={{
          // shift appbar to the right by the collapsed drawer width on md+ so it sits next to the rail
          left: { md: `${collapsed}px` },
          width: { md: `calc(100% - ${collapsed}px)` },
          zIndex: (t) => t.zIndex.drawer + 1,
        }}
      >
        <Container maxWidth="lg">
          <Toolbar disableGutters sx={{ gap: 2 }}>
            {/* show hamburger only on small screens */}
            {!mdUp && (
              <IconButton
                color="inherit"
                edge="start"
                onClick={handleOpen}
                sx={{ mr: 1 }}
              >
                <MenuIcon />
              </IconButton>
            )}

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

      {/* Permanent rail for md+ (collapsed by default, expands on hover) */}
      {mdUp && (
        <Box
          component="nav"
          sx={{
            width: expandedRail ? expanded : collapsed,
            flexShrink: 0,
            // keep on left, full height
            position: "fixed",
            left: 0,
            top: 0,
            height: "100vh",
            zIndex: (t) => t.zIndex.drawer,
            transition: "width 180ms ease",
            bgcolor: "background.paper",
            borderRight: (t) =>
              t.palette.mode === "light"
                ? "1px solid #eee"
                : "1px solid rgba(255,255,255,0.06)",
            overflow: "hidden",
          }}
          onMouseEnter={() => setExpandedRail(true)}
          onMouseLeave={() => setExpandedRail(false)}
        >
          {/* toolbar spacer so the rail content starts under the appbar */}
          <Toolbar />
          <List sx={{ pt: 1 }}>
            <ListItemButton
              component={RouterLink}
              to="/"
              sx={{
                px: 2,
                justifyContent: expandedRail ? "initial" : "center",
              }}
            >
              <ListItemIcon
                sx={{
                  minWidth: 0,
                  mr: expandedRail ? 2 : "auto",
                  justifyContent: "center",
                }}
              >
                <HomeIcon sx={{ color: "#e50914" }} />
              </ListItemIcon>
              {expandedRail && <ListItemText primary="Home" />}
            </ListItemButton>

            <ListItemButton
              component={RouterLink}
              to="/favorites"
              sx={{
                px: 2,
                justifyContent: expandedRail ? "initial" : "center",
              }}
            >
              <ListItemIcon
                sx={{
                  minWidth: 0,
                  mr: expandedRail ? 2 : "auto",
                  justifyContent: "center",
                }}
              >
                <FavoriteIcon sx={{ color: "#e50914" }} />
              </ListItemIcon>
              {expandedRail && <ListItemText primary="Favorites" />}
            </ListItemButton>

            <ListItemButton
              component={RouterLink}
              to="/about"
              sx={{
                px: 2,
                justifyContent: expandedRail ? "initial" : "center",
              }}
            >
              <ListItemIcon
                sx={{
                  minWidth: 0,
                  mr: expandedRail ? 2 : "auto",
                  justifyContent: "center",
                }}
              >
                <InfoOutlinedIcon sx={{ color: "#e50914" }} />
              </ListItemIcon>
              {expandedRail && <ListItemText primary="About us" />}
            </ListItemButton>
          </List>
        </Box>
      )}

      {/* Temporary Drawer for small screens (overlay) */}
      {!mdUp && (
        <Drawer anchor="left" open={open} onClose={handleClose}>
          <Box
            sx={{ width: expanded, pt: 2 }}
            role="presentation"
            onClick={handleClose}
          >
            <List>
              <ListItem component={RouterLink} to="/">
                <ListItemIcon>
                  <HomeIcon sx={{ color: "#e50914" }} />
                </ListItemIcon>
                <ListItemText primary="Home" />
              </ListItem>
              <ListItem component={RouterLink} to="/favorites">
                <ListItemIcon>
                  <FavoriteIcon sx={{ color: "#e50914" }} />
                </ListItemIcon>
                <ListItemText primary="Favorites" />
              </ListItem>
              <ListItem component={RouterLink} to="/about">
                <ListItemIcon>
                  <InfoOutlinedIcon sx={{ color: "#e50914" }} />
                </ListItemIcon>
                <ListItemText primary="About us" />
              </ListItem>
            </List>
          </Box>
        </Drawer>
      )}
    </>
  );
}
