import { Typography, Container, createTheme, ThemeProvider } from '@mui/material';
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
});

export default function Home({ scrollToSection }) { // Receive scroll function as prop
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
          textAlign: 'center'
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
              fontSize: '6.5em',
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
              fontSize: '2em',
            }} style={{ margin: '10px 0' }}>
              Clarity, Focus, Action
            </Typography>
          </motion.div>
          <div style={{ display: 'flex', gap: '20px', marginTop: '20px' }}>
            <button 
              className="comic-button"
              onClick={() => scrollToSection('todo')} // Scroll to To-Do section
            >
              Start
            </button>
            <button 
              className="comic-button"
              onClick={() => scrollToSection('about')} // Scroll to About section
            >
              About Me
            </button>
          </div>
        </Container>
      </ThemeProvider>
    </div>
  );
}