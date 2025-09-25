const express = require('express');
const router = express.Router();
const Task = require('../models/Task');
const aiService = require('../services/aiService');

// Create task with AI processing
router.post('/', async (req, res) => {
  try {
    const { naturalLanguageInput } = req.body;
    
    if (!naturalLanguageInput) {
      return res.status(400).json({ error: 'Natural language input is required' });
    }

    // Process with AI
    const aiResult = await aiService.processNaturalLanguageTask(naturalLanguageInput);
    
    const taskData = {
      title: aiResult.title,
      description: aiResult.description,
      original_input: naturalLanguageInput,
      category: aiResult.category,
      priority: aiResult.priority,
      estimated_hours: aiResult.estimated_hours,
      due_date: aiResult.due_date,
      predicted_completion: null, // Will be calculated later
      ai_insights: JSON.stringify(aiResult.insights)
    };

    const task = await Task.create(taskData);
    
    res.status(201).json({
      success: true,
      task,
      aiInsights: aiResult.insights
    });
  } catch (error) {
    console.error('Create task error:', error);
    res.status(500).json({ error: 'Failed to create task' });
  }
});

// Get all tasks with filters
router.get('/', async (req, res) => {
  try {
    const filters = {
      status: req.query.status,
      category: req.query.category,
      priority: req.query.priority ? parseInt(req.query.priority) : null
    };

    // Remove null values
    Object.keys(filters).forEach(key => {
      if (filters[key] === null || filters[key] === undefined) {
        delete filters[key];
      }
    });

    const tasks = await Task.findAll(filters);
    res.json({ success: true, tasks });
  } catch (error) {
    console.error('Get tasks error:', error);
    res.status(500).json({ error: 'Failed to retrieve tasks' });
  }
});

// Get task by ID
router.get('/:id', async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);
    
    if (!task) {
      return res.status(404).json({ error: 'Task not found' });
    }

    res.json({ success: true, task });
  } catch (error) {
    console.error('Get task error:', error);
    res.status(500).json({ error: 'Failed to retrieve task' });
  }
});

// Update task
router.put('/:id', async (req, res) => {
  try {
    const allowedUpdates = [
      'title', 'description', 'category', 'priority', 'status',
      'estimated_hours', 'actual_hours', 'due_date'
    ];
    
    const updates = {};
    allowedUpdates.forEach(field => {
      if (req.body[field] !== undefined) {
        updates[field] = req.body[field];
      }
    });

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({ error: 'No valid fields to update' });
    }

    const result = await Task.update(req.params.id, updates);
    
    if (result.changes === 0) {
      return res.status(404).json({ error: 'Task not found' });
    }

    const updatedTask = await Task.findById(req.params.id);
    res.json({ success: true, task: updatedTask });
  } catch (error) {
    console.error('Update task error:', error);
    res.status(500).json({ error: 'Failed to update task' });
  }
});

// Delete task
router.delete('/:id', async (req, res) => {
  try {
    const result = await Task.delete(req.params.id);
    
    if (result.changes === 0) {
      return res.status(404).json({ error: 'Task not found' });
    }

    res.json({ success: true, message: 'Task deleted successfully' });
  } catch (error) {
    console.error('Delete task error:', error);
    res.status(500).json({ error: 'Failed to delete task' });
  }
});

// Get AI-powered scheduling suggestions
router.post('/ai/schedule', async (req, res) => {
  try {
    const tasks = await Task.findAll({ status: 'pending' });
    
    if (tasks.length === 0) {
      return res.json({
        success: true,
        schedule: [],
        predictions: {},
        recommendations: ['No pending tasks to schedule']
      });
    }

    const aiSuggestions = await aiService.predictCompletionTime(tasks);
    
    res.json({
      success: true,
      ...aiSuggestions
    });
  } catch (error) {
    console.error('AI scheduling error:', error);
    res.status(500).json({ error: 'Failed to generate scheduling suggestions' });
  }
});

// Get AI categorization suggestions
router.post('/ai/categorize', async (req, res) => {
  try {
    const tasks = await Task.findAll();
    const suggestions = await aiService.categorizeTasks(tasks);
    
    res.json({
      success: true,
      ...suggestions
    });
  } catch (error) {
    console.error('AI categorization error:', error);
    res.status(500).json({ error: 'Failed to generate categorization suggestions' });
  }
});

// Get task statistics
router.get('/stats/overview', async (req, res) => {
  try {
    const stats = await Task.getStatistics();
    res.json({ success: true, stats });
  } catch (error) {
    console.error('Get stats error:', error);
    res.status(500).json({ error: 'Failed to retrieve statistics' });
  }
});

module.exports = router;