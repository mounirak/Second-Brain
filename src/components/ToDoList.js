import { Typography, createTheme, ThemeProvider, Button, ButtonGroup ,Box,Card ,CardContent,TextField  ,IconButton  } from '@mui/material';
import { v4 as uuidv4 } from 'uuid';
import AddIcon from '@mui/icons-material/Add';
import TaskAltIcon from '@mui/icons-material/TaskAlt';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import FormatListBulletedIcon from '@mui/icons-material/FormatListBulleted';

//React hooks
import { useState ,useContext,useEffect,useMemo } from 'react';
import Task from './component/Task';
import { TasksContext } from '../contexts/TasksContext';

//theme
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
    h4: {
      fontWeight: 700,
      letterSpacing: '-0.02em',
    },
    body1: {
      fontSize: '1.1rem',
      lineHeight: 1.6,
    }
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: 'none',
          borderRadius: '8px',
          fontWeight: 600,
          transition: 'all 0.2s ease',
        },
      },
    },
  },
});

export default function ToDoList() {
  // State
  const [inputValue, setInputValue] = useState(''); 
  const{tasks, setTasks}=useContext(TasksContext);
  const [show,setShow]=useState('all');

  useEffect(()=>{
    const storgtods=JSON.parse(localStorage.getItem("tods"))
    setTasks(storgtods)
  },[]);

  //function
  function addTask() {

    if (!inputValue.trim()) return; // Don't add empty tasks
    
    const newTask = {
      id: uuidv4(), 
      title: inputValue, 
      description: '',
      completed: false
    };
    const updateTask=[...tasks, newTask]
    setTasks(updateTask);
    localStorage.setItem("tods",JSON.stringify(updateTask))
    setInputValue(''); 
  }
 
  
const filteredTasks = useMemo(() => {
  console.log('Calculating filtered tasks...');
  return tasks.filter(task => {
    if (show === 'all') return true;
    if (show === 'Completed') return task.completed;
    if (show === 'Active') return !task.completed;
    return true;
  });
}, [tasks, show]);

  return (
    <>
      <ThemeProvider theme={theme}>
        <Box 
          sx={{
            width: '99vw',
            minHeight: '100vh',
            p: 3,
            backgroundColor: 'background.paper',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            boxSizing: 'border-box',
            position: 'relative',
            overflow: 'hidden'
          }}
        >
          {/* Background pattern with low opacity icons */}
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
                justifyContent: 'center'
              }}>
                {i % 2 === 0 ? (
                  <FormatListBulletedIcon sx={{ fontSize: 60 }} />
                ) : (
                  <CheckCircleOutlineIcon sx={{ fontSize: 60 }} />
                )}
              </Box>
            ))}
          </Box>

          {/* Watermark text background */}
          <Typography variant="h1" sx={{
            position: 'absolute',
            opacity: 0.03,
            fontSize: '20rem',
            fontWeight: 'bold',
            color: 'primary.main',
            zIndex: 0,
            pointerEvents: 'none',
            userSelect: 'none'
          }}>
            TODOS
          </Typography>

          {/* Main content */}
          <Box sx={{ position: 'relative', zIndex: 1 }}>
            <Typography variant="h2" sx={{ 
              mb: 4, 
              color: 'primary.main',
              textAlign: 'center',
              position: 'relative'
            }}>
              ToDoList
            </Typography>
            
            <Card 
              sx={{ 
                width: { xs: '90%', md: 600 },
                minHeight: 300,
                maxHeight: '90vh',
                margin: 2,
                borderRadius: '16px',
                boxShadow: '0 4px 20px rgba(0,0,0,0.12)',
                backgroundColor: 'primary.main',
                color: 'therty.contrastText',
                display: 'flex',
                flexDirection: 'column',
                overflow: 'hidden',
                position: 'relative',
                zIndex: 1
              }}
            >
              <CardContent sx={{ p: 3 }}>
                {/* header party */}
                <ButtonGroup 
                  variant="contained"
                  fullWidth
                  sx={{
                    mb: 1,
                    backgroundColor: 'background.paper',
                    borderRadius: '12px',
                    padding: '2px',
                    gap: '4px',
                  }}
                >
                  <Button 
                    onClick={() => setShow('all')}
                    sx={{
                      flex: 1,
                      py: 1,
                      color: show === 'all' ? 'secondary.contrastText' : 'primary.main',
                      backgroundColor: show === 'all' ? 'secondary.main' : 'transparent',
                      '&:hover': {
                        backgroundColor: show === 'all' ? 'secondary.dark' : 'rgba(255,255,255,0.1)'
                      }
                    }}
                  >
                    All
                  </Button>
                  <Button 
                    onClick={() => setShow('Completed')}
                    sx={{
                      flex: 1,
                      py: 1,
                      color: show === 'Completed' ? 'secondary.contrastText' : 'primary.main',
                      backgroundColor: show === 'Completed' ? 'secondary.main' : 'transparent',
                      '&:hover': {
                        backgroundColor: show === 'Completed' ? 'secondary.dark' : 'rgba(255,255,255,0.1)'
                      }
                    }}
                  >
                    Completed
                  </Button>
                  <Button 
                    onClick={() => setShow('Active')}
                    sx={{
                      flex: 1,
                      py: 1,
                      color: show === 'Active' ? 'secondary.contrastText' : 'primary.main',
                      backgroundColor: show === 'Active' ? 'secondary.main' : 'transparent',
                      '&:hover': {
                        backgroundColor: show === 'Active' ? 'secondary.dark' : 'rgba(255,255,255,0.1)'
                      }
                    }}
                  >
                    Active
                  </Button>
                </ButtonGroup>
              </CardContent>
              
              {/* task party */}
              {tasks.length === 0 ? (
                <Box sx={{
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'center',
                  alignItems: 'center',
                  height: '30vh',
                  p: 3,
                  textAlign: 'center'
                }}>
                  <TaskAltIcon 
                    fontSize="large" 
                    sx={{ 
                      color: 'background.paper', 
                      mb: 3,
                      fontSize: '4rem',
                      opacity: 0.9
                    }} 
                  />
                  <Typography variant="body1" sx={{ 
                    color: 'background.paper',
                    mb: 2,
                    px: 2,
                    fontSize: '1.1rem',
                    fontWeight: 500,
                    maxWidth: '80%'
                  }}>
                    Start by adding your first task
                  </Typography>
                  <Typography variant="body2" sx={{ 
                    color: 'background.paper',
                    opacity: 0.8,
                    fontSize: '0.9rem'
                  }}>
                    Click the + button below to begin
                  </Typography>
                </Box>
              ) : (
                <Box sx={{ 
                  p: 2, 
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 2,
                  overflowY: 'auto',
                  minHeight: 100
                }}>
                  {filteredTasks.length === 0 ? (
                    <Box sx={{
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'center',
                      alignItems: 'center',
                      height: '30vh',
                      p: 3,
                      textAlign: 'center'
                    }}>
                      <TaskAltIcon 
                        fontSize="large" 
                        sx={{ 
                          color: 'background.paper', 
                          mb: 3,
                          fontSize: '3rem',
                          opacity: 0.9
                        }} 
                      />
                      <Typography variant="body1" sx={{ 
                        color: 'background.paper',
                        mb: 2,
                        px: 2,
                        fontSize: '1.1rem',
                        fontWeight: 500,
                        maxWidth: '80%'
                      }}>
                        {show === 'all' 
                          ? 'No tasks yet. Add your first task!' 
                          : show === 'Completed' 
                            ? 'No completed tasks' 
                            : 'No active tasks'}
                      </Typography>
                    </Box>
                  ) : (
                    <Box sx={{ 
                      p: 2, 
                      display: 'flex',
                      flexDirection: 'column',
                      gap: 2,
                      overflowY: 'auto',
                      minHeight: 100
                    }}>
                      {filteredTasks.map(task => (
                        <Task 
                          key={task.id}
                          id={task.id}
                          title={task.title}
                          description={task.description}
                          completed={task.completed}  
                        />
                      ))}
                    </Box>
                  )}
                </Box>
              )}
              
              {/* input party */}
              <Box sx={{ 
                p: 2,
                display: 'flex',
                gap: 1,
                alignItems: 'center',
                borderTop: '1px solid rgba(255,255,255,0.1)'
              }}>
                <TextField 
                  fullWidth
                  size="small"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && addTask()}
                  placeholder="Add new task..."
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      backgroundColor: 'background.paper',
                      borderRadius: '8px',
                      '& input': {
                        py: '10px',
                      }
                    }
                  }}
                />
                <IconButton
                  aria-label="add task"
                  sx={{
                    backgroundColor: 'therty.main',
                    color: 'therty.contrastText',
                    borderRadius: '8px',
                    width: 48,
                    height: 48,
                    transition: 'all 0.2s ease',
                    '&:hover': {
                      backgroundColor: 'primary.main',
                      transform: 'scale(1.05)',
                      boxShadow: '0 2px 8px rgba(93, 78, 96, 0.3)'
                    },
                    '&:active': {
                      transform: 'scale(0.98)'
                    },
                    '&.Mui-disabled': {
                      backgroundColor: 'rgba(0, 0, 0, 0.12)',
                      color: 'rgba(0, 0, 0, 0.26)'
                    }
                  }}
                  onClick={addTask}
                  disabled={!inputValue.trim()}
                >
                  <AddIcon sx={{ fontSize: '1.5rem' }} />
                </IconButton>
              </Box>
            </Card>
          </Box>
        </Box>
      </ThemeProvider>
    </>
  );
}