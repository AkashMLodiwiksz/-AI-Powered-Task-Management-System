import React, { useState, useEffect } from 'react';
import {
  Grid,
  Card,
  CardContent,
  Typography,
  Box,
  CircularProgress,
  Alert,
  Chip,
  List,
  ListItem,
  ListItemText,
  Button,
  Paper
} from '@mui/material';
import {
  Assignment,
  CheckCircle,
  Schedule,
  TrendingUp,
  AutoAwesome,
  Category
} from '@mui/icons-material';
import { taskService } from '../../services/api';
import toast from 'react-hot-toast';

const Dashboard = () => {
  const [stats, setStats] = useState(null);
  const [aiSuggestions, setAiSuggestions] = useState(null);
  const [loading, setLoading] = useState(true);
  const [suggestionsLoading, setSuggestionsLoading] = useState(false);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      setLoading(true);
      const response = await taskService.getStatistics();
      setStats(response.data.stats);
    } catch (error) {
      console.error('Error fetching stats:', error);
      toast.error('Failed to load dashboard statistics');
    } finally {
      setLoading(false);
    }
  };

  const fetchAISuggestions = async () => {
    try {
      setSuggestionsLoading(true);
      const response = await taskService.getScheduleSuggestions();
      setAiSuggestions(response.data);
      toast.success('AI scheduling suggestions updated!');
    } catch (error) {
      console.error('Error fetching AI suggestions:', error);
      toast.error('Failed to get AI suggestions');
    } finally {
      setSuggestionsLoading(false);
    }
  };

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', py: 4 }}>
        <CircularProgress />
      </Box>
    );
  }

  const completionRate = stats?.total > 0 
    ? Math.round((stats.completed / stats.total) * 100) 
    : 0;

  const efficiency = stats?.total_estimated_hours > 0 && stats?.total_actual_hours > 0
    ? Math.round((stats.total_estimated_hours / stats.total_actual_hours) * 100)
    : null;

  return (
    <Box>
      <Typography variant="h4" gutterBottom sx={{ mb: 3 }}>
        Dashboard
      </Typography>

      <Grid container spacing={3}>
        {/* Statistics Cards */}
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                <Assignment sx={{ mr: 1, color: 'primary.main' }} />
                <Typography variant="h6">Total Tasks</Typography>
              </Box>
              <Typography variant="h3" color="primary">
                {stats?.total || 0}
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                <CheckCircle sx={{ mr: 1, color: 'success.main' }} />
                <Typography variant="h6">Completed</Typography>
              </Box>
              <Typography variant="h3" color="success.main">
                {stats?.completed || 0}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {completionRate}% completion rate
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                <Schedule sx={{ mr: 1, color: 'warning.main' }} />
                <Typography variant="h6">In Progress</Typography>
              </Box>
              <Typography variant="h3" color="warning.main">
                {stats?.in_progress || 0}
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                <TrendingUp sx={{ mr: 1, color: 'info.main' }} />
                <Typography variant="h6">Avg Priority</Typography>
              </Box>
              <Typography variant="h3" color="info.main">
                {stats?.avg_priority ? stats.avg_priority.toFixed(1) : '0.0'}
              </Typography>
              {efficiency && (
                <Typography variant="body2" color="text.secondary">
                  {efficiency}% time efficiency
                </Typography>
              )}
            </CardContent>
          </Card>
        </Grid>

        {/* AI Suggestions Section */}
        <Grid item xs={12} md={6}>
          <Paper elevation={2} sx={{ p: 3 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
              <Box sx={{ display: 'flex', alignItems: 'center' }}>
                <AutoAwesome sx={{ mr: 1, color: 'primary.main' }} />
                <Typography variant="h6">AI Schedule Optimizer</Typography>
              </Box>
              <Button 
                variant="outlined" 
                onClick={fetchAISuggestions}
                disabled={suggestionsLoading}
                startIcon={suggestionsLoading ? <CircularProgress size={16} /> : <AutoAwesome />}
              >
                {suggestionsLoading ? 'Generating...' : 'Get Suggestions'}
              </Button>
            </Box>

            {aiSuggestions ? (
              <Box>
                {aiSuggestions.schedule?.length > 0 && (
                  <Box sx={{ mb: 3 }}>
                    <Typography variant="subtitle1" gutterBottom>
                      Optimal Task Order:
                    </Typography>
                    <List dense>
                      {aiSuggestions.schedule.slice(0, 5).map((taskTitle, index) => (
                        <ListItem key={index} sx={{ py: 0.5 }}>
                          <Chip 
                            label={`${index + 1}`} 
                            size="small" 
                            sx={{ mr: 1, minWidth: 24 }} 
                          />
                          <ListItemText primary={taskTitle} />
                        </ListItem>
                      ))}
                    </List>
                  </Box>
                )}

                {aiSuggestions.recommendations?.length > 0 && (
                  <Box>
                    <Typography variant="subtitle1" gutterBottom>
                      AI Recommendations:
                    </Typography>
                    <List dense>
                      {aiSuggestions.recommendations.map((recommendation, index) => (
                        <ListItem key={index} sx={{ py: 0.5 }}>
                          <ListItemText 
                            primary={recommendation}
                            primaryTypographyProps={{ variant: 'body2' }}
                          />
                        </ListItem>
                      ))}
                    </List>
                  </Box>
                )}
              </Box>
            ) : (
              <Alert severity="info">
                Click "Get Suggestions" to receive AI-powered scheduling recommendations based on your current tasks.
              </Alert>
            )}
          </Paper>
        </Grid>

        {/* Quick Stats */}
        <Grid item xs={12} md={6}>
          <Paper elevation={2} sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>
              <Category sx={{ mr: 1, verticalAlign: 'middle' }} />
              Workload Summary
            </Typography>
            
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              <Box>
                <Typography variant="body2" color="text.secondary">
                  Estimated Work Hours:
                </Typography>
                <Typography variant="h5">
                  {stats?.total_estimated_hours ? Math.round(stats.total_estimated_hours) : 0}h
                </Typography>
              </Box>

              {stats?.total_actual_hours > 0 && (
                <Box>
                  <Typography variant="body2" color="text.secondary">
                    Actual Work Hours:
                  </Typography>
                  <Typography variant="h5">
                    {Math.round(stats.total_actual_hours)}h
                  </Typography>
                </Box>
              )}

              <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', mt: 2 }}>
                <Chip 
                  label={`${stats?.pending || 0} Pending`} 
                  color="default" 
                  size="small" 
                />
                <Chip 
                  label={`${stats?.in_progress || 0} Active`} 
                  color="primary" 
                  size="small" 
                />
                <Chip 
                  label={`${stats?.completed || 0} Done`} 
                  color="success" 
                  size="small" 
                />
              </Box>
            </Box>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
};

export default Dashboard;