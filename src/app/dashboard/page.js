'use client';

import { Container, Typography, Box, Button } from '@mui/material';
import Link from 'next/link';
import ProtectedRoute from '../../components/ProtectedRoute';

export default function Dashboard() {
  return (
    <ProtectedRoute>
      <Container>
        <Box mt={5}>
          <Typography variant="h4" gutterBottom>
            Dashboard
          </Typography>

          <Box mt={3}>
            <Link href="/users">
              <Button variant="contained" sx={{ mr: 2 }}>
                Users
              </Button>
            </Link>

            <Link href="/products">
              <Button variant="contained">
                Products
              </Button>
            </Link>
          </Box>
        </Box>
      </Container>
    </ProtectedRoute>
  );
}
