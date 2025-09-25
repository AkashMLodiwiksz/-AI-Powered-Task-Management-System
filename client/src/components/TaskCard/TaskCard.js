import React, { useState } from 'react';
import {
  Card,
  CardContent,
  CardActions,
  Typography,
  Chip,
  IconButton,
  Box,
  Menu,
  MenuItem,
  LinearProgress,
  Tooltip
} from '@mui/material';
import {
  MoreVert,
  Edit,
  Delete,
  CheckCircle,
  PlayArrow,
  Pause,
  Schedule,
  Category,
  Flag
} from '@mui/icons-material';
import { taskService } from '../../services/api';
import toast from 'react-hot-toast';

const TaskCard = ({ task, onTaskUpdated, onTaskDeleted }) => {
  const [anchorEl, setAnchorEl] = useState(null);
  const [updating, setUpdating] = useState(false);

  const handleMenuOpen = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const handleStatusChange = async (newStatus) => {
    setUpdating(true);
    try {
      await taskService.updateTask(task.id, { status: newStatus });
      toast.success(`Task marked as ${newStatus.replace('_', ' ')}`);
      if (onTaskUpdated) {
        onTaskUpdated(task.id, { status: newStatus });
      }
    } catch (error) {
      toast.error('Failed to update task status');
    } finally {
      setUpdating(false);
    }
    handleMenuClose();
  };

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      try {
        await taskService.deleteTask(task.id);
        toast.success('Task deleted successfully');
        if (onTaskDeleted) {
          onTaskDeleted(task.id);
        }
      } catch (error) {
        toast.error('Failed to delete task');
      }
    }
    handleMenuClose();
  };

  const getPriorityColor = (priority) => {
    const colors = {
      1: 'success',
      2: 'info', 
      3: 'warning',
      4: 'error',
      5: 'error'
    };
    return colors[priority] || 'default';
  };

  const getPriorityLabel = (priority) => {
    const labels = {
      1: 'Low',
      2: 'Medium',
      3: 'Normal',
      4: 'High',
      5: 'Critical'
    };
    return labels[priority] || 'Normal';
  };

  const getStatusColor = (status) => {
    const colors = {
      pending: 'default',
      in_progress: 'primary',
      completed: 'success'
    };
    return colors[status] || 'default';
  };

  const formatDate = (dateString) => {
    if (!dateString) return null;
    try {
      return new Date(dateString).toLocaleDateString();
    } catch {
      return dateString;
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'completed':
        return <CheckCircle />;
      case 'in_progress':
        return <PlayArrow />;
      default:
        return <Pause />;
    }
  };

  return (
    <Card sx={{ mb: 2, position: 'relative' }}>
      {updating && (
        <LinearProgress 
          sx={{ 
            position: 'absolute', 
            top: 0, 
            left: 0, 
            right: 0, 
            zIndex: 1 
          }} 
        />
      )}
      
      <CardContent>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 1 }}>
          <Typography variant="h6" component="h3" sx={{ flexGrow: 1, pr: 1 }}>
            {task.title}
          </Typography>
          <IconButton size="small" onClick={handleMenuOpen}>
            <MoreVert />
          </IconButton>
        </Box>

        {task.description && (
          <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
            {task.description}
          </Typography>
        )}

        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mb: 2 }}>
          <Chip
            icon={getStatusIcon(task.status)}
            label={task.status.replace('_', ' ').toUpperCase()}
            color={getStatusColor(task.status)}
            size="small"
          />
          
          <Chip
            icon={<Flag />}
            label={getPriorityLabel(task.priority)}
            color={getPriorityColor(task.priority)}
            size="small"
          />

          {task.category && (
            <Chip
              icon={<Category />}
              label={task.category}
              variant="outlined"
              size="small"
            />
          )}
        </Box>

        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mt: 2 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            {task.estimated_hours && (
              <Tooltip title="Estimated Hours">
                <Box sx={{ display: 'flex', alignItems: 'center' }}>
                  <Schedule fontSize="small" sx={{ mr: 0.5 }} />
                  <Typography variant="caption">
                    {task.estimated_hours}h
                  </Typography>
                </Box>
              </Tooltip>
            )}
            
            {task.due_date && (
              <Typography variant="caption" color="text.secondary">
                Due: {formatDate(task.due_date)}
              </Typography>
            )}
          </Box>
          
          <Typography variant="caption" color="text.secondary">
            Created: {formatDate(task.created_at)}
          </Typography>
        </Box>
      </CardContent>

      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handleMenuClose}
      >
        <MenuItem onClick={() => handleStatusChange('pending')}>
          <Pause sx={{ mr: 1 }} /> Mark as Pending
        </MenuItem>
        <MenuItem onClick={() => handleStatusChange('in_progress')}>
          <PlayArrow sx={{ mr: 1 }} /> Mark as In Progress
        </MenuItem>
        <MenuItem onClick={() => handleStatusChange('completed')}>
          <CheckCircle sx={{ mr: 1 }} /> Mark as Completed
        </MenuItem>
        <MenuItem onClick={handleDelete} sx={{ color: 'error.main' }}>
          <Delete sx={{ mr: 1 }} /> Delete
        </MenuItem>
      </Menu>
    </Card>
  );
};

export default TaskCard;