import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import Box from '@mui/material/Box';
import DeleteIcon from '@mui/icons-material/Delete';
import CheckIcon from '@mui/icons-material/Check';
import EditIcon from '@mui/icons-material/Edit';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';



//hools react
import { useState,useContext } from 'react';
import { TasksContext } from '../../contexts/TasksContext';
import { TostContext } from '../../contexts/TostContext';

//material ui dialog
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';




export default function Task({title,description,id,completed }) {
  // Mock conditions for styling
  const isImportant = true;
  const isEditing = false;

const [open, setOpen] = useState(false);
const{tasks, setTasks}=useContext(TasksContext);
const [editOpein,setEditOpein]=useState(false);
const [updateTask,setUpadateTask]=useState({title:'',
  description:''
})
const {handleClickTost}=useContext(TostContext);

  

// Function
    const handleClose = () => {
    setOpen(false);
  };

  const handleOpen = () => {
    setOpen(true);
  };
    const handleDelete = () => {
    const updatedTask = tasks.filter((n) => n.id !== id); 
    setTasks(updatedTask);
    localStorage.setItem("tods",JSON.stringify(updatedTask))
    handleClose();
    handleClickTost('Confirm Delete')
  };

const handleCheck = () => {
    const updateTask=tasks.map(task => 
      task.id === id ? { ...task, completed: !task.completed } : task
    )
    setTasks(updateTask);
    completed ? handleClickTost('Confirm  is not completed') : handleClickTost('Confirm is completed') ;
    localStorage.setItem("tods",JSON.stringify(updateTask))
  };

  const handleEditOpen = () => {
    setEditOpein(true)
  };
  const handleEditClose = () => {
    setEditOpein(false);
  };

  const handleEditTask = () => {
    const updateTaskEdit =tasks.map(task => 
      task.id === id ? { ...task, title:updateTask.title,description:updateTask.description } : task
    )
    setTasks();

    setTasks(updateTaskEdit);
    localStorage.setItem("tods",JSON.stringify(updateTaskEdit))

    handleEditClose()
    setUpadateTask({title:'',
  description:''
})
handleClickTost('Confirm Edit')

  };
  // Color definitions
  const buttonColors = {
    complete: {
      normal: '#8B6F82',  // Soft mauve
      active: '#6A8F7D',  // Muted green
      hover: '#7A6B7D'    // Darker mauve
    },
    edit: {
      normal: '#9A7EA6',  // Light purple
      active: '#7D6B8F',  // Deeper purple
      hover: '#8B6F82'    // Your secondary color
    },
    delete: {
      normal: '#C47D87',  // Soft red
      active: '#B36D7A',  // Deeper red
      hover: '#A05D6A'    // Darker red
    }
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

          <Dialog open={editOpein} onClose={handleEditClose}>
      <DialogTitle sx={{ 
        color: 'primary.main',
        fontFamily: 'fontak, sans-serif',
        backgroundColor: 'background.paper',
        borderBottom: '1px solid rgba(93, 78, 96, 0.1)',
        py: 2
      }}>
        Edit Task
      </DialogTitle>
      
      <DialogContent sx={{ 
        pt: 3, 
        backgroundColor: 'background.paper',
        width: 500,
      }}>
        <TextField
          autoFocus
          fullWidth
          margin="normal"
          value={updateTask.title}
          onChange={(e)=>{
            setUpadateTask({...updateTask,title:e.target.value})
          }}
          label="Task Title"
          sx={{ 
            mb: 2,
            '& .MuiOutlinedInput-root': {
              borderRadius: '8px',
              '& fieldset': {
                borderColor: 'secondary.main'
              }
            }
          }}
        />
        
        <TextField
          fullWidth
          multiline
          value={updateTask.description}
          onChange={(e)=>{
            setUpadateTask({...updateTask,description:e.target.value})
          }}
          rows={5}
          label="Description"
          sx={{
            '& .MuiOutlinedInput-root': {
              borderRadius: '8px',
              '& fieldset': {
                borderColor: 'secondary.main'
              }
            }
          }}
        />
      </DialogContent>
      
      <DialogActions sx={{ 
        backgroundColor: 'background.paper',
        borderTop: '1px solid rgba(93, 78, 96, 0.1)',
        px: 3,
        py: 2
      }}>
        <Button 
          onClick={handleEditClose}
          sx={{
            color: 'primary.main',
            borderRadius: '8px',
            px: 3,
            '&:hover': {
              backgroundColor: 'rgba(93, 78, 96, 0.1)'
            }
          }}
        >
          Cancel
        </Button>
        
        <Button 
          onClick={handleEditTask}
          variant="contained"
          sx={{
            backgroundColor: 'secondary.main',
            color: 'secondary.contrastText',
            borderRadius: '8px',
            px: 3,
            '&:hover': {
              backgroundColor: 'secondary.dark'
            }
          }}
        >
          Save Changes
        </Button>
      </DialogActions>
    </Dialog>
    <Box sx={{
      backgroundColor: completed ? '#F0F7F4' : '#f3d0c6ff',
      width: '90%',
      margin: '4px auto',
      borderRadius: '12px',
      padding: 2,
      boxShadow: '0 2px 8px rgba(93, 78, 96, 0.1)',
      transition: 'all 0.3s ease',
      borderLeft: isImportant ? '4px solid #D4A5A5' : 'none',
      '&:hover': {
        boxShadow: '0 4px 12px rgba(93, 78, 96, 0.15)'
      }
    }}>
      <Grid container spacing={2} alignItems="center" display={'flex'} justifyContent={'space-between'}>
        <Grid item xs={12} sm={8}>
          <Typography 
            variant="h5" 
            sx={{ 
              fontWeight: 700,
              color: '#3d323fff',
              textDecoration: completed ? 'line-through' : 'none',
              mb: 1,
              opacity: completed  ? 0.7 : 1
            }}
          >
            {title}
          </Typography>
          <Typography 
            variant="body2"
            sx={{
              color: '#5D4E60',
              opacity: tasks.completed ? 0.6 : 0.8,
              lineHeight: 1.5
            }}
          >
            {description}
          </Typography>
        </Grid>
        {/*button action */}
        <Grid item xs={12} sm={4}>
          <Box sx={{ 
            display: 'flex', 
            justifyContent: { xs: 'flex-start', sm: 'flex-end' },
            gap: 1,
            mt: { xs: 2, sm: 0 }
          }}>
            {/*check button */}
            <IconButton 
              aria-label="complete" 
              sx={{ 
                color: 'white',
                backgroundColor: tasks.completed ? buttonColors.complete.active : buttonColors.complete.normal,
                '&:hover': {
                  backgroundColor: buttonColors.complete.hover,
                }
              }}
              onClick={handleCheck}
            >
              <CheckIcon fontSize="small" />
            </IconButton>
            {/*edit button */}
            <IconButton 
              aria-label="edit" 
              sx={{ 
                color: 'white',
                backgroundColor: isEditing ? buttonColors.edit.active : buttonColors.edit.normal,
                '&:hover': {
                  backgroundColor: buttonColors.edit.hover,
                }
              }}
              onClick={handleEditOpen}
            >
              <EditIcon fontSize="small" />
            </IconButton>
            {/*delet button */}
            <IconButton 
              aria-label="delete" 
              sx={{ 
                color: 'white',
                backgroundColor: buttonColors.delete.normal,
                '&:hover': {
                  backgroundColor: buttonColors.delete.hover,
                }
              }}
              onClick={handleOpen}
            >
              <DeleteIcon fontSize="small" />
            </IconButton>
          </Box>
        </Grid>
      </Grid>
    </Box>
  </>

  );
}