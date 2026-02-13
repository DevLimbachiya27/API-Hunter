import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  Box,
  Button,
  Chip,
  Container,
  Typography,
  Card,
  CardMedia,
  CardContent,
  Stack,
} from "@mui/material";
import { useNavigate, useParams } from "react-router-dom";
import Navbar from "../components/Navbar";
import Loader from "../components/Loader";
import ErrorBox from "../components/ErrorBox";

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function fetchSingleProduct() {
    try {
      setLoading(true);
      setError("");

      const res = await axios.get(`https://dummyjson.com/products/${id}`);
      setProduct(res.data);
    } catch (err) {
      setError("Product details load nahi ho rahe.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchSingleProduct();
  }, [id]);

  return (
    <>
      <Navbar />

      <Container sx={{ maxWidth: "1000px !important", py: 4 }}>
        <Button
          onClick={() => navigate("/")}
          sx={{ mb: 3, textTransform: "none", fontWeight: 700 }}
        >
          ⬅ Back
        </Button>

        {loading && <Loader />}
        {error && <ErrorBox msg={error} />}

        {product && (
          <Card sx={{ borderRadius: "22px", overflow: "hidden" }}>
            <CardMedia
              component="img"
              height="420"
              image={
                product.thumbnail ||
                "https://dummyimage.com/600x600/f3f4f6/111827&text=No+Image"
              }
              alt={product.title}
              sx={{ objectFit: "contain", bgcolor: "#f9fafb", p: 2 }}
            />

            <CardContent>
              <Typography variant="h5" sx={{ fontWeight: 900, mb: 1 }}>
                {product.title}
              </Typography>

              <Typography sx={{ color: "text.secondary", mb: 2 }}>
                Brand: <b>{product.brand}</b> • Category:{" "}
                <b>{product.category}</b>
              </Typography>

              <Stack
                direction="row"
                spacing={1}
                sx={{ flexWrap: "wrap", mb: 2 }}
              >
                <Chip label={` ${product.rating}`} color="warning" />
                <Chip label={`$${product.price}`} color="success" />
                <Chip
                  label={`${product.discountPercentage}% OFF`}
                  color="primary"
                  variant="outlined"
                />
              </Stack>

              <Typography sx={{ lineHeight: 1.8 }}>
                {product.description}
              </Typography>

              {/* Extra images */}
              {product.images?.length > 0 && (
                <Box sx={{ mt: 4 }}>
                  <Typography sx={{ fontWeight: 900, mb: 2 }}>
                    More Images
                  </Typography>

                  <Box
                    sx={{
                      display: "grid",
                      gridTemplateColumns: {
                        xs: "1fr 1fr",
                        md: "1fr 1fr 1fr 1fr",
                      },
                      gap: 2,
                    }}
                  >
                    {product.images.slice(0, 4).map((img, index) => (
                      <Box
                        key={index}
                        component="img"
                        src={img}
                        alt="product"
                        sx={{
                          width: "100%",
                          height: "140px",
                          objectFit: "cover",
                          borderRadius: "16px",
                          border: "1px solid #e5e7eb",
                        }}
                      />
                    ))}
                  </Box>
                </Box>
              )}
            </CardContent>
          </Card>
        )}
      </Container>
    </>
  );
}
