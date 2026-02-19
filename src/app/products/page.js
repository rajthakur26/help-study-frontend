'use client';

import { useEffect, useState } from 'react';
import { useProductStore } from '../../store/productStore';
import {
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  CardMedia,
  Button,
  TextField,
  Select,
  MenuItem,
  Box,
} from '@mui/material';
import Link from 'next/link';
import ProtectedRoute from '../../components/ProtectedRoute';

export default function Products() {
  const {
    products,
    fetchProducts,
    searchProducts,
    total,
    limit,
    skip,
    categories,
    fetchCategories,
    filterByCategory,
  } = useProductStore();

  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');

  useEffect(() => {
    fetchProducts(limit, skip);
    fetchCategories();
  }, [skip]);

  const nextPage = () => {
    if (skip + limit < total) {
      fetchProducts(limit, skip + limit);
    }
  };

  const prevPage = () => {
    if (skip - limit >= 0) {
      fetchProducts(limit, skip - limit);
    }
  };

  return (
    <ProtectedRoute>
      <Container>
        <Typography variant="h4" mt={3}>
          Products
        </Typography>

        {/* Search + Category Filter */}
        <Box mt={2} mb={2} display="flex" gap={2}>
          <TextField
            label="Search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <Button variant="contained" onClick={() => searchProducts(search)}>
            Search
          </Button>

          <Select
            value={category}
            displayEmpty
            onChange={(e) => {
              setCategory(e.target.value);
              filterByCategory(e.target.value);
            }}
            sx={{ minWidth: 200 }}
          >
            <MenuItem value="">All Categories</MenuItem>

            {categories.map((cat) => (
              <MenuItem key={cat.slug} value={cat.slug}>
                {cat.name}
              </MenuItem>
            ))}
          </Select>
        </Box>

        {/* Products Grid */}
        <Grid container spacing={2}>
          {products.map((p) => (
            <Grid item xs={12} sm={6} md={4} key={p.id}>
              <Card>
                <CardMedia
                  component="img"
                  height="140"
                  image={p.thumbnail}
                  alt={p.title}
                />
                <CardContent>
                  <Typography variant="h6">{p.title}</Typography>
                  <Typography>${p.price}</Typography>

                  <Link href={`/products/${p.id}`}>
                    <Button size="small">View</Button>
                  </Link>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>

        {/* Pagination */}
        <Box mt={3} display="flex" gap={2}>
          <Button
            variant="outlined"
            onClick={prevPage}
            disabled={skip === 0}
          >
            Previous
          </Button>

          <Button
            variant="outlined"
            onClick={nextPage}
            disabled={skip + limit >= total}
          >
            Next
          </Button>
        </Box>
      </Container>
    </ProtectedRoute>
  );
}
