import { Box, Container, Grid, Link, Stack, Typography, Divider } from '@mui/material';
import FacebookIcon from '@mui/icons-material/Facebook';
import TwitterIcon from '@mui/icons-material/Twitter';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import GitHubIcon from '@mui/icons-material/GitHub';

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerSections = [
    {
      title: 'Product',
      links: ['Features', 'Pricing', 'Security', 'Enterprise'],
    },
    {
      title: 'Company',
      links: ['About', 'Blog', 'Careers', 'Press'],
    },
    {
      title: 'Resources',
      links: ['Documentation', 'API', 'Status', 'Support'],
    },
    {
      title: 'Legal',
      links: ['Privacy', 'Terms', 'Cookie Policy', 'Compliance'],
    },
  ];

  const socialLinks = [
    { icon: <FacebookIcon />, label: 'Facebook', href: '#' },
    { icon: <TwitterIcon />, label: 'Twitter', href: '#' },
    { icon: <LinkedInIcon />, label: 'LinkedIn', href: '#' },
    { icon: <GitHubIcon />, label: 'GitHub', href: '#' },
  ];

  return (
    <Box
      component="footer"
      id="contact"
      sx={{
        background: '#ffffff',
        borderTop: '1px solid #e0e4e8',
      }}
    >
      <Container maxWidth="lg" sx={{ py: 8 }}>
        <Grid container spacing={6}>
          {/* Brand Column */}
          <Grid item xs={12} sm={6} md={3}>
            <Stack spacing={3}>
              {/* Logo */}
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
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

              {/* Description */}
              <Typography
                sx={{
                  fontSize: '0.95rem',
                  color: '#6c7280',
                  lineHeight: 1.6,
                }}
              >
                A modern, elegant platform for managing users and posts with enterprise-grade features.
              </Typography>

              {/* Social Links */}
              <Stack direction="row" spacing={1}>
                {socialLinks.map((social, index) => (
                  <Link
                    key={index}
                    href={social.href}
                    sx={{
                      width: 40,
                      height: 40,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      borderRadius: '0.5rem',
                      backgroundColor: '#f5f7fa',
                      color: '#1a1f36',
                      transition: 'all 0.3s ease',
                      '&:hover': {
                        backgroundColor: '#00d4ff',
                        color: '#ffffff',
                      },
                    }}
                    aria-label={social.label}
                  >
                    {social.icon}
                  </Link>
                ))}
              </Stack>
            </Stack>
          </Grid>

          {/* Footer Links */}
          {footerSections.map((section, index) => (
            <Grid item xs={12} sm={6} md={2} key={index}>
              <Stack spacing={2}>
                <Typography
                  sx={{
                    fontWeight: 600,
                    color: '#1a1f36',
                    fontSize: '0.95rem',
                  }}
                >
                  {section.title}
                </Typography>
                <Stack spacing={1.5}>
                  {section.links.map((link, linkIndex) => (
                    <Link
                      key={linkIndex}
                      href="#"
                      sx={{
                        fontSize: '0.9rem',
                        color: '#6c7280',
                        textDecoration: 'none',
                        transition: 'color 0.3s ease',
                        '&:hover': {
                          color: '#00d4ff',
                        },
                      }}
                    >
                      {link}
                    </Link>
                  ))}
                </Stack>
              </Stack>
            </Grid>
          ))}
        </Grid>

        {/* Divider */}
        <Divider sx={{ my: 6, borderColor: '#e0e4e8' }} />

        {/* Bottom Section */}
        <Stack
          direction={{ xs: 'column', md: 'row' }}
          justifyContent="space-between"
          alignItems={{ xs: 'flex-start', md: 'center' }}
          spacing={2}
        >
          {/* Copyright */}
          <Typography
            sx={{
              fontSize: '0.9rem',
              color: '#6c7280',
            }}
          >
            © {currentYear} Dashboard. All rights reserved.
          </Typography>

          {/* Bottom Links */}
          <Stack direction="row" spacing={4}>
            <Link
              href="#"
              sx={{
                fontSize: '0.9rem',
                color: '#6c7280',
                textDecoration: 'none',
                '&:hover': {
                  color: '#1a1f36',
                },
              }}
            >
              Privacy Policy
            </Link>
            <Link
              href="#"
              sx={{
                fontSize: '0.9rem',
                color: '#6c7280',
                textDecoration: 'none',
                '&:hover': {
                  color: '#1a1f36',
                },
              }}
            >
              Terms of Service
            </Link>
            <Link
              href="#"
              sx={{
                fontSize: '0.9rem',
                color: '#6c7280',
                textDecoration: 'none',
                '&:hover': {
                  color: '#1a1f36',
                },
              }}
            >
              Cookie Settings
            </Link>
          </Stack>
        </Stack>
      </Container>
    </Box>
  );
};
