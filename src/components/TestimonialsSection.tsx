import { Avatar, Box, Card, CardContent, Container, Grid, Stack, Typography } from '@mui/material';
import StarIcon from '@mui/icons-material/Star';

interface TestimonialCardProps {
  name: string;
  role: string;
  company: string;
  image: string;
  content: string;
  rating: number;
}

const TestimonialCard = ({
  name,
  role,
  company,
  content,
  rating,
}: TestimonialCardProps) => {
  return (
    <Card
      sx={{
        height: '100%',
        borderRadius: '1rem',
        border: '1px solid #e0e4e8',
        background: '#ffffff',
        transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
        '&:hover': {
          boxShadow: '0 20px 40px rgba(0, 0, 0, 0.1)',
          transform: 'translateY(-4px)',
        },
      }}
    >
      <CardContent sx={{ p: 4 }}>
        {/* Rating Stars */}
        <Box sx={{ display: 'flex', gap: 0.5, mb: 2 }}>
          {Array.from({ length: rating }).map((_, i) => (
            <StarIcon
              key={i}
              sx={{
                fontSize: '1rem',
                color: '#f59e0b',
              }}
            />
          ))}
        </Box>

        {/* Quote */}
        <Typography
          sx={{
            fontSize: '1rem',
            color: '#1a1f36',
            lineHeight: 1.8,
            mb: 4,
            fontStyle: 'italic',
          }}
        >
          "{content}"
        </Typography>

        {/* Author Info */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <Avatar
            sx={{
              width: 48,
              height: 48,
              background: 'linear-gradient(135deg, #1a1f36 0%, #2d3561 100%)',
              color: '#00d4ff',
              fontWeight: 700,
              fontSize: '1.25rem',
            }}
          >
            {name.charAt(0)}
          </Avatar>
          <Box>
            <Typography
              sx={{
                fontWeight: 600,
                color: '#1a1f36',
                fontSize: '0.95rem',
              }}
            >
              {name}
            </Typography>
            <Typography
              sx={{
                fontSize: '0.85rem',
                color: '#6c7280',
              }}
            >
              {role} @ {company}
            </Typography>
          </Box>
        </Box>
      </CardContent>
    </Card>
  );
};

export const TestimonialsSection = () => {
  const testimonials: TestimonialCardProps[] = [
    {
      name: 'Sarah Anderson',
      role: 'Product Manager',
      company: 'TechCorp',
      image: 'SA',
      content:
        'This dashboard has completely transformed how our team manages users and content. The interface is intuitive and the performance is exceptional.',
      rating: 5,
    },
    {
      name: 'Michael Chen',
      role: 'CTO',
      company: 'Innovation Labs',
      image: 'MC',
      content:
        'We switched to this platform 6 months ago and have seen a 40% improvement in team productivity. Highly recommended for any growing organization.',
      rating: 5,
    },
    {
      name: 'Emma Rodriguez',
      role: 'Operations Lead',
      company: 'Global Solutions',
      image: 'ER',
      content:
        'The support team is incredibly responsive and the features keep evolving based on user feedback. Best decision we made this year.',
      rating: 5,
    },
  ];

  return (
    <Box
      id="testimonials"
      sx={{
        py: { xs: 8, md: 12 },
        background: '#f5f7fa',
      }}
    >
      <Container maxWidth="lg">
        {/* Section Header */}
        <Stack
          spacing={2}
          sx={{
            textAlign: 'center',
            alignItems: 'center',
            mb: 8,
          }}
        >
          <Typography
            sx={{
              fontSize: '0.875rem',
              fontWeight: 600,
              color: '#00d4ff',
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
              textAlign: 'center',
            }}
          >
            What Customers Say
          </Typography>
          <Typography
            variant="h2"
            sx={{
              color: '#1a1f36',
              textAlign: 'center',
            }}
          >
            Trusted by Thousands
          </Typography>
          <Typography
            sx={{
              fontSize: '1.125rem',
              color: '#6c7280',
              maxWidth: '600px',
              margin: '0 auto',
              lineHeight: 1.8,
              textAlign: 'center',
            }}
          >
            Join satisfied customers who have revolutionized their workflow with our platform.
          </Typography>
        </Stack>

        {/* Testimonials Grid */}
        <Grid container spacing={4}>
          {testimonials.map((testimonial, index) => (
            <Grid item xs={12} md={4} key={index}>
              <TestimonialCard {...testimonial} />
            </Grid>
          ))}
        </Grid>

        {/* Trust Badges */}
        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          spacing={4}
          sx={{
            mt: 12,
            justifyContent: 'center',
            alignItems: 'center',
            textAlign: 'center',
          }}
        >
          {[
            { number: '2K+', label: 'Happy Users' },
            { number: '99.9%', label: 'Uptime' },
            { number: '24/7', label: 'Support' },
          ].map((badge, index) => (
            <Box key={index}>
              <Typography
                sx={{
                  fontSize: '2rem',
                  fontWeight: 700,
                  color: '#00d4ff',
                }}
              >
                {badge.number}
              </Typography>
              <Typography sx={{ fontSize: '0.95rem', color: '#6c7280' }}>
                {badge.label}
              </Typography>
            </Box>
          ))}
        </Stack>
      </Container>
    </Box>
  );
};
