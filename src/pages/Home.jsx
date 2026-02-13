import React, { useEffect, useMemo, useState } from "react";
import axios from "axios";
import { Box, Container, Typography, Pagination } from "@mui/material";
import Navbar from "../components/Navbar";
import SearchBar from "../components/SearchBar";
import Loader from "../components/Loader";
import ErrorBox from "../components/ErrorBox";
import ProductCard from "../components/ProductCard";

export default function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");

  const [page, setPage] = useState(1);
  const perPage = 12;

  const [debouncedSearch, setDebouncedSearch] = useState("");
  useEffect(() => {
    const timer = setTimeout(() => setDebouncedSearch(search), 500);
    return () => clearTimeout(timer);
  }, [search]);

  async function fetchProducts() {
    try {
      setLoading(true);
      setError("");

      const [beautyRes, skincareRes] = await Promise.all([
        axios.get("https://dummyjson.com/products/category/beauty"),
        axios.get("https://dummyjson.com/products/category/skin-care"),
      ]);

      const beautyProducts = beautyRes.data.products || [];
      const skincareProducts = skincareRes.data.products || [];

      const mergedProducts = [...beautyProducts, ...skincareProducts];

      setProducts(mergedProducts);
      setPage(1);
    } catch (err) {
      setError("API error: Products load nahi ho rahe. Try again!");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchProducts();
  }, []);

  const filteredProducts = useMemo(() => {
    return products.filter((p) =>
      p.title?.toLowerCase().includes(debouncedSearch.toLowerCase()),
    );
  }, [products, debouncedSearch]);

  const totalPages = Math.ceil(filteredProducts.length / perPage);
  const paginatedProducts = filteredProducts.slice(
    (page - 1) * perPage,
    page * perPage,
  );

  return (
    <>
      <Navbar />

      <Container sx={{ maxWidth: "1200px !important", py: 4 }}>
        <Typography variant="h4" sx={{ fontWeight: 900, mb: 1 }}>
          Beauty & Cosmetics Products
        </Typography>

        <Typography sx={{ color: "text.secondary", mb: 3 }}>
          API Hunter Project — DummyJSON Beauty + SkinCare API (20+ products)
        </Typography>

        <SearchBar search={search} setSearch={setSearch} />

        {loading && <Loader />}
        {error && <ErrorBox msg={error} />}

        {!loading && !error && filteredProducts.length === 0 && (
          <Typography sx={{ textAlign: "center", py: 6 }}>
            No products found
          </Typography>
        )}

        <Box
          sx={{
            display: "grid",
            gap: 2.5,
            gridTemplateColumns: {
              xs: "1fr",
              sm: "1fr 1fr",
              md: "1fr 1fr 1fr",
              lg: "1fr 1fr 1fr 1fr",
            },
          }}
        >
          {paginatedProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </Box>

        {totalPages > 1 && (
          <Box sx={{ display: "flex", justifyContent: "center", mt: 5 }}>
            <Pagination
              count={totalPages}
              page={page}
              onChange={(e, value) => setPage(value)}
              color="primary"
            />
          </Box>
        )}
      </Container>
    </>
  );
}
