import React, { useState, useEffect } from 'react';
import { ThemeProvider } from '@mui/material/styles';
import { keyframes } from '@emotion/react';
import CssBaseline from '@mui/material/CssBaseline';
import Box from '@mui/material/Box';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import { auth } from './firebase';
import { onAuthStateChanged, signOut } from "firebase/auth";

import theme from './theme'; // Import our new dark theme

import Dashboard from './components/Dashboard';
import Login from './components/Login';
import SignUp from './components/SignUp';

const gradientAnimation = keyframes`
  0% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
`;

function App() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      // --- DEBUGGING SPY ---
      // This will tell us if the app is hearing the login event from Firebase.
      console.log("App.js: Auth state changed. Current user:", currentUser);
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, []);

  const handleLogout = async () => {
    try {
      await signOut(auth);
    } catch (error) {
      console.error("Error logging out:", error);
    }
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box sx={{
          minHeight: '100vh',
          background: `linear-gradient(-45deg, #101828, #1D2939, #344054, #101828)`,
          backgroundSize: '400% 400%',
          animation: `${gradientAnimation} 30s ease infinite`,
        }}>
        <AppBar position="static" color="transparent" elevation={0} sx={{ borderBottom: '1px solid rgba(255, 255, 255, 0.1)' }}>
          <Toolbar>
            <Typography variant="h6" component="div" sx={{ flexGrow: 1, fontWeight: 'bold' }}>
              ACT-Web
            </Typography>
            {user && <Button color="inherit" onClick={handleLogout}>Logout</Button>}
          </Toolbar>
        </AppBar>
        <main>
          <ToastContainer position="top-right" autoClose={5000} />
          {user ? (
            <Container sx={{ mt: 4, mb: 4 }}>
              <Dashboard user={user} />
            </Container>
          ) : (
             <Container sx={{ py: 6, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <Typography variant="h2" component="h1" gutterBottom sx={{ fontWeight: 'bold', color: 'primary.main' }}>
                  Welcome to ACT-Web
                </Typography>
                <Typography variant="h5" sx={{ mb: 5, color: 'text.secondary' }}>
                  Please log in or sign up to continue
                </Typography>
                <Box sx={{ display: 'flex', gap: 4 }}>
                    <Login />
                    <SignUp />
                </Box>
            </Container>
          )}
        </main>
      </Box>
    </ThemeProvider>
  );
}

export default App;