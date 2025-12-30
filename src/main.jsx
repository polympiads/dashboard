import { createRoot } from 'react-dom/client'
//import './index.css'
import App from './App.jsx'

import { createTheme, ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';

const theme = createTheme({
  colorSchemes: {
    light : true,
    dark  : false
  }
});

createRoot(document.getElementById('root')).render(
  <ThemeProvider theme={theme}>
    {/* CssBaseline resets CSS to standard Material defaults */}
    <CssBaseline />
    <App />
  </ThemeProvider>
);