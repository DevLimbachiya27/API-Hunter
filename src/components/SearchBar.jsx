import React from "react";
import { Box, TextField } from "@mui/material";

export default function SearchBar({ search, setSearch }) {
  return (
    <Box sx={{ mb: 3 }}>
      <TextField
        label="Search Beauty Product..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        fullWidth
      />
    </Box>
  );
}
