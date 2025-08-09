import * as React from 'react';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import Snackbar from '@mui/material/Snackbar';
import IconButton from '@mui/material/IconButton';
import CloseIcon from '@mui/icons-material/Close';
import Box from '@mui/material/Box';
import { keyframes } from '@emotion/react';

// Animation keyframes
const slideIn = keyframes`
  from {
    transform: translateX(-100%);
    opacity: 0;
  }
  to {
    transform: translateX(0);
    opacity: 1;
  }
`;

const fadeOut = keyframes`
  from {
    transform: translateX(0);
    opacity: 1;
  }
  to {
    transform: translateX(-100%);
    opacity: 0;
  }
`;

// Theme
const theme = createTheme({
  palette: {
    primary: {
      main: '#5D4E60',
      contrastText: '#fff',
    },
    secondary: {
      main: '#8B6F82',
      contrastText: '#fff',
    },
    therty: {
      main: '#B975C7',
      contrastText: '#000',
    },
    background: {
      paper: '#FFF7F3',
    }
  },
  typography: {
    fontFamily: 'fontak, sans-serif',
    body1: {
      fontSize: '0.875rem',
      lineHeight: 1.5,
    }
  },
});

export default function CustomSnackbar({ open, message, onClose }) {
  return (
    <ThemeProvider theme={theme}>
      <Snackbar
        open={open}
        autoHideDuration={6000}
        onClose={onClose}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'left' }}
        sx={{
          '& .MuiSnackbarContent-root': {
            backgroundColor: 'primary.main',
            color: 'primary.contrastText',
            borderRadius: '12px',
            boxShadow: '0 4px 16px rgba(93, 78, 96, 0.4)',
            fontFamily: 'fontak, sans-serif',
            minWidth: '300px',
            padding: '12px 16px',
            alignItems: 'flex-start',
            margin: '16px',
            animation: `${open ? slideIn : fadeOut} ${open ? '0.5s' : '0.3s'} forwards`,
            transform: 'translateX(-100%)', // Initial state for animation
          }
        }}
        message={message}
        action={
          <Box sx={{ 
            display: 'flex', 
            alignItems: 'center',
            gap: 1,
            ml: 1
          }}>
            <IconButton
              size="small"
              aria-label="close"
              color="inherit"
              onClick={onClose}
              sx={{
                color: 'primary.contrastText',
                '&:hover': {
                  backgroundColor: 'rgba(255,255,255,0.15)',
                  transform: 'scale(1.1)'
                },
                transition: 'all 0.2s ease',
              }}
            >
              <CloseIcon fontSize="small" />
            </IconButton>
          </Box>
        }
      />
    </ThemeProvider>
  );
}