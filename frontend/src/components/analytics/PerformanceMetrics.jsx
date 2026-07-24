import React, { useState, useEffect } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Grid,
  Paper,
  Chip,
  LinearProgress,
  List,
  ListItem,
  ListItemText,
  ListItemAvatar,
  Avatar,
  Divider,
  IconButton,
  Tooltip,
} from '@mui/material';
import {
  TrendingUp,
  TrendingDown,
  Person,
  MedicalServices,
  AccessTime,
  Star,
  Warning,
  Refresh,
  Info,
} from '@mui/icons-material';
import { LineChart, Line, XAxis, YAxis, Tooltip as RechartsTooltip, ResponsiveContainer } from 'recharts';

const PerformanceMetrics = () => {
  const [metrics, setMetrics] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMetrics();
  }, []);

  const fetchMetrics = () => {
    setLoading(true);
    setTimeout(() => {
      setMetrics({
        doctorStats: [
          { name: 'Dr. Smith', patients: 25, satisfaction: 4.9, efficiency: 95, trend: '+5%' },
          { name: 'Dr. Chen', patients: 20, satisfaction: 4.8, efficiency: 92, trend: '+3%' },
          { name: 'Dr. Rodriguez', patients: 28, satisfaction: 4.7, efficiency: 88, trend: '+2%' },
          { name: 'Dr. Wilson', patients: 22, satisfaction: 4.6, efficiency: 85, trend: '-1%' },
          { name: 'Dr. Brown', patients: 18, satisfaction: 4.5, efficiency: 82, trend: '+4%' },
        ],
        departmentStats: [
          { name: 'Cardiology', patients: 45, satisfaction: 4.8, waitTime: 15 },
          { name: 'Neurology', patients: 32, satisfaction: 4.6, waitTime: 22 },
          { name: 'Orthopedics', patients: 38, satisfaction: 4.7, waitTime: 12 },
          { name: 'Pediatrics', patients: 28, satisfaction: 4.5, waitTime: 20 },
          { name: 'Emergency', patients: 23, satisfaction: 4.3, waitTime: 5 },
        ],
        trends: [
          { week: 'Week 1', satisfaction: 4.2, efficiency: 82 },
          { week: 'Week 2', satisfaction: 4.3, efficiency: 84 },
          { week: 'Week 3', satisfaction: 4.5, efficiency: 86 },
          { week: 'Week 4', satisfaction: 4.6, efficiency: 88 },
          { week: 'Week 5', satisfaction: 4.7, efficiency: 90 },
          { week: 'Week 6', satisfaction: 4.8, efficiency: 92 },
        ],
        summary: {
          totalPatients: 1247,
          avgSatisfaction: 4.6,
          avgWaitTime: 18,
          overallEfficiency: 87,
          improvement: '+8%',
        },
      });
      setLoading(false);
    }, 1500);
  };

  if (loading) {
    return (
      <Box sx={{ p: 3, display: 'flex', justifyContent: 'center', alignItems: 'center', height: '50vh' }}>
        <Box sx={{ textAlign: 'center' }}>
          <div className="spinner" />
          <Typography sx={{ mt: 2 }}>Loading performance metrics...</Typography>
        </Box>
      </Box>
    );
  }

  return (
    <Box sx={{ p: 3, animation: 'fadeInUp 0.5s ease-out' }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Box>
          <Typography variant="h4" fontWeight={700}>
            Performance Metrics
          </Typography>
          <Typography variant="body2" color="textSecondary">
            Doctor and department performance analysis
          </Typography>
        </Box>
        <IconButton onClick={fetchMetrics}>
          <Refresh />
        </IconButton>
      </Box>

      {/* Summary Cards */}
      <Grid container spacing={3} sx={{ mb: 3 }}>
        <Grid item xs={12} sm={6} md={3}>
          <Paper sx={{ p: 2, bgcolor: '#e8f5e9' }}>
            <Typography variant="caption" color="textSecondary">Overall Efficiency</Typography>
            <Typography variant="h4" fontWeight={700} color="success.main">
              {metrics.summary.overallEfficiency}%
            </Typography>
            <Box sx={{ display: 'flex', alignItems: 'center' }}>
              <TrendingUp sx={{ fontSize: 16, color: 'success.main' }} />
              <Typography variant="caption" color="success.main">
                {metrics.summary.improvement}
              </Typography>
            </Box>
          </Paper>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Paper sx={{ p: 2, bgcolor: '#e3f2fd' }}>
            <Typography variant="caption" color="textSecondary">Avg Satisfaction</Typography>
            <Typography variant="h4" fontWeight={700} color="primary.main">
              {metrics.summary.avgSatisfaction}/5
            </Typography>
          </Paper>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Paper sx={{ p: 2, bgcolor: '#fff3e0' }}>
            <Typography variant="caption" color="textSecondary">Avg Wait Time</Typography>
            <Typography variant="h4" fontWeight={700} color="warning.main">
              {metrics.summary.avgWaitTime} min
            </Typography>
          </Paper>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Paper sx={{ p: 2, bgcolor: '#f3e5f5' }}>
            <Typography variant="caption" color="textSecondary">Total Patients</Typography>
            <Typography variant="h4" fontWeight={700} color="secondary.main">
              {metrics.summary.totalPatients}
            </Typography>
          </Paper>
        </Grid>
      </Grid>

      <Grid container spacing={3}>
        {/* Doctor Performance */}
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" fontWeight={600} gutterBottom>
                Doctor Performance
              </Typography>
              <List>
                {metrics.doctorStats.map((doctor, index) => (
                  <React.Fragment key={index}>
                    <ListItem>
                      <ListItemAvatar>
                        <Avatar sx={{ bgcolor: 'primary.main' }}>
                          <Person />
                        </Avatar>
                      </ListItemAvatar>
                      <ListItemText
                        primary={
                          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <Typography fontWeight={500}>{doctor.name}</Typography>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                              <Star sx={{ fontSize: 16, color: '#ffb300' }} />
                              <Typography variant="body2">{doctor.satisfaction}</Typography>
                              <Chip
                                label={doctor.trend}
                                size="small"
                                color={doctor.trend.startsWith('+') ? 'success' : 'error'}
                                sx={{ height: 20, fontSize: '0.65rem' }}
                              />
                            </Box>
                          </Box>
                        }
                        secondary={
                          <Box>
                            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
                              <Typography variant="caption" color="textSecondary">
                                Patients: {doctor.patients}
                              </Typography>
                              <Typography variant="caption" color="textSecondary">
                                Efficiency: {doctor.efficiency}%
                              </Typography>
                            </Box>
                            <LinearProgress
                              variant="determinate"
                              value={doctor.efficiency}
                              sx={{ height: 4, borderRadius: 2 }}
                              color={doctor.efficiency >= 90 ? 'success' : 'primary'}
                            />
                          </Box>
                        }
                      />
                    </ListItem>
                    {index < metrics.doctorStats.length - 1 && <Divider />}
                  </React.Fragment>
                ))}
              </List>
            </CardContent>
          </Card>
        </Grid>

        {/* Department Performance */}
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" fontWeight={600} gutterBottom>
                Department Performance
              </Typography>
              <List>
                {metrics.departmentStats.map((dept, index) => (
                  <React.Fragment key={index}>
                    <ListItem>
                      <ListItemAvatar>
                        <Avatar sx={{ bgcolor: 'secondary.main' }}>
                          <MedicalServices />
                        </Avatar>
                      </ListItemAvatar>
                      <ListItemText
                        primary={
                          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <Typography fontWeight={500}>{dept.name}</Typography>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                              <Star sx={{ fontSize: 16, color: '#ffb300' }} />
                              <Typography variant="body2">{dept.satisfaction}</Typography>
                            </Box>
                          </Box>
                        }
                        secondary={
                          <Box>
                            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
                              <Typography variant="caption" color="textSecondary">
                                Patients: {dept.patients}
                              </Typography>
                              <Typography variant="caption" color="textSecondary">
                                Wait Time: {dept.waitTime} min
                              </Typography>
                            </Box>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                              <AccessTime sx={{ fontSize: 14, color: 'text.secondary' }} />
                              <Typography variant="caption" color="textSecondary">
                                Avg wait time
                              </Typography>
                            </Box>
                          </Box>
                        }
                      />
                    </ListItem>
                    {index < metrics.departmentStats.length - 1 && <Divider />}
                  </React.Fragment>
                ))}
              </List>
            </CardContent>
          </Card>
        </Grid>

        {/* Performance Trends */}
        <Grid item xs={12}>
          <Card>
            <CardContent>
              <Typography variant="h6" fontWeight={600} gutterBottom>
                Performance Trends
              </Typography>
              <ResponsiveContainer width="100%" height={250}>
                <LineChart data={metrics.trends}>
                  <XAxis dataKey="week" />
                  <YAxis yAxisId="left" />
                  <YAxis yAxisId="right" orientation="right" />
                  <RechartsTooltip />
                  <Line
                    yAxisId="left"
                    type="monotone"
                    dataKey="satisfaction"
                    stroke="#1976d2"
                    strokeWidth={2}
                    name="Satisfaction"
                  />
                  <Line
                    yAxisId="right"
                    type="monotone"
                    dataKey="efficiency"
                    stroke="#2e7d32"
                    strokeWidth={2}
                    name="Efficiency %"
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};

export default PerformanceMetrics;