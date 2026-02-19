'use client';

import { useEffect, useState } from 'react';
import { useUserStore } from '../../store/userStore';
import {
  Container,
  Typography,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Button,
  TextField,
  Box,
} from '@mui/material';
import Link from 'next/link';
import ProtectedRoute from '../../components/ProtectedRoute';

export default function Users() {
  const { users, fetchUsers, searchUsers, total, limit, skip } =
    useUserStore();

  const [search, setSearch] = useState('');

  useEffect(() => {
    fetchUsers(limit, skip);
  }, [skip]);

  const nextPage = () => {
    if (skip + limit < total) {
      fetchUsers(limit, skip + limit);
    }
  };

  const prevPage = () => {
    if (skip - limit >= 0) {
      fetchUsers(limit, skip - limit);
    }
  };

  return (
    <ProtectedRoute>
      <Container>
        <Typography variant="h4" mt={3}>
          Users
        </Typography>

        <Box mt={2} mb={2}>
          <TextField
            label="Search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <Button onClick={() => searchUsers(search)}>
            Search
          </Button>
        </Box>

        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Name</TableCell>
              <TableCell>Email</TableCell>
              <TableCell>Phone</TableCell>
              <TableCell>Action</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {users.map((u) => (
              <TableRow key={u.id}>
                <TableCell>
                  {u.firstName} {u.lastName}
                </TableCell>
                <TableCell>{u.email}</TableCell>
                <TableCell>{u.phone}</TableCell>
                <TableCell>
                  <Link href={`/users/${u.id}`}>
                    <Button>View</Button>
                  </Link>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>

        <Box mt={3}>
          <Button onClick={prevPage} disabled={skip === 0}>
            Previous
          </Button>
          <Button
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
