import React, { useState } from 'react';
import {
  Paper,
  TextField,
  Button,
  Typography,
  Box,
  CircularProgress,
  Alert,
  Chip
} from '@mui/material';
import { AutoAwesome, Send } from '@mui/icons-material';
import { taskService } from '../../services/api';
import toast from 'react-hot-toast';

const TaskForm = ({ onTaskCreated }) => {
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [aiInsights, setAiInsights] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!input.trim()) {
      toast.error('Please enter a task description');
      return;
    }

    setLoading(true);
    setAiInsights(null);

    try {
      const response = await taskService.createTask(input.trim());
      const { task, aiInsights: insights } = response.data;
      
      setAiInsights(insights);
      setInput('');
      toast.success('Task created successfully with AI insights!');
      
      if (onTaskCreated) {
        onTaskCreated(task);
      }
    } catch (error) {
      console.error('Error creating task:', error);
      toast.error(error.response?.data?.error || 'Failed to create task');
    } finally {
      setLoading(false);
    }
  };

  const examplePrompts = [
    "Prepare presentation for quarterly review meeting next Friday",
    "Research latest React 18 features and write documentation",
    "Schedule dentist appointment for next week",
    "Review and respond to customer feedback emails",
    "Plan family vacation for summer 2024"
  ];

  return (
    <Paper elevation={3} sx={{ p: 3, mb: 3 }}>
      <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
        <AutoAwesome sx={{ mr: 1, color: 'primary.main' }} />
        <Typography variant="h6" component="h2">
          Create Task with AI
        </Typography>
      </Box>
      
      <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
        Describe your task in natural language. AI will automatically categorize it, 
        set priority, estimate time, and provide insights.
      </Typography>

      <form onSubmit={handleSubmit}>
        <TextField
          fullWidth
          multiline
          rows={3}
          variant="outlined"
          placeholder="E.g., Prepare a presentation for the quarterly review meeting next Friday with sales data and charts"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          disabled={loading}
          sx={{ mb: 2 }}
        />
        
        <Button
          type="submit"
          variant="contained"
          startIcon={loading ? <CircularProgress size={20} /> : <Send />}
          disabled={loading || !input.trim()}
          fullWidth
        >
          {loading ? 'Processing with AI...' : 'Create Task'}
        </Button>
      </form>

      {aiInsights && (
        <Alert severity="info" sx={{ mt: 2 }}>
          <Typography variant="subtitle2" gutterBottom>
            AI Insights:
          </Typography>
          <Typography variant="body2">
            {aiInsights}
          </Typography>
        </Alert>
      )}

      <Box sx={{ mt: 3 }}>
        <Typography variant="subtitle2" gutterBottom>
          Try these examples:
        </Typography>
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
          {examplePrompts.map((prompt, index) => (
            <Chip
              key={index}
              label={prompt}
              variant="outlined"
              size="small"
              onClick={() => setInput(prompt)}
              sx={{ cursor: 'pointer', fontSize: '0.75rem' }}
            />
          ))}
        </Box>
      </Box>
    </Paper>
  );
};

export default TaskForm;