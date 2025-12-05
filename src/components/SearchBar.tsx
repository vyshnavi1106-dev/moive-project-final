import SearchIcon from "@mui/icons-material/Search";
import { Box, Button, TextField } from "@mui/material";
import { useState } from "react";

type Props = { initial?: string; onSearch: (q: string) => void };

export default function SearchBar({ initial = "", onSearch }: Props) {
  const [q, setQ] = useState(initial);

  return (
    <Box
      component="form"
      onSubmit={(e) => {
        e.preventDefault();
        onSearch(q.trim());
      }}
      sx={{ display: "flex", gap: 1, width: "100%" }}
    >
      <TextField
        fullWidth
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="Search for movies..."
        size="medium"
        autoComplete="off"
        variant="outlined"
      />
      <Button type="submit" variant="contained" startIcon={<SearchIcon />}>
        Search
      </Button>
    </Box>
  );
}
