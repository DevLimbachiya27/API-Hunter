import React from "react";
import { AppBar, Toolbar, Typography } from "@mui/material";

export default function Navbar() {
  return (
    <AppBar position="sticky" elevation={0} sx={{ bgcolor: "#111827" }}>
      <Toolbar sx={{ maxWidth: 1200, mx: "auto", width: "100%" }}>
        <Typography variant="h6" sx={{ fontWeight: 900 }}>
          API Hunter — Beauty Store
        </Typography>
      </Toolbar>
    </AppBar>
  );
}
