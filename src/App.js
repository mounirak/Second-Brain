import './App.css';
import { useState, useRef, useEffect } from 'react';
import { 
  AppBar, 
  Toolbar, 
  IconButton, 
  Stack, 
  Button, 
  useMediaQuery,
  Box,
  Menu,
  createTheme,
  ThemeProvider,
  MenuItem,
  Typography
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import { NoteContext } from './contexts/NoteContext';
import { TasksContext } from './contexts/TasksContext';
import { TostContext } from './contexts/TostContext';
import Home from './components/Home';
import ToDoList from './components/ToDoList';
import Weather from './components/Weather';
import Pomodoro from './components/Pomodor';
import Notes from './components/Notes';
import Tost from './components/Tost';
import AboutMeFooter from './components/About';

// Import the image directly
import logoBrain from './images/logoBrain.png';

const theme = createTheme({
  palette: {
    primary: {
      main: '#5D4E60',
      contrastText: '#FFF7F3',
    },
    secondary: {
      main: '#8B6F82',
      contrastText: '#fff',
    },
    accent: {
      main: '#F4D35E',
      contrastText: '#5D4E60',
    },
    background: {
      default: '#FFF7F3',
      paper: '#FFFFFF'
    }
  },
  typography: {
    fontFamily: 'fontak, sans-serif',
  },
  shape: {
    borderRadius: 12
  }
});

function App() {
  const [notes, setNotes] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [openTost, setOpenTost] = useState(false);
  const [message, setMessage] = useState('');
  const [activeSection, setActiveSection] = useState('home');

  const homeRef = useRef(null);
  const todoRef = useRef(null);
  const notesRef = useRef(null);
  const pomoRef = useRef(null);
  const weatherRef = useRef(null);
  const aboutRef = useRef(null);

  const [anchorEl, setAnchorEl] = useState(null);
  const isMobile = useMediaQuery('(max-width:900px)');
  const open = Boolean(anchorEl);

  const handleMenuOpen = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  // Track active section on scroll
  useEffect(() => {
    const handleScroll = () => {
      const sections = [
        { ref: homeRef, id: 'home' },
        { ref: todoRef, id: 'todo' },
        { ref: notesRef, id: 'notes' },
        { ref: pomoRef, id: 'pomo' },
        { ref: weatherRef, id: 'weather' },
        { ref: aboutRef, id: 'about' }
      ];

      const currentSection = sections.find(section => {
        const element = section.ref.current;
        if (!element) return false;
        const rect = element.getBoundingClientRect();
        return rect.top <= 100 && rect.bottom >= 100;
      });

      if (currentSection) {
        setActiveSection(currentSection.id);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleClickTost = (msg) => {
    setMessage(msg);
    setOpenTost(true);
    setTimeout(() => {
      setOpenTost(false);
    }, 2000);
  };

  const scrollToRef = (ref, section) => {
    setActiveSection(section);
    ref.current?.scrollIntoView({ 
      behavior: 'smooth',
      block: 'start'
    });
  };

  const SectionDivider = ({ color = 'primary.main' }) => (
    <Box sx={{
      height: '1px',
      width: '80%',
      mx: 'auto',
      my: 6,
      background: `linear-gradient(90deg, transparent, ${theme.palette.primary.main}, transparent)`,
      opacity: 0.3
    }} />
  );

  return (
    <ThemeProvider theme={theme}>
      <TostContext.Provider value={{ handleClickTost }}>
        <TasksContext.Provider value={{ tasks, setTasks }}>
          <NoteContext.Provider value={{ notes, setNotes }}>
            <Tost open={openTost} message={message} onClose={() => setOpenTost(false)} />

            <AppBar position="sticky" sx={{
              bgcolor: 'rgba(93, 78, 96, 0.9)',
              backdropFilter: 'blur(10px)',
              boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
              borderBottom: '1px solid rgba(255,247,243,0.1)'
            }}>
              <Toolbar sx={{ 
                justifyContent: 'space-between',
                px: isMobile ? 2 : 4
              }}>
                <IconButton 
                  onClick={() => scrollToRef(homeRef, 'home')}
                  sx={{ p: 0, '&:hover img': { transform: 'scale(1.1)' } }}
                >
                  {/* FIXED: Use imported image */}
                  <img 
                    src={logoBrain}
                    style={{
                      height: '2rem',
                      width: 'auto',
                      transition: 'transform 0.3s ease'
                    }}
                    alt="App Logo"
                  />
                </IconButton>
                
                {isMobile ? (
                  <>
                    <IconButton
                      size="large"
                      edge="end"
                      color="inherit"
                      onClick={handleMenuOpen}
                      sx={{ ml: 'auto' }}
                    >
                      <MenuIcon />
                    </IconButton>
                    <Menu
                      anchorEl={anchorEl}
                      open={open}
                      onClose={handleMenuClose}
                      PaperProps={{
                        sx: {
                          bgcolor: 'rgba(93, 78, 96, 0.95)',
                          backdropFilter: 'blur(20px)',
                          minWidth: '200px',
                          border: '1px solid rgba(255,247,243,0.1)'
                        }
                      }}
                    >
                      {[
                        { id: 'home', label: 'Home' },
                        { id: 'todo', label: 'To-Do' },
                        { id: 'notes', label: 'Notes' },
                        { id: 'pomo', label: 'Pomodoro' },
                        { id: 'weather', label: 'Weather' },
                        { id: 'about', label: 'About' }
                      ].map((section) => (
                        <MenuItem
                          key={section.id}
                          onClick={() => {
                            scrollToRef(
                              {
                                home: homeRef,
                                todo: todoRef,
                                notes: notesRef,
                                pomo: pomoRef,
                                weather: weatherRef,
                                about: aboutRef
                              }[section.id],
                              section.id
                            );
                            handleMenuClose();
                          }}
                          sx={{
                            color: activeSection === section.id ? 'accent.main' : 'primary.contrastText',
                            '&:hover': {
                              backgroundColor: 'rgba(244, 211, 94, 0.1)'
                            }
                          }}
                        >
                          <Typography variant="body1">{section.label}</Typography>
                          {activeSection === section.id && (
                            <Box sx={{
                              width: '6px',
                              height: '6px',
                              borderRadius: '50%',
                              bgcolor: 'accent.main',
                              ml: 1
                            }} />
                          )}
                        </MenuItem>
                      ))}
                    </Menu>
                  </>
                ) : (
                  <Stack direction="row" spacing={1} sx={{ ml: 'auto' }}>
                    {[
                      { id: 'home', label: 'Home' },
                      { id: 'todo', label: 'To-Do' },
                      { id: 'notes', label: 'Notes' },
                      { id: 'pomo', label: 'Pomodoro' },
                      { id: 'weather', label: 'Weather' },
                      { id: 'about', label: 'About' }
                    ].map((section) => (
                      <Button
                        key={section.id}
                        onClick={() => scrollToRef(
                          {
                            home: homeRef,
                            todo: todoRef,
                            notes: notesRef,
                            pomo: pomoRef,
                            weather: weatherRef,
                            about: aboutRef
                          }[section.id],
                          section.id
                        )}
                        sx={{
                          color: activeSection === section.id ? 'accent.main' : 'primary.contrastText',
                          textTransform: 'none',
                          fontWeight: 500,
                          minWidth: 0,
                          px: 2,
                          position: 'relative',
                          fontSize: '0.9rem',
                          '&::after': {
                            content: '""',
                            position: 'absolute',
                            bottom: 0,
                            left: '50%',
                            transform: 'translateX(-50%)',
                            width: activeSection === section.id ? '80%' : '0%',
                            height: '2px',
                            bgcolor: 'accent.main',
                            transition: 'width 0.3s ease'
                          },
                          '&:hover': {
                            color: 'accent.main',
                            backgroundColor: 'rgba(244, 211, 94, 0.1)',
                            '&::after': {
                              width: '80%'
                            }
                          }
                        }}
                      >
                        {section.label}
                      </Button>
                    ))}
                  </Stack>
                )}
              </Toolbar>
            </AppBar>

            <Box component="main" sx={{ bgcolor: 'background.default' }}>
              <Box ref={homeRef} sx={{ scrollMarginTop: '80px' }}>
                <Home scrollToSection={(section) => {
                  const refMap = {
                    todo: todoRef,
                    about: aboutRef
                  };
                  refMap[section]?.current?.scrollIntoView({ behavior: 'smooth' });
                }} />
              </Box>
              <SectionDivider color="accent.main" />
              
              <Box ref={todoRef} sx={{ scrollMarginTop: '80px' }}><ToDoList /></Box>
              <SectionDivider color="secondary.main" />
              
              <Box ref={notesRef} sx={{ scrollMarginTop: '80px' }}><Notes /></Box>
              <SectionDivider color="primary.main" />
              
              <Box ref={pomoRef} sx={{ scrollMarginTop: '80px' }}><Pomodoro /></Box>
              <SectionDivider color="accent.main" />
              
              <Box ref={weatherRef} sx={{ scrollMarginTop: '80px' }}><Weather /></Box>
              <SectionDivider color="secondary.main" />
              
              <Box ref={aboutRef} sx={{ scrollMarginTop: '80px' }}><AboutMeFooter /></Box>
            </Box>
          </NoteContext.Provider>
        </TasksContext.Provider>
      </TostContext.Provider>
    </ThemeProvider>
  );
}

export default App;