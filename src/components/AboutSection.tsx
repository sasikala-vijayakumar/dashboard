import { Box, Button, Container, Grid, Stack, Typography } from '@mui/material';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';

export const AboutSection = () => {
  const benefits = [
    'Intuitive user interface',
    'Real-time data synchronization',
    'Advanced analytics & reporting',
    'Multi-user collaboration',
    'Automated workflows',
    ' 24/7 customer support',
  ];

  return (
    <Box
      id="about"
      sx={{
        py: { xs: 8, md: 12 },
        background: '#ffffff',
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={6} alignItems="center">
          {/* Left - Image/Illustration */}
          <Grid item xs={12} md={5}>
            <Box
              sx={{
                position: 'relative',
                height: { xs: '300px', md: '500px' },
                borderRadius: '1.5rem',
                background: 'linear-gradient(135deg, rgba(0, 212, 255, 0.15) 0%, rgba(26, 31, 54, 0.08) 100%)',
                border: '1px solid rgba(0, 212, 255, 0.2)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                overflow: 'hidden',
                boxShadow: '0 20px 60px rgba(0, 0, 0, 0.08)',
              }}
            >
              {/* Placeholder pattern */}
              <Box
                sx={{
                  position: 'absolute',
                  width: '100%',
                  height: '100%',
                  backgroundImage: `
                    linear-gradient(45deg, rgba(0, 212, 255, 0.1) 25%, transparent 25%),
                    linear-gradient(-45deg, rgba(0, 212, 255, 0.1) 25%, transparent 25%),
                    linear-gradient(45deg, transparent 75%, rgba(0, 212, 255, 0.1) 75%),
                    linear-gradient(-45deg, transparent 75%, rgba(0, 212, 255, 0.1) 75%)
                  `,
                  backgroundSize: '40px 40px',
                  backgroundPosition: '0 0, 0 20px, 20px -20px, -20px 0px',
                  opacity: 0.4,
                }}
              />
              <Typography
                sx={{
                  position: 'relative',
                  fontSize: '6rem',
                  fontWeight: 700,
                  color: 'rgba(0, 212, 255, 0.3)',
                  textAlign: 'center',
                }}
              >
                Dashboard
              </Typography>
            </Box>
          </Grid>

          {/* Right - Content */}
          <Grid item xs={12} md={7}>
            <Stack spacing={3}>
              {/* Overline */}
              <Typography
                sx={{
                  fontSize: '0.875rem',
                  fontWeight: 600,
                  color: '#00d4ff',
                  textTransform: 'uppercase',
                  letterSpacing: '0.05em',
                }}
              >
                About Our Platform
              </Typography>

              {/* Title */}
              <Typography
                variant="h2"
                sx={{
                  color: '#1a1f36',
                }}
              >
                Built for Modern Teams
              </Typography>

              {/* Description */}
              <Typography
                sx={{
                  fontSize: '1.125rem',
                  color: '#6c7280',
                  lineHeight: 1.8,
                }}
              >
                Our platform combines powerful features with an elegant, user-friendly interface. Whether you're managing
                a small team or scaling to thousands of users, our dashboard adapts to your needs.
              </Typography>

              {/* Benefits Grid */}
              <Grid container spacing={2} sx={{ my: 2 }}>
                {benefits.map((benefit, index) => (
                  <Grid item xs={12} sm={6} key={index}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                      <CheckCircleIcon
                        sx={{
                          color: '#10b981',
                          fontSize: '1.5rem',
                          flexShrink: 0,
                        }}
                      />
                      <Typography
                        sx={{
                          color: '#1a1f36',
                          fontWeight: 500,
                        }}
                      >
                        {benefit}
                      </Typography>
                    </Box>
                  </Grid>
                ))}
              </Grid>

              {/* CTA Button */}
              <Box sx={{ pt: 2 }}>
                <Button
                  variant="contained"
                  size="large"
                  endIcon={<ArrowForwardIcon />}
                  sx={{
                    px: 4,
                    py: 1.5,
                  }}
                >
                  Learn More About Us
                </Button>
              </Box>
            </Stack>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};
