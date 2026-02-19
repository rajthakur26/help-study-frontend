'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { Container, Typography, Box, Button } from '@mui/material';
import Link from 'next/link';

export default function SingleUser() {
  const { id } = useParams();
  const [user, setUser] = useState(null);

  useEffect(() => {
    fetch(`https://dummyjson.com/users/${id}`)
      .then(res => res.json())
      .then(data => setUser(data));
  }, [id]);

  if (!user) return <p>Loading...</p>;

  return (
    <Container>
      <Box mt={5}>
        <Typography variant="h4">
          {user.firstName} {user.lastName}
        </Typography>

        <Typography>Email: {user.email}</Typography>
        <Typography>Phone: {user.phone}</Typography>
        <Typography>Gender: {user.gender}</Typography>
        <Typography>Company: {user.company?.name}</Typography>

        <Box mt={3}>
          <Link href="/users">
            <Button variant="contained">Back to Users</Button>
          </Link>
        </Box>
      </Box>
    </Container>
  );
}
