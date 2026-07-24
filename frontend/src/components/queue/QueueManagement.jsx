import React, { useState, useEffect } from 'react';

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
  IconButton,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Alert,
  LinearProgress,
  Badge,
} from '@mui/material';


import {
  Person,
  AccessTime,
  MedicalServices,
  CheckCircle,
  Cancel,
  Warning,
  LocalHospital,
  Assignment,
  Refresh,
  Add,
} from '@mui/icons-material';
import { useWebSocket } from '../../services/websocket';
import toast from 'react-hot-toast';

const QueueManagement = () => {
  const [queue, setQueue] = useState([]);
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [assignDialogOpen, setAssignDialogOpen] = useState(false);
  const [selectedDoctor, setSelectedDoctor] = useState('');
  const [doctors, setDoctors] = useState([]);
  const [stats, setStats] = useState({
    waiting: 0,
    inConsultation: 0,
    completed: 0,
    avgWaitTime: 0,
  });

  const { sendMessage, lastMessage } = useWebSocket();

  useEffect(() => {
    // Mock queue data
    const generateQueue = () => {
      const statuses = ['waiting', 'in-consultation', 'completed'];
      const names = ['John Doe', 'Jane Smith', 'Bob Johnson', 'Alice Brown', 'Charlie Wilson'];
      const priorities = [8, 5, 10, 3, 6];
      
      return names.map((name, index) => ({
        id: index + 1,
        name,
        priority: priorities[index],
        waitTime: Math.floor(Math.random() * 30) + 5,
        status: statuses[index % 3],
        token: `A${String(index + 1).padStart(3, '0')}`,
        department: ['Cardiology', 'Neurology', 'Orthopedics', 'Pediatrics', 'Emergency'][index % 5],
        symptoms: ['Chest pain', 'Headache', 'Back pain', 'Fever', 'Fracture'][index % 5],
      }));
    };

    setQueue(generateQueue());

    // Mock doctors
    setDoctors([
      { id: 1, name: 'Dr. Sarah Smith', specialty: 'Cardiology' },
      { id: 2, name: 'Dr. Michael Chen', specialty: 'Neurology' },
      { id: 3, name: 'Dr. Emily Rodriguez', specialty: 'Orthopedics' },
    ]);

    // Update stats
    updateStats(generateQueue());
  }, []);

  const updateStats = (queueData) => {
    const waiting = queueData.filter(q => q.status === 'waiting').length;
    const inConsultation = queueData.filter(q => q.status === 'in-consultation').length;
    const completed = queueData.filter(q => q.status === 'completed').length;
    const avgWait = Math.floor(queueData.reduce((acc, q) => acc + q.waitTime, 0) / queueData.length || 0);

    setStats({
      waiting,
      inConsultation,
      completed,
      avgWaitTime: avgWait,
    });
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'waiting': return 'warning';
      case 'in-consultation': return 'info';
      case 'completed': return 'success';
      default: return 'default';
    }
  };

  const getPriorityLabel = (priority) => {
    if (priority >= 8) return { label: 'Critical', color: 'error' };
    if (priority >= 5) return { label: 'High', color: 'warning' };
    return { label: 'Normal', color: 'info' };
  };

  const handleCallPatient = (patient) => {
    toast.success(`Calling ${patient.name} - Token ${patient.token}`);
    // Update status
    setQueue(queue.map(p => 
      p.id === patient.id ? { ...p, status: 'in-consultation' } : p
    ));
  };

  const handleCompletePatient = (patient) => {
    toast.success(`Consultation completed for ${patient.name}`);
    setQueue(queue.map(p => 
      p.id === patient.id ? { ...p, status: 'completed' } : p
    ));
  };

  const handleAssignDoctor = (patient) => {
    setSelectedPatient(patient);
    setAssignDialogOpen(true);
  };

  const handleAssignConfirm = () => {
    if (!selectedDoctor) {
      toast.error('Please select a doctor');
      return;
    }
    toast.success(`Assigned ${selectedPatient.name} to ${doctors.find(d => d.id === selectedDoctor)?.name}`);
    setAssignDialogOpen(false);
    setSelectedDoctor('');
  };

  const handleEmergencyOverride = (patient) => {
    toast.error(`🚨 Emergency override activated for ${patient.name}`);
    setQueue(queue.map(p => 
      p.id === patient.id ? { ...p, priority: 10, status: 'waiting' } : p
    ));
  };

  return (
    <Box sx={{ p: 3, animation: 'fadeInUp 0.5s ease-out' }}>
      <Grid container spacing={3}>
        {/* Stats */}
        <Grid item xs={12}>
          <Grid container spacing={2}>
            <Grid item xs={12} sm={6} md={3}>
              <Paper sx={{ p: 2, bgcolor: '#fff3e0' }}>
                <Typography variant="caption" color="textSecondary">Waiting</Typography>
                <Typography variant="h4" fontWeight={700} color="warning.main">
                  {stats.waiting}
                </Typography>
              </Paper>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Paper sx={{ p: 2, bgcolor: '#e3f2fd' }}>
                <Typography variant="caption" color="textSecondary">In Consultation</Typography>
                <Typography variant="h4" fontWeight={700} color="info.main">
                  {stats.inConsultation}
                </Typography>
              </Paper>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Paper sx={{ p: 2, bgcolor: '#e8f5e9' }}>
                <Typography variant="caption" color="textSecondary">Completed</Typography>
                <Typography variant="h4" fontWeight={700} color="success.main">
                  {stats.completed}
                </Typography>
              </Paper>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Paper sx={{ p: 2, bgcolor: '#f5f5f5' }}>
                <Typography variant="caption" color="textSecondary">Avg. Wait Time</Typography>
                <Typography variant="h4" fontWeight={700}>
                  {stats.avgWaitTime} min
                </Typography>
              </Paper>
            </Grid>
          </Grid>
        </Grid>

        {/* Queue List */}
        <Grid item xs={12}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                <Box>
                  <Typography variant="h5" fontWeight={600}>
                    Patient Queue
                  </Typography>
                  <Typography variant="caption" color="textSecondary">
                    Real-time queue management
                  </Typography>
                </Box>
                <Box>
                  <IconButton>
                    <Refresh />
                  </IconButton>
                  <Button variant="contained" startIcon={<Add />}>
                    Add Patient
                  </Button>
                </Box>
              </Box>

              <List>
                {queue.map((patient) => {
                  const priority = getPriorityLabel(patient.priority);
                  return (
                    <ListItem
                      key={patient.id}
                      sx={{
                        mb: 1,
                        bgcolor: patient.status === 'waiting' ? '#f8f9fa' : 
                                 patient.status === 'in-consultation' ? '#e3f2fd' : '#e8f5e9',
                        borderRadius: 2,
                        border: '1px solid #e0e0e0',
                        '&:hover': { boxShadow: 2 },
                      }}
                      secondaryAction={
                        <Box sx={{ display: 'flex', gap: 1 }}>
                          {patient.status === 'waiting' && (
                            <>
                              <Button
                                size="small"
                                variant="contained"
                                color="primary"
                                startIcon={<Assignment />}
                                onClick={() => handleCallPatient(patient)}
                              >
                                Call
                              </Button>
                              <Button
                                size="small"
                                variant="outlined"
                                color="error"
                                startIcon={<LocalHospital />}
                                onClick={() => handleEmergencyOverride(patient)}
                              >
                                Emergency
                              </Button>
                            </>
                          )}
                          {patient.status === 'in-consultation' && (
                            <Button
                              size="small"
                              variant="contained"
                              color="success"
                              startIcon={<CheckCircle />}
                              onClick={() => handleCompletePatient(patient)}
                            >
                              Complete
                            </Button>
                          )}
                          <IconButton size="small" onClick={() => handleAssignDoctor(patient)}>
                            <MedicalServices />
                          </IconButton>
                          <IconButton size="small" color="error">
                            <Cancel />
                          </IconButton>
                        </Box>
                      }
                    >
                      <ListItemAvatar>
                        <Badge
                          color={patient.priority >= 8 ? 'error' : 'primary'}
                          variant="dot"
                          anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
                        >
                          <Avatar sx={{ bgcolor: patient.priority >= 8 ? 'error.main' : 'primary.main' }}>
                            {patient.name[0]}
                          </Avatar>
                        </Badge>
                      </ListItemAvatar>
                      <ListItemText
                        primary={
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                            <Typography fontWeight={600}>{patient.name}</Typography>
                            <Chip
                              label={priority.label}
                              size="small"
                              color={priority.color}
                              sx={{ height: 20 }}
                            />
                            <Chip
                              label={patient.status}
                              size="small"
                              color={getStatusColor(patient.status)}
                              sx={{ height: 20 }}
                            />
                          </Box>
                        }
                        secondary={
                          <Box sx={{ display: 'flex', gap: 3, mt: 0.5 }}>
                            <Box sx={{ display: 'flex', alignItems: 'center' }}>
                              <AccessTime sx={{ fontSize: 14, mr: 0.5, color: 'text.secondary' }} />
                              <Typography variant="caption">Wait: {patient.waitTime} min</Typography>
                            </Box>
                            <Typography variant="caption" color="textSecondary">
                              Token: {patient.token}
                            </Typography>
                            <Typography variant="caption" color="textSecondary">
                              Dept: {patient.department}
                            </Typography>
                            <Typography variant="caption" color="textSecondary">
                              Symptoms: {patient.symptoms}
                            </Typography>
                          </Box>
                        }
                      />
                    </ListItem>
                  );
                })}
              </List>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Assign Doctor Dialog */}
      <Dialog open={assignDialogOpen} onClose={() => setAssignDialogOpen(false)}>
        <DialogTitle>Assign Doctor</DialogTitle>
        <DialogContent>
          <Typography gutterBottom>
            Assign a doctor to {selectedPatient?.name}
          </Typography>
          <FormControl fullWidth sx={{ mt: 2 }}>
            <InputLabel>Select Doctor</InputLabel>
            <Select
              value={selectedDoctor}
              onChange={(e) => setSelectedDoctor(e.target.value)}
              label="Select Doctor"
            >
              {doctors.map((doctor) => (
                <MenuItem key={doctor.id} value={doctor.id}>
                  {doctor.name} - {doctor.specialty}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setAssignDialogOpen(false)}>Cancel</Button>
          <Button onClick={handleAssignConfirm} variant="contained">
            Assign
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default QueueManagement;