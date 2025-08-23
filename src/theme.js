import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    mode: 'dark', 
    primary: {
      main: '#7F56D9', // accent color
    },
    background: {
      default: '#101828', 
      paper: 'rgba(29, 41, 57, 0.5)', // THE GLASS EFFECT
    },
    text: {
      primary: '#FFFFFF',
      secondary: '#98A2B3', // lighter grey for secondary text
    },
    success: {
      main: '#12B76A', // green for 'BUY' signals
    },
    error: {
      main: '#F04438', // red for 'SELL' signals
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
    
  },
});

export default theme;