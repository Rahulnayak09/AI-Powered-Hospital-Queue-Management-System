import React, { useState, useEffect } from 'react';

import {
  Box,
  Card,
  CardContent,
  Typography,
  Grid,
  Paper,
  Chip,
  Button,
  IconButton,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Divider,
  LinearProgress,
  Tooltip,
} from '@mui/material';

import {
  TrendingUp,
  TrendingDown,
  People,
  CalendarToday,
  AccessTime,
  MedicalServices,
  Star,
  Warning,
  Download,
  Refresh,
  ShowChart,
  Timeline,
} from '@mui/icons-material';

import {
  LineChart,
  Line,
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart as RePieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip as RechartsTooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';

import toast from 'react-hot-toast';

const AnalyticsDashboard = () => {
  const [loading, setLoading] = useState(true);
  const [timeRange, setTimeRange] = useState('week');
  const [metrics, setMetrics] = useState({});
  const [waitTimeData, setWaitTimeData] = useState([]);
  const [departmentData, setDepartmentData] = useState([]);
  const [doctorPerformance, setDoctorPerformance] = useState([]);
  const [patientSatisfaction, setPatientSatisfaction] = useState([]);
  const [appointmentTrends, setAppointmentTrends] = useState([]);

  useEffect(() => {
    fetchAnalytics();
  }, [timeRange]);

  const fetchAnalytics = () => {
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setMetrics({
        totalPatients: 1247,
        newPatients: 87,
        totalAppointments: 342,
        avgWaitTime: 18,
        doctorUtilization: 87,
        patientSatisfaction: 4.6,
        emergencyCases: 23,
        noShowRate: 8,
        revenue: 45678,
      });

      setWaitTimeData([
        { time: '8:00', wait: 12, patients: 15 },
        { time: '9:00', wait: 18, patients: 28 },
        { time: '10:00', wait: 25, patients: 35 },
        { time: '11:00', wait: 20, patients: 30 },
        { time: '12:00', wait: 15, patients: 22 },
        { time: '13:00', wait: 10, patients: 18 },
        { time: '14:00', wait: 22, patients: 32 },
        { time: '15:00', wait: 28, patients: 38 },
        { time: '16:00', wait: 30, patients: 42 },
        { time: '17:00', wait: 20, patients: 25 },
      ]);

      setDepartmentData([
        { name: 'Cardiology', patients: 45, utilization: 92, satisfaction: 4.8 },
        { name: 'Neurology', patients: 32, utilization: 85, satisfaction: 4.6 },
        { name: 'Orthopedics', patients: 38, utilization: 90, satisfaction: 4.7 },
        { name: 'Pediatrics', patients: 28, utilization: 82, satisfaction: 4.5 },
        { name: 'Emergency', patients: 23, utilization: 95, satisfaction: 4.3 },
        { name: 'Dermatology', patients: 18, utilization: 78, satisfaction: 4.4 },
      ]);

      setDoctorPerformance([
        { name: 'Dr. Smith', patients: 25, satisfaction: 4.9, efficiency: 95 },
        { name: 'Dr. Chen', patients: 20, satisfaction: 4.8, efficiency: 92 },
        { name: 'Dr. Rodriguez', patients: 28, satisfaction: 4.7, efficiency: 88 },
        { name: 'Dr. Wilson', patients: 22, satisfaction: 4.6, efficiency: 85 },
        { name: 'Dr. Brown', patients: 18, satisfaction: 4.5, efficiency: 82 },
      ]);

      setPatientSatisfaction([
        { month: 'Jan', rating: 4.2 },
        { month: 'Feb', rating: 4.3 },
        { month: 'Mar', rating: 4.4 },
        { month: 'Apr', rating: 4.5 },
        { month: 'May', rating: 4.6 },
        { month: 'Jun', rating: 4.7 },
        { month: 'Jul', rating: 4.6 },
      ]);

      setAppointmentTrends([
        { day: 'Mon', appointments: 45 },
        { day: 'Tue', appointments: 52 },
        { day: 'Wed', appointments: 48 },
        { day: 'Thu', appointments: 55 },
        { day: 'Fri', appointments: 50 },
        { day: 'Sat', appointments: 30 },
        { day: 'Sun', appointments: 15 },
      ]);

      setLoading(false);
    }, 1500);
  };

  const COLORS = ['#1976d2', '#2e7d32', '#ed6c02', '#dc004e', '#9c27b0', '#00bcd4'];

  if (loading) {
    return (
      <Box sx={{ p: 3, display: 'flex', justifyContent: 'center', alignItems: 'center', height: '50vh' }}>
        <Box sx={{ textAlign: 'center' }}>
          <div className="spinner" />
          <Typography sx={{ mt: 2 }}>Loading analytics...</Typography>
        </Box>
      </Box>
    );
  }

  return (
    <Box sx={{ p: 3, animation: 'fadeInUp 0.5s ease-out' }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Box>
          <Typography variant="h4" fontWeight={700}>
            Analytics Dashboard
          </Typography>
          <Typography variant="body2" color="textSecondary">
            Comprehensive hospital performance metrics
          </Typography>
        </Box>
        <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
          <FormControl size="small" sx={{ minWidth: 120 }}>
            <InputLabel>Time Range</InputLabel>
            <Select
              value={timeRange}
              onChange={(e) => setTimeRange(e.target.value)}
              label="Time Range"
            >
              <MenuItem value="today">Today</MenuItem>
              <MenuItem value="week">This Week</MenuItem>
              <MenuItem value="month">This Month</MenuItem>
              <MenuItem value="quarter">This Quarter</MenuItem>
            </Select>
          </FormControl>
          <IconButton onClick={fetchAnalytics}>
            <Refresh />
          </IconButton>
          <Button variant="contained" startIcon={<Download />}>
            Export Report
          </Button>
        </Box>
      </Box>

      {/* Key Metrics */}
      <Grid container spacing={3} sx={{ mb: 3 }}>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Box>
                  <Typography variant="caption" color="textSecondary">Total Patients</Typography>
                  <Typography variant="h4" fontWeight={700}>{metrics.totalPatients}</Typography>
                  <Box sx={{ display: 'flex', alignItems: 'center', mt: 0.5 }}>
                    <TrendingUp sx={{ fontSize: 16, color: 'success.main' }} />
                    <Typography variant="caption" color="success.main">
                      +12% vs last week
                    </Typography>
                  </Box>
                </Box>
                <People sx={{ fontSize: 40, color: 'primary.main' }} />
              </Box>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Box>
                  <Typography variant="caption" color="textSecondary">Appointments</Typography>
                  <Typography variant="h4" fontWeight={700}>{metrics.totalAppointments}</Typography>
                  <Box sx={{ display: 'flex', alignItems: 'center', mt: 0.5 }}>
                    <TrendingUp sx={{ fontSize: 16, color: 'success.main' }} />
                    <Typography variant="caption" color="success.main">
                      +8% vs last week
                    </Typography>
                  </Box>
                </Box>
                <CalendarToday sx={{ fontSize: 40, color: 'secondary.main' }} />
              </Box>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Box>
                  <Typography variant="caption" color="textSecondary">Avg. Wait Time</Typography>
                  <Typography variant="h4" fontWeight={700} color="warning.main">
                    {metrics.avgWaitTime} min
                  </Typography>
                  <Box sx={{ display: 'flex', alignItems: 'center', mt: 0.5 }}>
                    <TrendingDown sx={{ fontSize: 16, color: 'success.main' }} />
                    <Typography variant="caption" color="success.main">
                      -5% vs last week
                    </Typography>
                  </Box>
                </Box>
                <AccessTime sx={{ fontSize: 40, color: 'warning.main' }} />
              </Box>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Box>
                  <Typography variant="caption" color="textSecondary">Satisfaction</Typography>
                  <Typography variant="h4" fontWeight={700} color="success.main">
                    {metrics.patientSatisfaction}/5
                  </Typography>
                  <Box sx={{ display: 'flex', alignItems: 'center', mt: 0.5 }}>
                    <TrendingUp sx={{ fontSize: 16, color: 'success.main' }} />
                    <Typography variant="caption" color="success.main">
                      +0.2 vs last week
                    </Typography>
                  </Box>
                </Box>
                <Star sx={{ fontSize: 40, color: '#ffb300' }} />
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Charts */}
      <Grid container spacing={3}>
        {/* Wait Time Trend */}
        <Grid item xs={12} md={8}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                <Typography variant="h6" fontWeight={600}>
                  Wait Time & Patient Volume
                </Typography>
                <Chip label="Today" size="small" />
              </Box>
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={waitTimeData}>
                  <defs>
                    <linearGradient id="colorWait" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#1976d2" stopOpacity={0.8}/>
                      <stop offset="95%" stopColor="#1976d2" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="colorPatients" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#2e7d32" stopOpacity={0.8}/>
                      <stop offset="95%" stopColor="#2e7d32" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="time" />
                  <YAxis yAxisId="left" />
                  <YAxis yAxisId="right" orientation="right" />
                  <RechartsTooltip />
                  <Legend />
                  <Area
                    yAxisId="left"
                    type="monotone"
                    dataKey="wait"
                    stroke="#1976d2"
                    fillOpacity={1}
                    fill="url(#colorWait)"
                    name="Wait Time (min)"
                  />
                  <Area
                    yAxisId="right"
                    type="monotone"
                    dataKey="patients"
                    stroke="#2e7d32"
                    fillOpacity={1}
                    fill="url(#colorPatients)"
                    name="Patients"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Grid>

        {/* Department Utilization */}
        <Grid item xs={12} md={4}>
          <Card>
            <CardContent>
              <Typography variant="h6" fontWeight={600} gutterBottom>
                Department Utilization
              </Typography>
              <ResponsiveContainer width="100%" height={300}>
                <RePieChart>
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
                  <RechartsTooltip />
                </RePieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Grid>

        {/* Doctor Performance */}
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" fontWeight={600} gutterBottom>
                Doctor Performance
              </Typography>
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={doctorPerformance}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <RechartsTooltip />
                  <Legend />
                  <Bar dataKey="patients" fill="#1976d2" name="Patients" />
                  <Bar dataKey="satisfaction" fill="#ffb300" name="Satisfaction" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Grid>

        {/* Patient Satisfaction Trend */}
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" fontWeight={600} gutterBottom>
                Patient Satisfaction Trend
              </Typography>
              <ResponsiveContainer width="100%" height={250}>
                <LineChart data={patientSatisfaction}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis domain={[3, 5]} />
                  <RechartsTooltip />
                  <Line
                    type="monotone"
                    dataKey="rating"
                    stroke="#9c27b0"
                    strokeWidth={2}
                    dot={{ fill: '#9c27b0' }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Grid>

        {/* Appointment Trends */}
        <Grid item xs={12}>
          <Card>
            <CardContent>
              <Typography variant="h6" fontWeight={600} gutterBottom>
                Appointment Trends
              </Typography>
              <ResponsiveContainer width="100%" height={200}>
                <BarChart data={appointmentTrends}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="day" />
                  <YAxis />
                  <RechartsTooltip />
                  <Bar dataKey="appointments" fill="#ed6c02">
                    {appointmentTrends.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};

export default AnalyticsDashboard;