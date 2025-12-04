import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Provider } from 'react-redux';
import { ThemeProvider, CssBaseline, Box } from '@mui/material';
import { store } from './store';
import theme from './theme/theme';
import {
  Navbar,
  HeroSection,
  FeaturesSection,
  AboutSection,
  TestimonialsSection,
  CTASection,
  Footer,
} from './components';
import { UsersList, UserDetail } from './pages';

function App() {
  return (
    <Provider store={store}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <Router>
          <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
            {/* Main Routes */}
            <Routes>
              {/* Default route - redirect to home */}
              <Route path="/" element={<Navigate to="/home" replace />} />
              
              {/* Landing Page */}
              <Route
                path="/home"
                element={
                  <>
                    <Navbar />
                    <Box component="main" sx={{ flex: 1 }}>
                      <HeroSection />
                      <FeaturesSection />
                      <AboutSection />
                      <TestimonialsSection />
                      <CTASection />
                    </Box>
                    <Footer />
                  </>
                }
              />

              {/* Dashboard Pages */}
              <Route
                path="/dashboard"
                element={
                  <>
                    <Navbar />
                    <Box component="main" sx={{ flex: 1, pt: 2 }}>
                      <UsersList />
                    </Box>
                    <Footer />
                  </>
                }
              />
              <Route
                path="/dashboard/user/:id"
                element={
                  <>
                    <Navbar />
                    <Box component="main" sx={{ flex: 1, pt: 2 }}>
                      <UserDetail />
                    </Box>
                    <Footer />
                  </>
                }
              />
            </Routes>
          </Box>
        </Router>
      </ThemeProvider>
    </Provider>
  );
}

export default App;


