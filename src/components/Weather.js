import { useEffect, useState } from 'react';
import { 
  Typography, 
  Container, 
  createTheme, 
  ThemeProvider, 
  Card, 
  Grid, 
  Box,
  Divider,
  CircularProgress,
  useMediaQuery
} from '@mui/material';
import {
  WbSunny,
  Thermostat,
  Opacity,
  Air,
  LocationOn,
  Compress,
  Visibility,
  WbTwilight,
  NightsStay
} from '@mui/icons-material';
import axios from 'axios';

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
    background: {
      main: '#FFF7F3',
      contrastText: '#000',
    },
  },
  typography: {
    fontFamily: 'fontak, sans-serif',
    h4: {
      fontWeight: 700,
      letterSpacing: '-0.02em',
    },
    h5: {
      fontWeight: 600
    },
    h6: {
      fontWeight: 500
    },
    body1: {
      fontSize: '1.1rem',
      lineHeight: 1.6,
    }
  },
  shape: {
    borderRadius: 12
  }
});

export default function Weather() {
  const [weatherData, setWeatherData] = useState({
    temperature: '',
    feelsLike: '',
    humidity: '',
    windSpeed: '',
    description: '',
    icon: null,
    pressure: '',
    visibility: '',
    sunrise: '',
    sunset: '',
    loading: true,
    error: null
  });

  const isMobile = useMediaQuery('(max-width:600px)');
  
  useEffect(() => {
    axios.get('https://api.openweathermap.org/data/2.5/weather?lat=30.92&lon=-6.91&appid=6aa7855f6c4905ed375e453b76d978d7')
      .then(response => {
        const { main, weather, wind, sys, visibility } = response.data;
        setWeatherData({
          temperature: main.temp,
          feelsLike: main.feels_like,
          humidity: main.humidity,
          windSpeed: wind.speed,
          description: weather[0].description,
          icon: weather[0].icon,
          pressure: main.pressure,
          visibility: visibility,
          sunrise: sys.sunrise,
          sunset: sys.sunset,
          loading: false,
          error: null
        });
      })
      .catch(error => {
        console.log(error);
        setWeatherData(prev => ({
          ...prev,
          loading: false,
          error: 'Failed to fetch weather data'
        }));
      });
  }, []);

  const tempC = weatherData.temperature ? (weatherData.temperature - 273.15).toFixed(1) : '--';
  const feelsLikeC = weatherData.feelsLike ? (weatherData.feelsLike - 273.15).toFixed(1) : '--';
  const visibilityKm = weatherData.visibility ? (weatherData.visibility / 1000).toFixed(1) : '--';
  
  const formatTime = (timestamp) => {
    if (!timestamp) return '--';
    const date = new Date(timestamp * 1000);
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  if (weatherData.loading) {
    return (
      <ThemeProvider theme={theme}>
        <Box sx={{ 
          minHeight: '100vh', 
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: 'background.main'
        }}>
          <CircularProgress color="secondary" size={60} />
        </Box>
      </ThemeProvider>
    );
  }

  if (weatherData.error) {
    return (
      <ThemeProvider theme={theme}>
        <Box sx={{ 
          minHeight: '100vh', 
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: 'background.main',
          textAlign: 'center',
          p: 3
        }}>
          <Typography variant="h5" color="error">
            {weatherData.error}. Please try again later.
          </Typography>
        </Box>
      </ThemeProvider>
    );
  }

  return (
    <ThemeProvider theme={theme}>
      <Box sx={{ 
        minHeight: '100vh', 
        backgroundColor: 'background.main',
        py: isMobile ? 2 : 4,
        px: isMobile ? 1 : 3,
        position: 'relative',
        overflow: 'hidden'
      }}>
        {/* Main Content */}
        <Container maxWidth="md" sx={{ 
          px: isMobile ? 1 : 3, 
          position: 'relative', 
          zIndex: 1 
        }}>
          {/* Top Section - City Information */}
          <Card sx={{
            width: '100%',
            margin: '0 auto',
            borderRadius: '12px 12px 0 0',
            boxShadow: '0 4px 12px rgba(93, 78, 96, 0.15)',
            backgroundColor: 'primary.main',
            color: 'white',
            overflow: 'hidden',
            position: 'relative',
            zIndex: 1,
            p: isMobile ? 2 : 4,
            textAlign: 'center'
          }}>
            <Box sx={{ 
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 1
            }}>
              <Box sx={{ 
                display: 'flex',
                alignItems: 'center',
                gap: 1
              }}>
                <LocationOn sx={{ fontSize: isMobile ? '1.5rem' : '2rem' }} />
                <Typography variant="h4" sx={{ 
                  fontWeight: 700,
                  fontSize: isMobile ? '1.5rem' : '2rem'
                }}>
                  Ouarzazate, Morocco
                </Typography>
              </Box>
              
              {weatherData.icon && (
                <Box sx={{ 
                  width: isMobile ? 100 : 120, 
                  height: isMobile ? 100 : 120,
                  my: 1
                }}>
                  <img 
                    src={`https://openweathermap.org/img/wn/${weatherData.icon}@${isMobile ? '2' : '4'}x.png`}
                    alt="weather icon" 
                    style={{ 
                      width: '100%',
                      height: '100%',
                      objectFit: 'contain',
                      filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.3))'
                    }} 
                  />
                </Box>
              )}
              
              <Typography variant="h3" sx={{ 
                fontWeight: 700,
                fontSize: isMobile ? '2.5rem' : '3rem'
              }}>
                {tempC}°C
              </Typography>
              
              <Typography variant="body1" sx={{ 
                fontStyle: 'italic',
                textTransform: 'capitalize',
                fontSize: isMobile ? '1rem' : '1.2rem'
              }}>
                {weatherData.description}
              </Typography>
            </Box>
          </Card>

          {/* Bottom Section - Weather Details */}
          <Card sx={{
            width: '100%',
            margin: '0 auto',
            borderRadius: '0 0 12px 12px',
            boxShadow: '0 4px 12px rgba(93, 78, 96, 0.15)',
            backgroundColor: 'background.paper',
            color: 'text.primary',
            overflow: 'hidden',
            position: 'relative',
            zIndex: 1,
            p: isMobile ? 2 : 3
          }}>
            <Grid container spacing={2}>
              {/* Left Column */}
              <Grid item xs={12} sm={6}>
                <Box sx={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: 2,
                  p: 2,
                  borderRadius: '8px',
                  backgroundColor: 'rgba(139, 111, 130, 0.1)',
                  mb: 2
                }}>
                  <Thermostat sx={{ 
                    fontSize: '2rem', 
                    color: 'secondary.main',
                  }}/>
                  <Box>
                    <Typography variant="body1" sx={{ 
                      color: 'text.secondary',
                      mb: 0.5
                    }}>Feels Like</Typography>
                    <Typography variant="h5" sx={{ 
                      fontWeight: 700, 
                      color: 'text.primary'
                    }}>
                      {feelsLikeC}°C
                    </Typography>
                  </Box>
                </Box>
                
                <Box sx={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: 2,
                  p: 2,
                  borderRadius: '8px',
                  backgroundColor: 'rgba(139, 111, 130, 0.1)',
                  mb: 2
                }}>
                  <Opacity sx={{ 
                    fontSize: '2rem', 
                    color: 'secondary.main',
                  }}/>
                  <Box>
                    <Typography variant="body1" sx={{ 
                      color: 'text.secondary',
                      mb: 0.5
                    }}>Humidity</Typography>
                    <Typography variant="h5" sx={{ 
                      fontWeight: 700, 
                      color: 'text.primary'
                    }}>
                      {weatherData.humidity || '--'}%
                    </Typography>
                  </Box>
                </Box>
                
                <Box sx={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: 2,
                  p: 2,
                  borderRadius: '8px',
                  backgroundColor: 'rgba(139, 111, 130, 0.1)'
                }}>
                  <Compress sx={{ 
                    fontSize: '2rem', 
                    color: 'secondary.main',
                  }}/>
                  <Box>
                    <Typography variant="body1" sx={{ 
                      color: 'text.secondary',
                      mb: 0.5
                    }}>Pressure</Typography>
                    <Typography variant="h5" sx={{ 
                      fontWeight: 700, 
                      color: 'text.primary'
                    }}>
                      {weatherData.pressure || '--'} hPa
                    </Typography>
                  </Box>
                </Box>
              </Grid>
              
              {/* Right Column */}
              <Grid item xs={12} sm={6}>
                <Box sx={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: 2,
                  p: 2,
                  borderRadius: '8px',
                  backgroundColor: 'rgba(139, 111, 130, 0.1)',
                  mb: 2
                }}>
                  <Air sx={{ 
                    fontSize: '2rem', 
                    color: 'secondary.main',
                  }}/>
                  <Box>
                    <Typography variant="body1" sx={{ 
                      color: 'text.secondary',
                      mb: 0.5
                    }}>Wind Speed</Typography>
                    <Typography variant="h5" sx={{ 
                      fontWeight: 700, 
                      color: 'text.primary'
                    }}>
                      {weatherData.windSpeed || '--'} km/h
                    </Typography>
                  </Box>
                </Box>
                
                <Box sx={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: 2,
                  p: 2,
                  borderRadius: '8px',
                  backgroundColor: 'rgba(139, 111, 130, 0.1)',
                  mb: 2
                }}>
                  <Visibility sx={{ 
                    fontSize: '2rem', 
                    color: 'secondary.main',
                  }}/>
                  <Box>
                    <Typography variant="body1" sx={{ 
                      color: 'text.secondary',
                      mb: 0.5
                    }}>Visibility</Typography>
                    <Typography variant="h5" sx={{ 
                      fontWeight: 700, 
                      color: 'text.primary'
                    }}>
                      {visibilityKm} km
                    </Typography>
                  </Box>
                </Box>
                
                <Box sx={{ 
                  display: 'flex',
                  justifyContent: 'space-around',
                  gap: 2,
                  p: 2,
                  borderRadius: '8px',
                  backgroundColor: 'rgba(139, 111, 130, 0.1)'
                }}>
                  <Box sx={{ textAlign: 'center' }}>
                    <WbTwilight sx={{ 
                      fontSize: '1.8rem', 
                      color: 'secondary.main' 
                    }} />
                    <Typography variant="body2" sx={{ 
                      color: 'text.secondary',
                      mt: 0.5
                    }}>
                      Sunrise
                    </Typography>
                    <Typography variant="body1" sx={{ 
                      fontWeight: 500, 
                      color: 'text.primary'
                    }}>
                      {formatTime(weatherData.sunrise)}
                    </Typography>
                  </Box>
                  
                  <Box sx={{ textAlign: 'center' }}>
                    <NightsStay sx={{ 
                      fontSize: '1.8rem', 
                      color: 'secondary.main' 
                    }} />
                    <Typography variant="body2" sx={{ 
                      color: 'text.secondary',
                      mt: 0.5
                    }}>
                      Sunset
                    </Typography>
                    <Typography variant="body1" sx={{ 
                      fontWeight: 500, 
                      color: 'text.primary'
                    }}>
                      {formatTime(weatherData.sunset)}
                    </Typography>
                  </Box>
                </Box>
              </Grid>
            </Grid>
          </Card>
          
          {/* Footer */}
          <Typography variant="body2" sx={{ 
            textAlign: 'center', 
            mt: 2,
            color: 'text.secondary',
            fontSize: '0.8rem',
            position: 'relative',
            zIndex: 1
          }}>
            Data provided by OpenWeatherMap • Updated: {new Date().toLocaleString()}
          </Typography>
        </Container>
      </Box>
    </ThemeProvider>
  );
}