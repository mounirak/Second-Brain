import { useState, useEffect } from 'react';
import {
  Typography,
  Container,
  createTheme,
  ThemeProvider,
  ButtonGroup,
  Button,
  Box,
  keyframes
} from '@mui/material';
import {
  AccessTime,
  Timer,
  Alarm,
  HourglassEmpty,
  HourglassFull,
  Schedule,
  WatchLater,
  AvTimer
} from '@mui/icons-material';

// Create keyframe animations
const pulse = keyframes`
  0% { transform: scale(1); }
  50% { transform: scale(1.05); }
  100% { transform: scale(1); }
`;

const fadeIn = keyframes`
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
`;

const float = keyframes`
  0% { transform: translateY(0px); }
  50% { transform: translateY(-10px); }
  100% { transform: translateY(0px); }
`;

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
    accent: {
      main: '#D4A5A5',
      contrastText: '#fff',
    },
    pause: {
      main: '#8B6F82',
      contrastText: '#fff',
    },
    background: {
      default: '#FFF7F3',
      paper: '#FAD0C4'
    }
  },
  typography: {
    fontFamily: 'fontak, sans-serif',
    h1: {
      fontWeight: 700,
      letterSpacing: '-0.05em'
    },
    h4: {
      fontWeight: 600,
      color: '#5D4E60',
      marginBottom: '20px',
      animation: `${fadeIn} 0.5s ease-out`
    }
  },
  shape: {
    borderRadius: 16
  }
});

