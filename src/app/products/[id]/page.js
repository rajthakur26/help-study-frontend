'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { Container, Typography, Box, Button } from '@mui/material';
import Link from 'next/link';

export default function SingleProduct() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    fetch(`https://dummyjson.com/products/${id}`)
      .then(res => res.json())
      .then(data => setProduct(data));
  }, [id]);

  if (!product) return <p>Loading...</p>;

  return (
    <Container>
      <Box mt={5}>
        <Typography variant="h4">
          {product.title}
        </Typography>

        <Typography>Price: ${product.price}</Typography>
        <Typography>Category: {product.category}</Typography>
        <Typography>Rating: {product.rating}</Typography>
        <Typography>Description: {product.description}</Typography>

        <Box mt={3}>
          <Link href="/products">
            <Button variant="contained">Back to Products</Button>
          </Link>
        </Box>
      </Box>
    </Container>
  );
}
