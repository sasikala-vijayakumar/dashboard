import {
  Box,
  Card,
  CardContent,
  Container,
  Grid,
  Stack,
  Typography,
} from '@mui/material';
import PeopleIcon from '@mui/icons-material/People';
import ArticleIcon from '@mui/icons-material/Article';
import EditIcon from '@mui/icons-material/Edit';
import SearchIcon from '@mui/icons-material/Search';
import SecurityIcon from '@mui/icons-material/Security';
import SpeedIcon from '@mui/icons-material/Speed';

interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  gradient: string;
}

const FeatureCard = ({ icon, title, description, gradient }: FeatureCardProps) => {
  return (
    <Card
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        borderRadius: '1rem',
        border: '1px solid #e0e4e8',
        background: '#ffffff',
        transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
        '&:hover': {
          transform: 'translateY(-8px)',
          boxShadow: '0 20px 40px rgba(0, 0, 0, 0.1)',
          borderColor: '#00d4ff',
        },
      }}
    >
      <CardContent sx={{ p: 4 }}>
        {/* Icon Box */}
        <Box
          sx={{
            width: 64,
            height: 64,
            background: gradient,
            borderRadius: '1rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            mb: 3,
            color: '#ffffff',
            fontSize: '2rem',
          }}
        >
          {icon}
        </Box>

        {/* Title */}
        <Typography
          variant="h5"
          sx={{
            mb: 1.5,
            fontWeight: 700,
            color: '#1a1f36',
          }}
        >
          {title}
        </Typography>

        {/* Description */}
        <Typography
          variant="body2"
          sx={{
            color: '#6c7280',
            lineHeight: 1.8,
            fontSize: '0.95rem',
          }}
        >
          {description}
        </Typography>
      </CardContent>
    </Card>
  );
};

export const FeaturesSection = () => {
  const features = [
    {
      icon: <PeopleIcon />,
      title: 'User Management',
      description: 'Easily manage and organize users with a clean, intuitive interface. View profiles and manage permissions.',
      gradient: 'linear-gradient(135deg, #1a1f36 0%, #2d3561 100%)',
    },
    {
      icon: <ArticleIcon />,
      title: 'Post Creation',
      description: 'Create, edit, and publish posts effortlessly. Rich content editing tools for professional results.',
      gradient: 'linear-gradient(135deg, #00d4ff 0%, #0097b2 100%)',
    },
    {
      icon: <EditIcon />,
      title: 'Easy Editing',
      description: 'Edit posts on the fly with our responsive editor. Save changes instantly with real-time updates.',
      gradient: 'linear-gradient(135deg, #ff6b6b 0%, #ff8787 100%)',
    },
    {
      icon: <SearchIcon />,
      title: 'Smart Search',
      description: 'Find exactly what you need with powerful search and filter capabilities across all content.',
      gradient: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
    },
    {
      icon: <SecurityIcon />,
      title: 'Secure & Safe',
      description: 'Enterprise-grade security ensures your data is protected with encryption and access controls.',
      gradient: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
    },
    {
      icon: <SpeedIcon />,
      title: 'Lightning Fast',
      description: 'Optimized performance with instant load times. Experience speed without sacrificing functionality.',
      gradient: 'linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)',
    },
  ];

  return (
    <Box
      id="features"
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
            Powerful Features
          </Typography>
          <Typography
            variant="h2"
            sx={{
              color: '#1a1f36',
              textAlign: 'center',
            }}
          >
            Everything You Need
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
            A complete suite of tools designed to streamline your workflow and boost productivity.
          </Typography>
        </Stack>

        {/* Features Grid */}
        <Grid container spacing={4}>
          {features.map((feature, index) => (
            <Grid item xs={12} sm={6} md={4} key={index}>
              <FeatureCard
                icon={feature.icon}
                title={feature.title}
                description={feature.description}
                gradient={feature.gradient}
              />
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
};
