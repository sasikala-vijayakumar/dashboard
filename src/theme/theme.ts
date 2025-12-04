import { createTheme } from '@mui/material/styles';
import type { ThemeOptions } from '@mui/material/styles';

// Premium color palette
const premiumColors = {
  primary: '#1a1f36', // Deep navy blue
  primaryLight: '#2d3561',
  primaryDark: '#0f1219',
  secondary: '#00d4ff', // Vibrant cyan
  secondaryLight: '#33e0ff',
  accent: '#ff6b6b', // Warm accent
  accentLight: '#ff8787',
  neutral: '#f5f7fa',
  neutralMedium: '#e0e4e8',
  neutralDark: '#6c7280',
  success: '#10b981',
  warning: '#f59e0b',
  error: '#ef4444',
  text: {
    primary: '#1a1f36',
    secondary: '#6c7280',
    light: '#9ca3af',
  },
  background: {
    main: '#ffffff',
    subtle: '#f5f7fa',
    darker: '#f0f2f7',
  },
};

// Create the theme
const theme = createTheme({
  palette: {
    primary: {
      main: premiumColors.primary,
      light: premiumColors.primaryLight,
      dark: premiumColors.primaryDark,
      contrastText: '#ffffff',
    },
    secondary: {
      main: premiumColors.secondary,
      light: premiumColors.secondaryLight,
      dark: '#0097b2',
      contrastText: '#ffffff',
    },
    background: {
      default: premiumColors.background.main,
      paper: premiumColors.background.main,
    },
    text: {
      primary: premiumColors.text.primary,
      secondary: premiumColors.text.secondary,
      disabled: premiumColors.text.light,
    },
    divider: premiumColors.neutralMedium,
    success: {
      main: premiumColors.success,
    },
    warning: {
      main: premiumColors.warning,
    },
    error: {
      main: premiumColors.error,
    },
  },
  typography: {
    fontFamily: '"Inter", "Segoe UI", "Roboto", "Oxygen", "Ubuntu", "Cantarell", sans-serif',
    // Headings - Large, elegant, with generous line height
    h1: {
      fontSize: '3.5rem',
      fontWeight: 700,
      lineHeight: 1.2,
      letterSpacing: '-0.02em',
      color: premiumColors.primary,
      '@media (max-width:900px)': {
        fontSize: '2.5rem',
      },
      '@media (max-width:600px)': {
        fontSize: '2rem',
      },
    },
    h2: {
      fontSize: '2.5rem',
      fontWeight: 700,
      lineHeight: 1.3,
      letterSpacing: '-0.01em',
      color: premiumColors.primary,
      '@media (max-width:900px)': {
        fontSize: '2rem',
      },
      '@media (max-width:600px)': {
        fontSize: '1.5rem',
      },
    },
    h3: {
      fontSize: '1.875rem',
      fontWeight: 700,
      lineHeight: 1.4,
      color: premiumColors.primary,
      '@media (max-width:600px)': {
        fontSize: '1.375rem',
      },
    },
    h4: {
      fontSize: '1.5rem',
      fontWeight: 600,
      lineHeight: 1.4,
      color: premiumColors.primary,
    },
    h5: {
      fontSize: '1.25rem',
      fontWeight: 600,
      lineHeight: 1.5,
      color: premiumColors.primary,
    },
    h6: {
      fontSize: '1rem',
      fontWeight: 600,
      lineHeight: 1.6,
      color: premiumColors.primary,
    },
    // Body text - Clean and readable
    body1: {
      fontSize: '1rem',
      lineHeight: 1.6,
      color: premiumColors.text.primary,
      fontWeight: 400,
    },
    body2: {
      fontSize: '0.875rem',
      lineHeight: 1.6,
      color: premiumColors.text.secondary,
      fontWeight: 400,
    },
    // Captions and labels
    caption: {
      fontSize: '0.75rem',
      lineHeight: 1.5,
      color: premiumColors.text.light,
      fontWeight: 500,
      textTransform: 'uppercase',
      letterSpacing: '0.05em',
    },
    button: {
      fontWeight: 600,
      textTransform: 'none',
      letterSpacing: '0.01em',
    },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: 'none',
          fontWeight: 600,
          fontSize: '1rem',
          padding: '0.75rem 1.5rem',
          borderRadius: '0.5rem',
          transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
          boxShadow: 'none',
          '&:hover': {
            boxShadow: '0 8px 24px rgba(0, 0, 0, 0.12)',
            transform: 'translateY(-2px)',
          },
          '&:active': {
            transform: 'translateY(0)',
          },
        },
        contained: {
          background: `linear-gradient(135deg, ${premiumColors.primary} 0%, ${premiumColors.primaryLight} 100%)`,
          color: '#ffffff',
          boxShadow: '0 4px 15px rgba(26, 31, 54, 0.2)',
          '&:hover': {
            boxShadow: '0 12px 32px rgba(26, 31, 54, 0.3)',
          },
        },
        containedSecondary: {
          background: `linear-gradient(135deg, ${premiumColors.secondary} 0%, ${premiumColors.secondaryLight} 100%)`,
          color: premiumColors.primary,
          '&:hover': {
            boxShadow: '0 12px 32px rgba(0, 212, 255, 0.3)',
          },
        },
        outlined: {
          borderColor: premiumColors.neutralMedium,
          color: premiumColors.primary,
          border: `2px solid ${premiumColors.neutralMedium}`,
          '&:hover': {
            borderColor: premiumColors.primary,
            backgroundColor: premiumColors.background.subtle,
          },
        },
      },
      defaultProps: {
        disableElevation: true,
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: '1rem',
          border: `1px solid ${premiumColors.neutralMedium}`,
          boxShadow: '0 2px 8px rgba(0, 0, 0, 0.06)',
          transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
          backgroundColor: premiumColors.background.main,
          '&:hover': {
            boxShadow: '0 12px 32px rgba(0, 0, 0, 0.12)',
            transform: 'translateY(-4px)',
          },
        },
      },
    },
    MuiContainer: {
      styleOverrides: {
        root: {
          paddingLeft: '2rem',
          paddingRight: '2rem',
          '@media (max-width:600px)': {
            paddingLeft: '1rem',
            paddingRight: '1rem',
          },
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          backgroundColor: premiumColors.background.main,
          boxShadow: '0 1px 3px rgba(0, 0, 0, 0.05)',
          borderBottom: `1px solid ${premiumColors.neutralMedium}`,
        },
      },
    },
    MuiLink: {
      styleOverrides: {
        root: {
          color: premiumColors.primary,
          textDecoration: 'none',
          fontWeight: 500,
          transition: 'color 0.3s ease',
          '&:hover': {
            color: premiumColors.secondary,
            textDecoration: 'none',
          },
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          borderRadius: '0.5rem',
          fontSize: '0.875rem',
          fontWeight: 500,
        },
        outlined: {
          borderColor: premiumColors.neutralMedium,
          color: premiumColors.text.primary,
        },
      },
    },
  },
  shape: {
    borderRadius: 12,
  },
  spacing: 8,
} as ThemeOptions);

export default theme;
