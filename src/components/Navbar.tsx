import { AppBar, Box, Button, Container, Stack, Typography, Link } from '@mui/material';
import { useNavigate, useLocation } from 'react-router-dom';

export const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const menuItems = ['Features', 'About', 'Testimonials', 'Contact'];

  return (
    <AppBar position="sticky" elevation={0} sx={{ top: 0, zIndex: 1000 }}>
      <Container maxWidth="lg">
        <Stack
          direction="row"
          justifyContent="space-between"
          alignItems="center"
          sx={{ py: 2 }}
        >
          {/* Logo */}
          <Box
            onClick={() => navigate('/home')}
            sx={{
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: 1,
              transition: 'transform 0.3s ease',
              '&:hover': {
                transform: 'scale(1.05)',
              },
            }}
          >
            <Box
              sx={{
                width: 40,
                height: 40,
                background: 'linear-gradient(135deg, #1a1f36 0%, #2d3561 100%)',
                borderRadius: '0.75rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#00d4ff',
                fontWeight: 700,
                fontSize: '1.5rem',
              }}
            >
              D
            </Box>
            <Typography
              variant="h6"
              sx={{
                fontWeight: 700,
                fontSize: '1.25rem',
                color: '#1a1f36',
                letterSpacing: '-0.01em',
              }}
            >
              Dashboard
            </Typography>
          </Box>

          {/* Menu Items - Desktop */}
          <Stack
            direction="row"
            spacing={4}
            sx={{
              display: { xs: 'none', md: 'flex' },
              alignItems: 'center',
            }}
          >
            {menuItems.map((item) => (
              <Link
                key={item}
                onClick={(e) => {
                  e.preventDefault();
                  if (location.pathname === '/home') {
                    // If already on home, just scroll to section
                    const element = document.getElementById(item.toLowerCase());
                    element?.scrollIntoView({ behavior: 'smooth' });
                  } else {
                    // Navigate to home with anchor
                    navigate(`/home#${item.toLowerCase()}`);
                  }
                }}
                sx={{
                  fontSize: '0.95rem',
                  fontWeight: 500,
                  color: '#1a1f36',
                  cursor: 'pointer',
                  transition: 'color 0.3s ease',
                  '&:hover': {
                    color: '#00d4ff',
                  },
                }}
              >
                {item}
              </Link>
            ))}
          </Stack>

          {/* Mobile Menu Icon */}
          <Box sx={{ display: { xs: 'flex', md: 'none' } }}>
            <Button variant="outlined">Menu</Button>
          </Box>
        </Stack>
      </Container>
    </AppBar>
  );
};
