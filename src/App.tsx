import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Provider } from 'react-redux';
import { ThemeProvider, createTheme, CssBaseline, AppBar, Toolbar, Typography, Box } from '@mui/material';
import { store } from './store';
import { UsersList, UserDetail } from './pages';

const theme = createTheme({
  palette: {
    primary: {
      main: '#1976d2',
    },
    secondary: {
      main: '#dc004e',
    },
  },
});

function App() {
  return (
    <Provider store={store}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <Router>
          <AppBar position="static" sx={{ mb: 0 }}>
            <Toolbar>
              <Typography variant="h6" component="div" sx={{ flexGrow: 1, cursor: 'pointer' }}>
                <a href="/" style={{ color: 'white', textDecoration: 'none' }}>
                  Dashboard
                </a>
              </Typography>
            </Toolbar>
          </AppBar>
          <Box sx={{ pt: 0 }}>
            <Routes>
              <Route path="/" element={<UsersList />} />
              <Route path="/user/:id" element={<UserDetail />} />
            </Routes>
          </Box>
        </Router>
      </ThemeProvider>
    </Provider>
  );
}

export default App;

