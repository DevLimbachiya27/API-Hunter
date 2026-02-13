import React, { useState } from "react";
import {
  Card,
  CardContent,
  CardMedia,
  Typography,
  Chip,
  Button,
  Stack,
  Box,
} from "@mui/material";
import { useNavigate } from "react-router-dom";

export default function ProductCard({ product }) {
  const navigate = useNavigate();

  const [imgSrc, setImgSrc] = useState(
    product.thumbnail ||
      "https://dummyimage.com/600x600/f3f4f6/111827&text=No+Image",
  );

  return (
    <Card
      sx={{
        height: "100%",
        borderRadius: "18px",
        overflow: "hidden",
        boxShadow: "0 10px 25px rgba(0,0,0,0.08)",
        transition: "0.25s",
        display: "flex",
        flexDirection: "column",
        "&:hover": {
          transform: "translateY(-6px)",
          boxShadow: "0 18px 35px rgba(0,0,0,0.14)",
        },
      }}
    >
      <Box sx={{ bgcolor: "#f9fafb", p: 2 }}>
        <CardMedia
          component="img"
          height="220"
          image={imgSrc}
          alt={product.title}
          onError={() =>
            setImgSrc(
              "https://dummyimage.com/600x600/f3f4f6/111827&text=No+Image",
            )
          }
          sx={{
            width: "100%",
            objectFit: "cover",
            borderRadius: "14px",
          }}
        />
      </Box>

      <CardContent sx={{ flexGrow: 1 }}>
        <Typography variant="subtitle1" sx={{ fontWeight: 900 }} noWrap>
          {product.title}
        </Typography>

        <Typography variant="body2" sx={{ color: "text.secondary", mb: 1 }}>
          {product.brand} {product.rating}
        </Typography>

        <Stack direction="row" spacing={1} sx={{ flexWrap: "wrap", mb: 2 }}>
          <Chip
            size="small"
            label={product.category}
            variant="outlined"
            sx={{ fontWeight: 700 }}
          />

          <Chip
            size="small"
            label={`$${product.price}`}
            color="success"
            variant="outlined"
            sx={{ fontWeight: 800 }}
          />
        </Stack>

        <Typography
          variant="body2"
          sx={{
            color: "text.secondary",
            lineHeight: 1.6,
            display: "-webkit-box",
            overflow: "hidden",
            WebkitLineClamp: 2,
            WebkitBoxOrient: "vertical",
            minHeight: "44px",
          }}
        >
          {product.description}
        </Typography>
      </CardContent>

      <Box sx={{ p: 2, pt: 0 }}>
        <Button
          fullWidth
          variant="contained"
          onClick={() => navigate(`/product/${product.id}`)}
          sx={{
            borderRadius: "14px",
            fontWeight: 800,
            textTransform: "none",
            bgcolor: "#111827",
            py: 1.2,
            "&:hover": { bgcolor: "#000" },
          }}
        >
          View Details
        </Button>
      </Box>
    </Card>
  );
}
