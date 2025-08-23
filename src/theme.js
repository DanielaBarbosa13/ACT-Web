// src/theme.js

import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    mode: 'dark', // The most important switch!
    primary: {
      main: '#7F56D9', // A vibrant, modern purple for accents
    },
    background: {
      default: '#101828', // A very deep, near-black blue
      paper: 'rgba(29, 41, 57, 0.5)', // THE GLASS EFFECT: A semi-transparent dark blue
    },
    text: {
      primary: '#FFFFFF',
      secondary: '#98A2B3', // A lighter grey for secondary text
    },
    success: {
      main: '#12B76A', // A bright green for 'BUY' signals
    },
    error: {
      main: '#F04438', // A clean red for 'SELL' signals
    },
  },
  typography: {
    fontFamily: "'Inter', 'Roboto', 'Helvetica', 'Arial', sans-serif",
    h2: { fontWeight: 700 },
    h4: { fontWeight: 700 },
    h6: { fontWeight: 600 },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          textTransform: 'none',
        },
      },
    },
    // We'll define our custom GlassCard styles later
  },
});

export default theme;