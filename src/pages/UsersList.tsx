import { useNavigate } from 'react-router-dom';
import { useFetchUsers } from '../hooks';
import {
  Card,
  CardContent,
  Typography,
  Container,
  Grid,
  CircularProgress,
  Alert,
  Box,
} from '@mui/material';
import type { User } from '../types';

const UserCard = ({ user, onClick }: { user: User; onClick: () => void }) => {
  return (
    <Card
      onClick={onClick}
      sx={{
        cursor: 'pointer',
        transition: 'all 0.3s ease',
        '&:hover': {
          transform: 'translateY(-4px)',
          boxShadow: '0 8px 16px rgba(0,0,0,0.15)',
        },
      }}
    >
      <CardContent>
        <Typography variant="h6" component="div" gutterBottom>
          {user.name}
        </Typography>
        <Typography variant="body2" color="textSecondary" gutterBottom>
          <strong>Email:</strong> {user.email}
        </Typography>
        <Typography variant="body2" color="textSecondary">
          <strong>Company:</strong> {user.company.name}
        </Typography>
      </CardContent>
    </Card>
  );
};

export const UsersList = () => {
  const navigate = useNavigate();
  const { data: users, loading, error } = useFetchUsers();

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="100vh">
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return (
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Alert severity="error">{error}</Alert>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Typography variant="h4" component="h1" gutterBottom sx={{ mb: 4 }}>
        Users
      </Typography>
      <Grid container spacing={3}>
        {users.map((user) => (
          <Grid item xs={12} sm={6} md={4} key={user.id}>
            <UserCard
              user={user}
              onClick={() => navigate(`/dashboard/user/${user.id}`)}
            />
          </Grid>
        ))}
      </Grid>
    </Container>
  );
};
