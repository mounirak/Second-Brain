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
  CircularProgress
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
  NightsStay,
  Cloud,
  AcUnit,
  WbCloudy,
  Thunderstorm,
  BeachAccess,
  Water,
  Grain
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
        py: 4,
        px: { xs: 2, sm: 3 },
        position: 'relative',
        overflow: 'hidden'
      }}>
        {/* Weather Pattern Background */}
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
          opacity: 0.03,
          zIndex: 0
        }}>
          {[...Array(30)].map((_, i) => (
            <Box key={i} sx={{
              width: 80,
              height: 80,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transform: `rotate(${Math.random() * 360}deg)`,
              transition: 'transform 0.3s ease'
            }}>
              {(() => {
                const icons = [
                  <WbSunny sx={{ fontSize: 60 }} />,
                  <Cloud sx={{ fontSize: 60 }} />,
                  <AcUnit sx={{ fontSize: 60 }} />,
                  <WbCloudy sx={{ fontSize: 60 }} />,
                  <Thunderstorm sx={{ fontSize: 60 }} />,
                  <BeachAccess sx={{ fontSize: 60 }} />,
                  <Water sx={{ fontSize: 60 }} />,
                  <Grain sx={{ fontSize: 60 }} />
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
          WEATHER
        </Typography>

        {/* Main Content */}
        <Container maxWidth="md" sx={{ px: { xs: 2, sm: 3 }, position: 'relative', zIndex: 1 }}>
          {/* Header */}
          <Box sx={{ 
            textAlign: 'center', 
            mb: 4,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center'
          }}>
            <Typography variant="h4" sx={{
              display: 'flex',
              alignItems: 'center',
              gap: 2,
              mb: 1,
              color: 'primary.main',
              '& .MuiSvgIcon-root': {
                fontSize: '2.2rem',
                color: 'secondary.main'
              }
            }}>
              Weather Forecast
              <WbSunny />
            </Typography>
            <Typography variant="body1" sx={{ 
              color: 'text.secondary',
              maxWidth: 500
            }}>
              Current weather conditions in Ouarzazate, Morocco
            </Typography>
          </Box>

          {/* Weather Card */}
          <Card sx={{
            width: '100%',
            margin: '0 auto',
            borderRadius: '12px',
            boxShadow: '0 4px 12px rgba(93, 78, 96, 0.15)',
            backgroundColor: 'background.paper',
            color: 'text.primary',
            overflow: 'hidden',
            position: 'relative',
            zIndex: 1
          }}>
            <Grid container>
              {/* Weather Status Section */}
              <Grid item xs={12} md={5} sx={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                p: 3,
                background: 'linear-gradient(145deg, rgba(93,78,96,0.9) 0%, rgba(93,78,96,1) 100%)',
                color: 'white',
                textAlign: 'center'
              }}>
                {weatherData.icon && (
                  <Box sx={{ 
                    width: 120, 
                    height: 120,
                    mb: 1
                  }}>
                    <img 
                      src={`https://openweathermap.org/img/wn/${weatherData.icon}@4x.png`}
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
                  color: 'white',
                  mb: 1,
                  fontSize: '2.5rem'
                }}>
                  {tempC}°C
                </Typography>
                
                <Typography variant="body1" sx={{ 
                  color: 'secondary.light',
                  mb: 2,
                  fontStyle: 'italic'
                }}>
                  Feels like {feelsLikeC}°C
                </Typography>
                
                <Box sx={{ 
                  display: 'flex',
                  alignItems: 'center',
                  gap: 1,
                  mb: 2
                }}>
                  <LocationOn sx={{ fontSize: '1.1rem', color: 'secondary.light' }} />
                  <Typography variant="h6" sx={{ 
                    color: 'white',
                    fontWeight: 500,
                    fontSize: '1.1rem'
                  }}>
                    Ouarzazate, Morocco
                  </Typography>
                </Box>
                
                <Typography variant="body1" sx={{ 
                  fontStyle: 'italic',
                  color: 'secondary.light',
                  textTransform: 'capitalize',
                  mb: 2
                }}>
                  {weatherData.description}
                </Typography>
                
                {/* Sunrise/Sunset */}
                <Box sx={{ 
                  display: 'flex',
                  gap: 3,
                  mt: 'auto',
                  pt: 2,
                  width: '100%',
                  justifyContent: 'center'
                }}>
                  <Box sx={{ textAlign: 'center' }}>
                    <WbTwilight sx={{ fontSize: '1.5rem', color: 'secondary.light' }} />
                    <Typography variant="body2" sx={{ color: 'secondary.light', mt: 0.5 }}>
                      Sunrise
                    </Typography>
                    <Typography variant="body1" sx={{ fontWeight: 500, color: 'white' }}>
                      {formatTime(weatherData.sunrise)}
                    </Typography>
                  </Box>
                  
                  <Box sx={{ textAlign: 'center' }}>
                    <NightsStay sx={{ fontSize: '1.5rem', color: 'secondary.light' }} />
                    <Typography variant="body2" sx={{ color: 'secondary.light', mt: 0.5 }}>
                      Sunset
                    </Typography>
                    <Typography variant="body1" sx={{ fontWeight: 500, color: 'white' }}>
                      {formatTime(weatherData.sunset)}
                    </Typography>
                  </Box>
                </Box>
              </Grid>

              {/* Weather Data Section */}
              <Grid item xs={12} md={7} sx={{
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                p: 6
              }}>
                {/* Temperature */}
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
                  <Box sx={{ flex: 1 }}>
                    <Typography variant="body1" sx={{ 
                      color: 'text.secondary',
                      mb: 0.5
                    }}>Temperature</Typography>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <Typography variant="h5" sx={{ 
                        fontWeight: 700, 
                        color: 'text.primary',
                        fontSize: '1.4rem'
                      }}>
                        {tempC}°C
                      </Typography>
                      <Typography variant="body2" sx={{ 
                        color: 'text.secondary',
                        display: 'flex',
                        alignItems: 'center',
                        gap: 1
                      }}>
                        Feels like {feelsLikeC}°C
                      </Typography>
                    </Box>
                  </Box>
                </Box>
                
                <Divider sx={{ my: 1 }} />
                
                {/* Humidity */}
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
                  <Box sx={{ flex: 1 }}>
                    <Typography variant="body1" sx={{ 
                      color: 'text.secondary',
                      mb: 0.5
                    }}>Humidity</Typography>
                    <Typography variant="h5" sx={{ 
                      fontWeight: 700, 
                      color: 'text.primary',
                      fontSize: '1.4rem'
                    }}>
                      {weatherData.humidity || '--'}%
                    </Typography>
                  </Box>
                </Box>
                
                <Divider sx={{ my: 1 }} />
                
                {/* Wind Speed */}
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
                  <Box sx={{ flex: 1 }}>
                    <Typography variant="body1" sx={{ 
                      color: 'text.secondary',
                      mb: 0.5
                    }}>Wind Speed</Typography>
                    <Typography variant="h5" sx={{ 
                      fontWeight: 700, 
                      color: 'text.primary',
                      fontSize: '1.4rem'
                    }}>
                      {weatherData.windSpeed || '--'} km/h
                    </Typography>
                  </Box>
                </Box>
                
                <Divider sx={{ my: 1 }} />
                
                {/* Additional Info Row */}
                <Grid container spacing={1.5}>
                  {/* Pressure */}
                  <Grid item xs={12} sm={6}>
                    <Box sx={{ 
                      display: 'flex', 
                      alignItems: 'center', 
                      gap: 1.5,
                      p: 1.5,
                      borderRadius: '8px',
                      backgroundColor: 'rgba(93, 78, 96, 0.1)',
                      height: '100%'
                    }}>
                      <Compress sx={{ 
                        fontSize: '1.8rem', 
                        color: 'primary.main',
                      }}/>
                      <Box>
                        <Typography variant="body1" sx={{ 
                          color: 'text.secondary',
                          mb: 0.5
                        }}>Pressure</Typography>
                        <Typography variant="h6" sx={{ 
                          fontWeight: 700, 
                          color: 'text.primary',
                          fontSize: '1.2rem'
                        }}>
                          {weatherData.pressure || '--'} hPa
                        </Typography>
                      </Box>
                    </Box>
                  </Grid>
                  
                  {/* Visibility */}
                  <Grid item xs={12} sm={6}>
                    <Box sx={{ 
                      display: 'flex', 
                      alignItems: 'center', 
                      gap: 1.5,
                      p: 1.5,
                      borderRadius: '8px',
                      backgroundColor: 'rgba(93, 78, 96, 0.1)',
                      height: '100%'
                    }}>
                      <Visibility sx={{ 
                        fontSize: '1.8rem', 
                        color: 'primary.main',
                      }}/>
                      <Box>
                        <Typography variant="body1" sx={{ 
                          color: 'text.secondary',
                          mb: 0.5
                        }}>Visibility</Typography>
                        <Typography variant="h6" sx={{ 
                          fontWeight: 700, 
                          color: 'text.primary',
                          fontSize: '1.2rem'
                        }}>
                          {visibilityKm} km
                        </Typography>
                      </Box>
                    </Box>
                  </Grid>
                </Grid>
              </Grid>
            </Grid>
          </Card>
          
          {/* Footer */}
          <Typography variant="body2" sx={{ 
            textAlign: 'center', 
            mt: 3,
            color: 'text.secondary',
            fontSize: '0.9rem',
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