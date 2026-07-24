import React, { useState, useEffect } from 'react';
import {
  Grid,
  Paper,
  Typography,
  Box,
  Card,
  CardContent,
  LinearProgress,
  IconButton,
  Button,
  Chip,
} from '@mui/material';
import {
  People,
  CalendarToday,
  AccessTime,
  TrendingUp,
  TrendingDown,
  Refresh,
  ArrowForward,
  Warning,
} from '@mui/icons-material';
import { LineChart, Line, AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import StatsCards from './StatsCards';
import RealTimeQueue from './RealTimeQueue';

const Dashboard = () => {
  const [stats, setStats] = useState({
    totalPatients: 0,
    todayAppointments: 0,
    averageWaitTime: 0,
    emergencyCases: 0,
    patientSatisfaction: 0,
    doctorUtilization: 0,
  });

  const [waitTimeData, setWaitTimeData] = useState([]);
  const [departmentData, setDepartmentData] = useState([]);
  const [recentActivity, setRecentActivity] = useState([]);

  useEffect(() => {
    // Simulated data fetch
    setStats({
      totalPatients: 1247,
      todayAppointments: 342,
      averageWaitTime: 18,
      emergencyCases: 23,
      patientSatisfaction: 4.6,
      doctorUtilization: 87,
    });

    setWaitTimeData([
      { time: '8:00', wait: 12 },
      { time: '9:00', wait: 18 },
      { time: '10:00', wait: 25 },
      { time: '11:00', wait: 20 },
      { time: '12:00', wait: 15 },
      { time: '13:00', wait: 10 },
      { time: '14:00', wait: 22 },
      { time: '15:00', wait: 28 },
      { time: '16:00', wait: 30 },
      { time: '17:00', wait: 20 },
    ]);

    setDepartmentData([
      { name: 'Cardiology', patients: 45, utilization: 92 },
      { name: 'Neurology', patients: 32, utilization: 85 },
      { name: 'Orthopedics', patients: 38, utilization: 90 },
      { name: 'Pediatrics', patients: 28, utilization: 82 },
      { name: 'Emergency', patients: 23, utilization: 95 },
    ]);

    setRecentActivity([
      { id: 1, patient: 'John Doe', action: 'Registered', time: '2 mins ago', status: 'waiting' },
      { id: 2, patient: 'Jane Smith', action: 'In Consultation', time: '5 mins ago', status: 'in-consultation' },
      { id: 3, patient: 'Bob Johnson', action: 'Completed', time: '10 mins ago', status: 'completed' },
      { id: 4, patient: 'Alice Brown', action: 'Emergency', time: '15 mins ago', status: 'emergency' },
      { id: 5, patient: 'Charlie Wilson', action: 'Cancelled', time: '20 mins ago', status: 'cancelled' },
    ]);
  }, []);

  const COLORS = ['#1976d2', '#2e7d32', '#ed6c02', '#dc004e', '#9c27b0'];

  return (
    <Box sx={{ p: 3, animation: 'fadeInUp 0.5s ease-out' }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Box>
          <Typography variant="h4" fontWeight={700} color="textPrimary">
            Dashboard
          </Typography>
          <Typography variant="body2" color="textSecondary">
            Real-time hospital management overview
          </Typography>
        </Box>
        <Box>
          <Button
            variant="outlined"
            startIcon={<Refresh />}
            sx={{ mr: 1 }}
          >
            Refresh
          </Button>
          <Button variant="contained" endIcon={<ArrowForward />}>
            Generate Report
          </Button>
        </Box>
      </Box>

      {/* Stats Cards */}
      <StatsCards stats={stats} />

      {/* Charts Section */}
      <Grid container spacing={3} sx={{ mt: 1 }}>
        {/* Wait Time Trend */}
        <Grid item xs={12} md={8}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                <Typography variant="h6" fontWeight={600}>
                  Wait Time Trend Today
                </Typography>
                <Chip label="Last 24 Hours" size="small" />
              </Box>
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={waitTimeData}>
                  <defs>
                    <linearGradient id="colorWait" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#1976d2" stopOpacity={0.8}/>
                      <stop offset="95%" stopColor="#1976d2" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="time" />
                  <YAxis />
                  <Tooltip />
                  <Area type="monotone" dataKey="wait" stroke="#1976d2" fillOpacity={1} fill="url(#colorWait)" />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Grid>

        {/* Department Distribution */}
        <Grid item xs={12} md={4}>
          <Card>
            <CardContent>
              <Typography variant="h6" fontWeight={600} gutterBottom>
                Department Distribution
              </Typography>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={departmentData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="patients"
                  >
                    {departmentData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Grid>

        {/* Department Utilization */}
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" fontWeight={600} gutterBottom>
                Department Utilization
              </Typography>
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={departmentData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="utilization" fill="#1976d2">
                    {departmentData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Grid>

        {/* Recent Activity */}
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                <Typography variant="h6" fontWeight={600}>
                  Recent Activity
                </Typography>
                <Button size="small" color="primary">
                  View All
                </Button>
              </Box>
              <Box sx={{ maxHeight: 250, overflow: 'auto' }}>
                {recentActivity.map((activity) => (
                  <Box
                    key={activity.id}
                    sx={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      py: 1.5,
                      borderBottom: '1px solid #f0f0f0',
                      '&:last-child': { borderBottom: 'none' },
                    }}
                  >
                    <Box>
                      <Typography variant="body2" fontWeight={500}>
                        {activity.patient}
                      </Typography>
                      <Typography variant="caption" color="textSecondary">
                        {activity.action}
                      </Typography>
                    </Box>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <Chip
                        label={activity.status}
                        size="small"
                        color={
                          activity.status === 'emergency' ? 'error' :
                          activity.status === 'waiting' ? 'warning' :
                          activity.status === 'in-consultation' ? 'info' :
                          activity.status === 'completed' ? 'success' : 'default'
                        }
                      />
                      <Typography variant="caption" color="textSecondary">
                        {activity.time}
                      </Typography>
                    </Box>
                  </Box>
                ))}
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* Real-time Queue */}
        <Grid item xs={12}>
          <RealTimeQueue />
        </Grid>
      </Grid>
    </Box>
  );
};

export default Dashboard;