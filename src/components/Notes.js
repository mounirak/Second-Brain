import { Typography, createTheme, ThemeProvider, Button, Box,Grid } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import NoteAltIcon from '@mui/icons-material/NoteAlt';
import { keyframes } from '@mui/system';
import { v4 as uuidv4 } from 'uuid';

//component
import Note from './component/Note';

//React hooks
import { useContext,useEffect } from 'react';
import { NoteContext } from '../contexts/NoteContext';




// Button animation

const pulse = keyframes`
  0% { transform: scale(1); }
  50% { transform: scale(1.05); }
  100% { transform: scale(1); }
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
    therty: {
      main: '#A8B8C8',
      contrastText: '#000',
    },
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
});

export default function Notes() {
  const{notes,setNotes}=useContext(NoteContext)

  const float = keyframes`
  0% { transform: translateY(0px); }
  50% { transform: translateY(-8px); }
  100% { transform: translateY(0px); }
`;

const fadeIn = keyframes`
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
`;
  useEffect(()=>{
    const storgnotes=JSON.parse(localStorage.getItem("notes"))
    setNotes(storgnotes)
  },[]);
  //function
  


  function addNewNote(){
    const newNote = { 
      id: uuidv4(), 
      title: '', 
      body: '' 
    };
    const updatedNotes=[...notes,newNote]
    setNotes(updatedNotes)
    localStorage.setItem("notes",JSON.stringify(updatedNotes))

  }
  return (
    <ThemeProvider theme={theme}>
      <Box 
        sx={{
          maxwidth: '100vh',
          minHeight: '100vh',
          p: 3,
          backgroundColor: '#FFF7F3',
          backgroundImage: 
            'linear-gradient(90deg, transparent 50px, #ffb4b8 50px, #ffb4b8 52px, transparent 52px), ' +
            'linear-gradient(#e1e1e1 0.1em, transparent 0.1em)',
          backgroundSize: '100% 30px',
          position: 'relative',
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center'
        }}
      >
        {/* Header Section */}
        <Box sx={{
          width: '100%',
          maxWidth: '800px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          mb: 4,
          pl: '60px' // Align with notebook margin
        }}>
          <Typography variant="h4" sx={{ 
            color: 'primary.main',
            display: 'flex',
            alignItems: 'center',
            gap: 1
          }}>
            <NoteAltIcon fontSize="medium" sx={{ color: 'secondary.main' }} />
            My Notes
          </Typography>
          
          {/* Enhanced Add Button */}
          <Button
            variant="contained"
            startIcon={<AddIcon sx={{ fontSize: '1.5rem' }} />}
            sx={{
              bgcolor: 'primary.main',
              color: 'primary.contrastText',
              borderRadius: '14px',
              px: 4,
              py: 1.5,
              fontSize: '1.1rem',
              fontWeight: 700,
              textTransform: 'none',
              boxShadow: '0 4px 12px rgba(93, 78, 96, 0.2)',
              transition: 'all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)',
              minWidth: '160px',
              height: '56px',
              '&:hover': {
                bgcolor: 'secondary.main',
                transform: 'translateY(-3px)',
                boxShadow: '0 8px 16px rgba(93, 78, 96, 0.3)',
                animation: `${pulse} 2s ease infinite`
              },
              '&:active': {
                transform: 'translateY(1px)',
                boxShadow: '0 2px 8px rgba(93, 78, 96, 0.2)'
              },
              '& .MuiButton-startIcon': {
                marginRight: '8px',
                marginLeft: '-4px'
              }
            }}
            onClick={addNewNote}
          >
            Add Note
          </Button>
        </Box>
        
        {/* Conditional Content */}
        {notes.length === 0 ? (
         <Box sx={{
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'center',
  alignItems: 'center',
  height: '60vh',
  width: '100%',
  p: 3,
  textAlign: 'center',
  position: 'relative'
}}>
  {/* Subtle floating animation for the icon */}
  <Box sx={{
    animation: `${fadeIn} 0.5s ease-out, ${float} 3s ease-in-out infinite`,
    mb: 4
  }}>
    <NoteAltIcon 
      sx={{ 
        color: 'therty.main',
        fontSize: '6rem',
        opacity: 0.7,
        filter: 'drop-shadow(0 4px 8px rgba(185, 117, 199, 0.2))'
      }} 
    />
  </Box>

  <Typography 
    variant="body1" 
    sx={{ 
      color: 'primary.main',
      mb: 2,
      fontSize: '1.3rem',
      fontWeight: 500,
      maxWidth: '400px',
      lineHeight: 1.5
    }}
  >
    Click the <strong>+ button</strong> above to create your first note
  </Typography>

  <Typography 
    variant="body2" 
    sx={{ 
      color: 'text.secondary',
      fontSize: '1rem',
      opacity: 0.8,
      fontStyle: 'italic'
    }}
  >
    Your notes will appear here once created
  </Typography>
</Box>
        ) : (
          <Grid 
            container 
            spacing={3} 
            sx={{ 
              pl: '60px', 
              pr: 3,
              maxWidth: '1800px',
              margin: '0 auto'
            }}
          >
            {notes.map((note) => (
              <Grid 
                item 
                key={note.id} 
                xs={12}    // 1 column on extra small screens
                sm={6}     // 2 columns on small screens
                md={4}     // 3 columns on medium screens
                lg={2.4}   // 5 columns on large screens (12/5 = 2.4)
                sx={{
                  minWidth: '200px', // Minimum width for each note
                  maxWidth: '100%',
                }}
              >
                 <Note note={note} />
              </Grid>
            ))}
          </Grid>
        )}
      </Box>
    </ThemeProvider>
  );
}