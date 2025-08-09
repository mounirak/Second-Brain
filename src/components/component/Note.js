//react hooks
import { useState,useContext,useEffect} from 'react';
import { NoteContext } from '../../contexts/NoteContext';
import { v4 as uuidv4 } from 'uuid';
import { TostContext } from '../../contexts/TostContext';

//Material UI
import { Card, TextField, IconButton, Box,Button } from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import ColorLensIcon from '@mui/icons-material/ColorLens';

//material ui dialog
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';

export default function Note({ note }) {
  
    const [noteContent, setNoteContent] = useState({
        title: note.title || '',
        body: note.body || '',
        id: note.id || uuidv4()
    });

    const [open, setOpen] = useState(false);

    const{notes,setNotes}=useContext(NoteContext)
    const {handleClickTost}=useContext(TostContext);
    
    // Update localStorage whenever noteContent changes
    useEffect(() => {
        const updatedNotes = notes.map(n => 
            n.id === noteContent.id ? noteContent : n
        );
        setNotes(updatedNotes);
        localStorage.setItem("notes", JSON.stringify(updatedNotes));
    }, [noteContent]);

    // Function
    const handleClose = () => {
        setOpen(false);
    };

    const handleOpen = () => {
        setOpen(true);
    };
    
    const handleDelete = () => {
        const updatedNotes = notes.filter((n) => n.id !== note.id); 
        setNotes(updatedNotes);
        localStorage.setItem("notes", JSON.stringify(updatedNotes));
        handleClose();
        handleClickTost('Confirm Delete')
    };

    return (
      <>

      {/* stat dialoh */}

      <Dialog
        open={open}
        aria-labelledby="delete-dialog-title"
        onClose={handleClose}
      >
        <DialogTitle id="delete-dialog-title" sx={{ color: '#5D4E60', fontFamily: 'fontak, sans-serif' }}>
          Delete Note?
        </DialogTitle>
        <DialogContent>
          <DialogContentText sx={{ color: '#5D4E60', fontFamily: 'fontak, sans-serif' }}>
            Are you sure you want to delete this note? This action cannot be undone.
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button 
            onClick={handleClose} // Fixed: onClick instead of onclick
            sx={{ 
              color: '#8B6F82',
              fontFamily: 'fontak, sans-serif'
            }}
          >
            Cancel
          </Button>
          <Button 
            onClick={handleDelete} // Fixed: onClick instead of onclick
            autoFocus
            sx={{ 
              color: '#d80c64ff',
              fontFamily: 'fontak, sans-serif',
              '&:hover': {
                color: '#3a2f37ff'
              }
            }}
          >
            Delete
          </Button>
        </DialogActions>
      </Dialog>


      <Card sx={{
  width: '100%',
  maxWidth: 270,
  minHeight: 150,
  maxHeight: 300,
  p: 3,
  backgroundColor: '#FFF7F3',
  borderRadius: '12px',
  boxShadow: '0 4px 12px rgba(93, 78, 96, 0.3)',
  position: 'relative',
  display: 'flex',
  flexDirection: 'column',
  overflow: 'hidden',
  margin: 2, // Added margin for spacing between cards
  '&:hover': {
    boxShadow: '0 6px 16px rgba(93, 78, 96, 0.5)',
    transform: 'scale(1.02)',
    transition: 'all 0.2s ease'
  }
}}>
      {/* Action Buttons Container */}
      <Box sx={{
        position: 'absolute',
        right: 8,
        top: 8,
        display: 'flex',
        gap: 0.5
      }}>
        <IconButton
          size="small"
          sx={{
            color: '#D4A5A5',
            '&:hover': {
              color: '#8B6F82',
              backgroundColor: 'rgba(213, 165, 165, 0.1)'
            }
          }}
        >
          <ColorLensIcon fontSize="small"  />
        </IconButton>
        
        <IconButton
          size="small"
          sx={{
            color: '#D4A5A5',
            '&:hover': {
              color: '#8B6F82',
              backgroundColor: 'rgba(213, 165, 165, 0.1)'
            }
          }
        }
        onClick={handleOpen}
        >
          <DeleteIcon fontSize="small"  />
        </IconButton>
      </Box>

      {/* Note Content */}
      <TextField
        fullWidth
        variant="standard"
        placeholder="Title"
        value={noteContent.title}
        onChange={(e) => setNoteContent({ ...noteContent, title: e.target.value })}
        sx={{
          mb: 2,
          pr: 4, // Prevents text from going under buttons
          '& .MuiInput-root': {
            fontSize: '1.2rem',
            fontWeight: 'bold',
            color: '#5D4E60',
            '&:before': { borderBottom: 'none' },
            '&:hover:not(.Mui-disabled):before': { borderBottom: 'none' },
            '&:after': { borderBottom: 'none' }
          }
        }}
      />
      
      <TextField
        fullWidth
        multiline
        minRows={7}
        value={noteContent.body}
        onChange={(e) => setNoteContent({ ...noteContent, body: e.target.value })}
        variant="standard"
        placeholder="Write your note here..."
        sx={{
          '& .MuiInput-root': {
            color: '#5D4E60',
            '&:before': { borderBottom: 'none' },
            '&:hover:not(.Mui-disabled):before': { borderBottom: 'none' },
            '&:after': { borderBottom: 'none' }
          }
        }}
      />
    </Card>
    </>
  );
}