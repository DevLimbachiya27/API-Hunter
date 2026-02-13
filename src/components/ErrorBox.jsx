import React from "react";
import { Alert } from "@mui/material";

export default function ErrorBox({ msg }) {
  return <Alert severity="error">{msg}</Alert>;
}
