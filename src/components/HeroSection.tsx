import { Box, Button, Container, Stack, Typography } from '@mui/material';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import { useNavigate } from 'react-router-dom';

export const HeroSection = () => {
  const navigate = useNavigate();

  return (
    <Box
      sx={{
        position: 'relative',
        overflow: 'hidden',
        py: { xs: 8, md: 12 },
        background: 'linear-gradient(135deg, #f5f7fa 0%, #ffffff 100%)',
      }}
    >
      {/* Background decoration */}
      <Box
        sx={{
          position: 'absolute',
          top: 0,
          right: 0,
          width: { xs: '200px', md: '400px' },
          height: { xs: '200px', md: '400px' },
          background: 'radial-gradient(circle, rgba(0, 212, 255, 0.1) 0%, transparent 70%)',
          borderRadius: '50%',
          transform: 'translate(50%, -50%)',
          zIndex: 0,
        }}
      />
      <Box
        sx={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          width: { xs: '150px', md: '300px' },
          height: { xs: '150px', md: '300px' },
          background: 'radial-gradient(circle, rgba(26, 31, 54, 0.05) 0%, transparent 70%)',
          borderRadius: '50%',
          transform: 'translate(-50%, 50%)',
          zIndex: 0,
        }}
      />

      <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 1 }}>
        <Stack
          direction={{ xs: 'column', lg: 'row' }}
          spacing={6}
          alignItems="center"
          justifyContent="space-between"
        >
          {/* Left Content */}
          <Stack
            spacing={4}
            sx={{
              flex: 1,
              textAlign: { xs: 'center', lg: 'left' },
            }}
          >
            {/* Badge */}
            <Box
              sx={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 1,
                backgroundColor: 'rgba(0, 212, 255, 0.1)',
                border: '1px solid rgba(0, 212, 255, 0.3)',
                borderRadius: '2rem',
                px: 2,
                py: 0.75,
                width: 'fit-content',
                margin: '0 auto',
                '@media (max-width: 900px)': {
                  margin: 0,
                },
              }}
            >
              <Box
                sx={{
                  width: 8,
                  height: 8,
                  backgroundColor: '#00d4ff',
                  borderRadius: '50%',
                  animation: 'pulse 2s infinite',
                  '@keyframes pulse': {
                    '0%, 100%': { opacity: 1 },
                    '50%': { opacity: 0.5 },
                  },
                }}
              />
              <Typography
                sx={{
                  fontSize: '0.875rem',
                  fontWeight: 600,
                  color: '#00d4ff',
                }}
              >
                New & Modern
              </Typography>
            </Box>

            {/* Main Headline */}
            <Typography
              variant="h1"
              sx={{
                background: 'linear-gradient(135deg, #1a1f36 0%, #2d3561 100%)',
                backgroundClip: 'text',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              Manage Users & Posts with Elegance
            </Typography>

            {/* Subheadline */}
            <Typography
              variant="body1"
              sx={{
                fontSize: { xs: '1rem', md: '1.125rem' },
                color: '#6c7280',
                lineHeight: 1.8,
                maxWidth: '600px',
              }}
            >
              A premium dashboard experience designed for modern teams. Seamlessly manage users, create posts,
              and collaborate in real-time with an intuitive interface.
            </Typography>

            {/* CTA Buttons */}
            <Stack
              direction={{ xs: 'column', sm: 'row' }}
              spacing={2}
              sx={{
                '@media (max-width: 900px)': {
                  justifyContent: 'center',
                },
              }}
            >
              <Button
                variant="contained"
                size="large"
                endIcon={<ArrowForwardIcon />}
                onClick={() => navigate('/dashboard')}
                sx={{
                  px: 4,
                  py: 1.5,
                  fontSize: '1rem',
                  fontWeight: 600,
                }}
              >
                Explore Dashboard
              </Button>
              <Button
                variant="outlined"
                size="large"
                onClick={() => {
                  const element = document.getElementById('features');
                  element?.scrollIntoView({ behavior: 'smooth' });
                }}
                sx={{
                  px: 4,
                  py: 1.5,
                  fontSize: '1rem',
                  borderColor: '#e0e4e8',
                  color: '#1a1f36',
                  '&:hover': {
                    borderColor: '#1a1f36',
                    backgroundColor: 'rgba(26, 31, 54, 0.02)',
                  },
                }}
              >
                Learn More
              </Button>
            </Stack>

            {/* Social Proof */}
            <Stack
              direction="row"
              spacing={3}
              sx={{
                pt: 2,
                '@media (max-width: 900px)': {
                  justifyContent: 'center',
                },
              }}
            >
              <Box>
                <Typography
                  sx={{
                    fontSize: '1.5rem',
                    fontWeight: 700,
                    color: '#1a1f36',
                  }}
                >
                  10+
                </Typography>
                <Typography sx={{ fontSize: '0.875rem', color: '#6c7280' }}>
                  Active Users
                </Typography>
              </Box>
              <Box sx={{ borderLeft: '1px solid #e0e4e8', pl: 3 }}>
                <Typography
                  sx={{
                    fontSize: '1.5rem',
                    fontWeight: 700,
                    color: '#1a1f36',
                  }}
                >
                  50+
                </Typography>
                <Typography sx={{ fontSize: '0.875rem', color: '#6c7280' }}>
                  Posts Created
                </Typography>
              </Box>
            </Stack>
          </Stack>

          {/* Right Illustration */}
          <Box
            sx={{
              flex: 1,
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
            }}
          >
            <Box
              sx={{
                width: { xs: '100%', md: '500px' },
                height: { xs: '300px', md: '400px' },
                background: 'linear-gradient(135deg, rgba(0, 212, 255, 0.1) 0%, rgba(26, 31, 54, 0.05) 100%)',
                borderRadius: '1.5rem',
                border: '1px solid rgba(0, 212, 255, 0.2)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                position: 'relative',
                overflow: 'hidden',
                boxShadow: '0 20px 60px rgba(0, 0, 0, 0.08)',
              }}
            >
              {/* Placeholder illustration - Grid pattern */}
              <Box
                sx={{
                  position: 'absolute',
                  width: '100%',
                  height: '100%',
                  backgroundImage: `
                    linear-gradient(rgba(0, 212, 255, 0.1) 1px, transparent 1px),
                    linear-gradient(90deg, rgba(0, 212, 255, 0.1) 1px, transparent 1px)
                  `,
                  backgroundSize: '50px 50px',
                  opacity: 0.5,
                }}
              />

              {/* Floating cards animation */}
              <Stack spacing={2} sx={{ position: 'relative', zIndex: 1, p: 3 }}>
                <Box
                  sx={{
                    width: '100%',
                    height: '60px',
                    background: 'linear-gradient(135deg, #1a1f36 0%, #2d3561 100%)',
                    borderRadius: '0.5rem',
                    opacity: 0.8,
                    animation: 'float 4s ease-in-out infinite',
                    '@keyframes float': {
                      '0%, 100%': { transform: 'translateY(0px)' },
                      '50%': { transform: 'translateY(-10px)' },
                    },
                  }}
                />
                <Box
                  sx={{
                    width: '90%',
                    height: '50px',
                    background: 'linear-gradient(135deg, rgba(0, 212, 255, 0.2) 0%, rgba(0, 212, 255, 0.1) 100%)',
                    borderRadius: '0.5rem',
                    animation: 'float 4s ease-in-out 0.5s infinite',
                    '@keyframes float': {
                      '0%, 100%': { transform: 'translateY(0px)' },
                      '50%': { transform: 'translateY(-10px)' },
                    },
                  }}
                />
              </Stack>
            </Box>
          </Box>
        </Stack>
      </Container>
    </Box>
  );
};
