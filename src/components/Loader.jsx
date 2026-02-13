import React from "react";
import { Box, CircularProgress, Typography } from "@mui/material";

export default function Loader() {
  return (
    <Box sx={{ textAlign: "center", py: 6 }}>
      <CircularProgress />
      <Typography sx={{ mt: 2, color: "text.secondary" }}>
        Loading products...
      </Typography>
    </Box>
  );
}