export default function Pomodoro() {
  const [activeMode, setActiveMode] = useState(() => {
    const savedMode = localStorage.getItem('pomodoroMode');
    return savedMode || 'pomodoro';
  });

  const [isRunning, setIsRunning] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(() => {
    const savedTime = localStorage.getItem('pomodoroTime');
    return savedTime ? parseInt(savedTime) : 25 * 60;
  });

  const modeDurations = {
    pomodoro: 25 * 60,
    shortBreak: 5 * 60,
    longBreak: 15 * 60
  };

  const modeColors = {
    pomodoro: '#FFF7F3',
    shortBreak: '#eaf4f8ff',
    longBreak: '#f2ebf9ff'
  };

  useEffect(() => {
    localStorage.setItem('pomodoroMode', activeMode);
    localStorage.setItem('pomodoroTime', secondsLeft.toString());
  }, [activeMode, secondsLeft]);

  useEffect(() => {
    let interval;
    
    if (isRunning && secondsLeft > 0) {
      interval = setInterval(() => {
        setSecondsLeft(prev => prev - 1);
      }, 1000);
    } else if (secondsLeft === 0) {
      setIsRunning(false);
      changeMode();
    }
    
    return () => clearInterval(interval);
  }, [isRunning, secondsLeft]);

  useEffect(() => {
    setSecondsLeft(modeDurations[activeMode]);
    setIsRunning(false);
  }, [activeMode]);

  const changeMode = () => {
    if (activeMode === 'pomodoro') {
      setActiveMode('shortBreak');
    } else if (activeMode === 'shortBreak') {
      setActiveMode('longBreak');
    } else {
      setActiveMode('pomodoro');
    }
  };

  function formatTime(seconds) {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  }

  const getModeTitle = () => {
    switch(activeMode) {
      case 'pomodoro': return 'Focus Time';
      case 'shortBreak': return 'Short Break';
      case 'longBreak': return 'Long Break';
      default: return 'Pomodoro Timer';
    }
  };

  return (
    <ThemeProvider theme={theme}>
      <Container
        maxWidth={false}
        sx={{
          minHeight: '100vh',
          backgroundColor: modeColors[activeMode],
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          p: 2,
          transition: 'background-color 0.5s ease',
          position: 'relative',
          overflow: 'hidden'
        }}
        style={{padding:'150px'}}
      >
        {/* Time-related background icons */}
        <Box sx={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-around',
          alignContent: 'space-around',
          pointerEvents: 'none',
          opacity: 0.05,
          zIndex: 0
        }}>
          {[...Array(20)].map((_, i) => (
            <Box key={i} sx={{
              width: 80,
              height: 80,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              animation: `${float} ${5 + Math.random() * 10}s ease-in-out infinite`,
              transition: 'all 0.3s ease'
            }}>
              {(() => {
                const icons = [
                  <AccessTime sx={{ fontSize: 60 }} />,
                  <Timer sx={{ fontSize: 60 }} />,
                  <Alarm sx={{ fontSize: 60 }} />,
                  <HourglassEmpty sx={{ fontSize: 60 }} />,
                  <HourglassFull sx={{ fontSize: 60 }} />,
                  <Schedule sx={{ fontSize: 60 }} />,
                  <WatchLater sx={{ fontSize: 60 }} />,
                  <AvTimer sx={{ fontSize: 60 }} />
                ];
                return icons[i % icons.length];
              })()}
            </Box>
          ))}
        </Box>

        {/* Watermark Text */}
        <Typography variant="h1" sx={{
          position: 'absolute',
          opacity: 0.02,
          fontSize: '20rem',
          fontWeight: 'bold',
          color: 'primary.main',
          zIndex: 0,
          pointerEvents: 'none',
          userSelect: 'none',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          whiteSpace: 'nowrap'
        }}>
          POMODORO
        </Typography>

        {/* Main Content */}
        <Box sx={{ 
          textAlign: 'center', 
          width: '100%',
          position: 'relative',
          zIndex: 1
        }}>
          {/* Title above the card */}
          <Typography variant="h4" sx={{ mb: 3 }}>
            {getModeTitle()}
          </Typography>
          
          {/* Timer Card */}
          <Box
            sx={{
              width: '100%',
              maxWidth: '500px',
              height: '500px',
              padding:'50px',
              borderRadius: 3,
              boxShadow: '0 8px 32px rgba(93, 78, 96, 0.5)',
              p: 4,
              textAlign: 'center',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              alignItems: 'center',
              backgroundColor: 'rgba(255, 247, 243, 0.7)',
              backdropFilter: 'blur(10px)',
              border: '1px solid rgba(93, 78, 96, 0.1)',
              margin: '0 auto',
              animation: `${fadeIn} 0.6s ease-out`
            }}
          >
            {/* Mode Selector Buttons */}
            <ButtonGroup
              fullWidth
              variant="outlined"
              sx={{
                mb: 4,
                '& .MuiButton-root': {
                  py: 1.5,
                  fontSize: '1rem',
                  fontWeight: 600,
                  textTransform: 'none',
                  borderColor: 'primary.main',
                  color: 'primary.main',
                  transition: 'all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)',
                  '&.active': {
                    backgroundColor: 'primary.main',
                    color: 'primary.contrastText',
                    transform: 'translateY(-4px)',
                    boxShadow: '0 6px 12px rgba(93, 78, 96, 0.25)'
                  },
                  '&:hover': {
                    transform: 'translateY(-2px)',
                    boxShadow: '0 4px 8px rgba(93, 78, 96, 0.15)'
                  },
                  '&:not(:last-child)': {
                    borderRight: '1px solid rgba(93, 78, 96, 0.2)'
                  }
                }
              }}
            >
              <Button 
                className={activeMode === 'pomodoro' ? 'active' : ''}
                onClick={() => setActiveMode('pomodoro')}
                sx={{
                  '&.active': {
                    background: 'linear-gradient(145deg, #5D4E60, #6d5c70)'
                  }
                }}
              >
                Focus
              </Button>
              <Button 
                className={activeMode === 'shortBreak' ? 'active' : ''}
                onClick={() => setActiveMode('shortBreak')}
                sx={{
                  '&.active': {
                    background: 'linear-gradient(145deg, #5D4E60, #6d5c70)'
                  }
                }}
              >
                Short Break
              </Button>
              <Button 
                className={activeMode === 'longBreak' ? 'active' : ''}
                onClick={() => setActiveMode('longBreak')}
                sx={{
                  '&.active': {
                    background: 'linear-gradient(145deg, #5D4E60, #6d5c70)'
                  }
                }}
              >
                Long Break
              </Button>
            </ButtonGroup>

            {/* Timer Display */}
            <Box sx={{
              height: '200px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              perspective: '1000px'
            }}>
              <Typography
                variant="h1"
                sx={{
                  fontWeight: 700,
                  fontSize: '7rem',
                  lineHeight: 1,
                  color: 'primary.main',
                  mb: 4,
                  letterSpacing: '-0.05em',
                  transition: 'all 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)',
                  transformStyle: 'preserve-3d',
                  '&:hover': {
                    animation: `${pulse} 1.5s ease infinite`
                  }
                }}
                key={`${activeMode}-${secondsLeft}`}
              >
                {formatTime(secondsLeft)}
              </Typography>
            </Box>

            {/* Control Buttons */}
            <Box sx={{ 
              display: 'flex', 
              gap: 2,
              '& .MuiButton-root': {
                transition: 'all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)',
                '&:hover': {
                  transform: 'translateY(-3px) scale(1.03)',
                  boxShadow: '0 6px 12px rgba(93, 78, 96, 0.25)'
                },
                '&:active': {
                  transform: 'translateY(1px)'
                }
              }
            }}>
              <Button 
                variant="contained"
                color={isRunning ? 'pause' : 'accent'}
                size="large"
                sx={{
                  px: 4,
                  py: 1.5,
                  fontSize: '1.1rem',
                  fontWeight: 600,
                  minWidth: '120px',
                  boxShadow: '0 4px 8px rgba(93, 78, 96, 0.2)',
                  background: isRunning 
                    ? 'linear-gradient(145deg, #8B6F82, #9b7f92)'
                    : 'linear-gradient(145deg, #D4A5A5, #e4b5b5)',
                  '&:hover': {
                    background: isRunning 
                      ? 'linear-gradient(145deg, #7B5F72, #8b6f82)'
                      : 'linear-gradient(145deg, #C49595, #d4a5a5)',
                    boxShadow: '0 6px 12px rgba(93, 78, 96, 0.3)'
                  }
                }}
                onClick={() => setIsRunning(!isRunning)}
              >
                {isRunning ? 'Pause' : 'Start'}
              </Button>
              <Button 
                variant="outlined"
                color="primary"
                size="large"
                sx={{
                  px: 4,
                  py: 1.5,
                  fontSize: '1.1rem',
                  fontWeight: 600,
                  minWidth: '120px',
                  borderWidth: '2px',
                  '&:hover': {
                    borderWidth: '2px',
                    backgroundColor: 'rgba(93, 78, 96, 0.08)'
                  }
                }}
                onClick={changeMode}
              >
                Skip
              </Button>
            </Box>
          </Box>
        </Box>
      </Container>

      <style jsx global>{`
        .active {
          background-color: #5D4E60 !important;
          color: white !important;
        }
      `}</style>
    </ThemeProvider>
  );
}