import React from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Grid,
  Paper,
  List,
  ListItem,
  ListItemText,
  ListItemAvatar,
  Avatar,
  Chip,
  LinearProgress,
} from '@mui/material';
import {
  Person,
  AccessTime,
  MedicalServices,
  CheckCircle,
  Warning,
} from '@mui/icons-material';

const QueueMonitor = ({ queueData = [] }) => {
  const stats = {
    total: queueData.length,
    waiting: queueData.filter(q => q.status === 'waiting').length,
    inConsultation: queueData.filter(q => q.status === 'in-consultation').length,
    completed: queueData.filter(q => q.status === 'completed').length,
  };

  return (
    <Card>
      <CardContent>
        <Typography variant="h6" fontWeight={600} gutterBottom>
          Queue Monitor
        </Typography>

        <Grid container spacing={2} sx={{ mb: 3 }}>
          <Grid item xs={3}>
            <Paper sx={{ p: 2, textAlign: 'center', bgcolor: '#f5f7fa' }}>
              <Typography variant="caption" color="textSecondary">Total</Typography>
              <Typography variant="h5" fontWeight={700}>{stats.total}</Typography>
            </Paper>
          </Grid>
          <Grid item xs={3}>
            <Paper sx={{ p: 2, textAlign: 'center', bgcolor: '#fff3e0' }}>
              <Typography variant="caption" color="textSecondary">Waiting</Typography>
              <Typography variant="h5" fontWeight={700} color="warning.main">
                {stats.waiting}
              </Typography>
            </Paper>
          </Grid>
          <Grid item xs={3}>
            <Paper sx={{ p: 2, textAlign: 'center', bgcolor: '#e3f2fd' }}>
              <Typography variant="caption" color="textSecondary">In Consult</Typography>
              <Typography variant="h5" fontWeight={700} color="info.main">
                {stats.inConsultation}
              </Typography>
            </Paper>
          </Grid>
          <Grid item xs={3}>
            <Paper sx={{ p: 2, textAlign: 'center', bgcolor: '#e8f5e9' }}>
              <Typography variant="caption" color="textSecondary">Completed</Typography>
              <Typography variant="h5" fontWeight={700} color="success.main">
                {stats.completed}
              </Typography>
            </Paper>
          </Grid>
        </Grid>

        <List>
          {queueData.map((item) => (
            <ListItem
              key={item.id}
              sx={{
                mb: 1,
                bgcolor: '#f8f9fa',
                borderRadius: 1,
                border: '1px solid #e0e0e0',
              }}
            >
              <ListItemAvatar>
                <Avatar sx={{ bgcolor: item.priority > 7 ? 'error.main' : 'primary.main' }}>
                  {item.priority > 7 ? <Warning /> : <Person />}
                </Avatar>
              </ListItemAvatar>
              <ListItemText
                primary={
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Typography fontWeight={600}>{item.name}</Typography>
                    <Chip
                      label={`Priority ${item.priority}`}
                      size="small"
                      color={item.priority > 7 ? 'error' : 'primary'}
                    />
                  </Box>
                }
                secondary={
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                      <AccessTime sx={{ fontSize: 14, mr: 0.5 }} />
                      <Typography variant="caption">
                        Wait: {item.waitTime || 0} min
                      </Typography>
                    </Box>
                    <Chip
                      label={item.status || 'waiting'}
                      size="small"
                      color={item.status === 'completed' ? 'success' : 'warning'}
                    />
                  </Box>
                }
              />
            </ListItem>
          ))}
        </List>
      </CardContent>
    </Card>
  );
};

export default QueueMonitor;