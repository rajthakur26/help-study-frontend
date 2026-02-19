'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { TextField, Button, Container, Typography, Box } from '@mui/material';
import { useAuthStore } from '../../store/authStore';

export default function Login() {
  const login = useAuthStore((state) => state.login);
  const router = useRouter();

  const [username, setUsername] = useState('emilys');
  const [password, setPassword] = useState('emilyspass');

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await login(username, password);
      router.push('/dashboard');
    } catch (error) {
      alert("Login Failed");
    }
  };

  return (
    <Container maxWidth="sm">
      <Box mt={10}>
        <Typography variant="h4" gutterBottom>
          Admin Login
        </Typography>

        <form onSubmit={handleSubmit}>
          <TextField
            fullWidth
            margin="normal"
            label="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />

          <TextField
            fullWidth
            margin="normal"
            label="Password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <Button type="submit" variant="contained" fullWidth>
            Login
          </Button>
        </form>
      </Box>
    </Container>
  );
}
