import { Typography, Container, createTheme, ThemeProvider, useMediaQuery ,Box} from '@mui/material';
import { motion } from 'framer-motion';

// Create custom theme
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
      main: '#8b838fff',
      contrastText: '#000',
    },
  },
  typography: {
    fontFamily: 'fontak, sans-serif',
  },
  breakpoints: {
    values: {
      xs: 0,
      sm: 600,
      md: 900,
      lg: 1200,
      xl: 1536,
    },
  },
});

export default function Home({ scrollToSection }) {
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const isTablet = useMediaQuery(theme.breakpoints.between('sm', 'md'));

  const subtitleVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        delay: 0.5,
        duration: 0.7,
        ease: "easeOut"
      }
    }
  };

  return (
    <div className="container">
      <ThemeProvider theme={theme}>
        <Container maxWidth="md" sx={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          minHeight: '100vh',
          textAlign: 'center',
          px: isMobile ? 2 : 4,
          py: isMobile ? 4 : 0
        }}>
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 2.4,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <Typography variant="h1" component="h1" gutterBottom sx={{
              fontWeight: 'bold',
              color: 'primary.main',
              mb: 2,
              fontSize: isMobile ? '3.5em' : isTablet ? '5em' : '6.5em',
              lineHeight: isMobile ? 1.2 : 1.3,
            }}>
              Second Brain
            </Typography>
          </motion.div>
          <motion.div
            initial="hidden"
            animate="visible"
            variants={subtitleVariants}
          >
            <Typography variant="h5" component="h5" sx={{
              color: 'therty.main',
              fontSize: isMobile ? '1.3em' : '2em',
              mb: isMobile ? 3 : 4,
            }}>
              Clarity, Focus, Action
            </Typography>
          </motion.div>
          <Box sx={{ 
            display: 'flex', 
            gap: isMobile ? '15px' : '20px', 
            mt: isMobile ? 2 : '20px',
            flexDirection: isMobile ? 'column' : 'row',
            width: isMobile ? '100%' : 'auto'
          }}>
            <motion.button 
              className="comic-button"
              onClick={() => scrollToSection('todo')}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              style={{
                width: isMobile ? '100%' : 'auto',
                padding: isMobile ? '12px 24px' : '14px 32px'
              }}
            >
              Start
            </motion.button>
            <motion.button 
              className="comic-button"
              onClick={() => scrollToSection('about')}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              style={{
                width: isMobile ? '100%' : 'auto',
                padding: isMobile ? '12px 24px' : '14px 32px'
              }}
            >
              About Me
            </motion.button>
          </Box>
        </Container>
      </ThemeProvider>

      <style jsx global>{`
        .comic-button {
          position: relative;
          display: inline-block;
          padding: 14px 32px;
          color: #5D4E60;
          font-size: 1.1em;
          font-weight: bold;
          text-decoration: none;
          text-transform: uppercase;
          background: #fff;
          border: 2px solid #5D4E60;
          border-radius: 0;
          box-shadow: 4px 4px 0 0 #5D4E60;
          transition: all 0.2s ease;
          cursor: pointer;
          font-family: 'fontak', sans-serif;
        }

        .comic-button:hover {
          box-shadow: 2px 2px 0 0 #5D4E60;
          transform: translate(2px, 2px);
          background: #f8f8f8;
        }

        .comic-button:active {
          box-shadow: 0 0 0 0 #5D4E60;
          transform: translate(4px, 4px);
        }

        @media (max-width: 600px) {
          .comic-button {
            font-size: 1em;
          }
        }
      `}</style>
    </div>
  );
}