import React, { useState, useEffect } from 'react';

import {
  Box,
  Card,
  CardContent,
  Typography,
  Grid,
  Avatar,
  Chip,
  Divider,
  Paper,
  Button,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  IconButton,
  Tab,
  Tabs,
} from '@mui/material';

import {
  Timeline,
  TimelineItem,
  TimelineSeparator,
  TimelineConnector,
  TimelineContent,
  TimelineDot,
  TimelineOppositeContent,
} from '@mui/lab';


import {
  Person,
  Phone,
  Email,
  LocationOn,
  CalendarToday,
  MedicalServices,
  History,
  Assignment,
  Star,
  Edit,
  ArrowBack,
  AccessTime,
  CheckCircle,
  Warning,
} from '@mui/icons-material'
import { useNavigate, useParams } from 'react-router-dom';
import toast from 'react-hot-toast';

const PatientDetails = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const [patient, setPatient] = useState(null);
  const [activeTab, setActiveTab] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate fetching patient data
    setTimeout(() => {
      setPatient({
        id: id || 'PAT-0001',
        firstName: 'John',
        lastName: 'Doe',
        age: 45,
        gender: 'Male',
        dateOfBirth: '1979-06-15',
        phone: '+1 (555) 123-4567',
        email: 'john.doe@email.com',
        address: '123 Main St, New York, NY 10001',
        bloodType: 'A+',
        allergies: ['Penicillin', 'Peanuts'],
        chronicConditions: ['Hypertension', 'Type 2 Diabetes'],
        medications: ['Metformin 500mg', 'Lisinopril 10mg'],
        priorityScore: 8,
        status: 'active',
        condition: 'Cardiovascular Disease',
        lastVisit: '2024-01-15',
        nextAppointment: '2024-02-20',
        medicalHistory: [
          { date: '2024-01-15', diagnosis: 'Chest Pain', doctor: 'Dr. Sarah Smith' },
          { date: '2023-12-10', diagnosis: 'High Blood Pressure', doctor: 'Dr. Michael Chen' },
          { date: '2023-11-05', diagnosis: 'Diabetes Checkup', doctor: 'Dr. Emily Rodriguez' },
        ],
        upcomingAppointments: [
          { date: '2024-02-20', time: '10:30 AM', doctor: 'Dr. Sarah Smith', type: 'Follow-up' },
          { date: '2024-03-15', time: '2:00 PM', doctor: 'Dr. Michael Chen', type: 'Consultation' },
        ],
        vitals: {
          bloodPressure: '120/80',
          heartRate: 72,
          temperature: 98.6,
          oxygenSaturation: 98,
        },
      });
      setLoading(false);
    }, 1000);
  }, [id]);

  if (loading) {
    return (
      <Box sx={{ p: 3, display: 'flex', justifyContent: 'center', alignItems: 'center', height: '50vh' }}>
        <Box sx={{ textAlign: 'center' }}>
          <div className="spinner" />
          <Typography sx={{ mt: 2 }}>Loading patient details...</Typography>
        </Box>
      </Box>
    );
  }

  if (!patient) {
    return (
      <Box sx={{ p: 3 }}>
        <Typography variant="h5" color="error">Patient not found</Typography>
        <Button onClick={() => navigate('/patients/list')}>Back to List</Button>
      </Box>
    );
  }

  return (
    <Box sx={{ p: 3, animation: 'fadeInUp 0.5s ease-out' }}>
      <Button
        startIcon={<ArrowBack />}
        onClick={() => navigate('/patients/list')}
        sx={{ mb: 3 }}
      >
        Back to Patients
      </Button>

      <Grid container spacing={3}>
        {/* Patient Profile Header */}
        <Grid item xs={12}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 3, flexWrap: 'wrap' }}>
                <Avatar
                  sx={{
                    width: 100,
                    height: 100,
                    bgcolor: 'primary.main',
                    fontSize: 40,
                  }}
                >
                  {patient.firstName[0]}{patient.lastName[0]}
                </Avatar>
                <Box sx={{ flex: 1 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, flexWrap: 'wrap' }}>
                    <Typography variant="h4" fontWeight={700}>
                      {patient.firstName} {patient.lastName}
                    </Typography>
                    <Chip
                      label={`Priority ${patient.priorityScore}`}
                      color={patient.priorityScore >= 8 ? 'error' : 'primary'}
                    />
                    <Chip
                      label={patient.status}
                      color={patient.status === 'active' ? 'success' : 'default'}
                    />
                  </Box>
                  <Box sx={{ display: 'flex', gap: 3, mt: 1, flexWrap: 'wrap' }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                      <Person sx={{ fontSize: 16, color: 'text.secondary' }} />
                      <Typography variant="body2">
                        {patient.age} years • {patient.gender}
                      </Typography>
                    </Box>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                      <CalendarToday sx={{ fontSize: 16, color: 'text.secondary' }} />
                      <Typography variant="body2">DOB: {patient.dateOfBirth}</Typography>
                    </Box>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                      <MedicalServices sx={{ fontSize: 16, color: 'text.secondary' }} />
                      <Typography variant="body2">ID: {patient.id}</Typography>
                    </Box>
                  </Box>
                </Box>
                <Box>
                  <Button
                    variant="contained"
                    startIcon={<Edit />}
                    onClick={() => toast.success('Edit feature coming soon')}
                  >
                    Edit Profile
                  </Button>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* Contact Information */}
        <Grid item xs={12} md={4}>
          <Card>
            <CardContent>
              <Typography variant="h6" fontWeight={600} gutterBottom>
                Contact Information
              </Typography>
              <List dense>
                <ListItem>
                  <ListItemIcon><Phone fontSize="small" /></ListItemIcon>
                  <ListItemText primary="Phone" secondary={patient.phone} />
                </ListItem>
                <ListItem>
                  <ListItemIcon><Email fontSize="small" /></ListItemIcon>
                  <ListItemText primary="Email" secondary={patient.email} />
                </ListItem>
                <ListItem>
                  <ListItemIcon><LocationOn fontSize="small" /></ListItemIcon>
                  <ListItemText primary="Address" secondary={patient.address} />
                </ListItem>
              </List>
              <Divider sx={{ my: 2 }} />
              <Typography variant="subtitle2" gutterBottom>
                Medical Information
              </Typography>
              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mt: 1 }}>
                <Chip label={`Blood Type: ${patient.bloodType}`} size="small" />
                {patient.allergies.map((allergy, index) => (
                  <Chip
                    key={index}
                    label={`⚠️ ${allergy}`}
                    size="small"
                    color="warning"
                  />
                ))}
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* Vitals */}
        <Grid item xs={12} md={4}>
          <Card>
            <CardContent>
              <Typography variant="h6" fontWeight={600} gutterBottom>
                Vital Signs
              </Typography>
              <Grid container spacing={2}>
                <Grid item xs={6}>
                  <Paper sx={{ p: 2, textAlign: 'center', bgcolor: '#e3f2fd' }}>
                    <Typography variant="caption" color="textSecondary">
                      Blood Pressure
                    </Typography>
                    <Typography variant="h6" fontWeight={600}>
                      {patient.vitals.bloodPressure}
                    </Typography>
                  </Paper>
                </Grid>
                <Grid item xs={6}>
                  <Paper sx={{ p: 2, textAlign: 'center', bgcolor: '#e8f5e9' }}>
                    <Typography variant="caption" color="textSecondary">
                      Heart Rate
                    </Typography>
                    <Typography variant="h6" fontWeight={600}>
                      {patient.vitals.heartRate} bpm
                    </Typography>
                  </Paper>
                </Grid>
                <Grid item xs={6}>
                  <Paper sx={{ p: 2, textAlign: 'center', bgcolor: '#fff3e0' }}>
                    <Typography variant="caption" color="textSecondary">
                      Temperature
                    </Typography>
                    <Typography variant="h6" fontWeight={600}>
                      {patient.vitals.temperature}°F
                    </Typography>
                  </Paper>
                </Grid>
                <Grid item xs={6}>
                  <Paper sx={{ p: 2, textAlign: 'center', bgcolor: '#f3e5f5' }}>
                    <Typography variant="caption" color="textSecondary">
                      O2 Saturation
                    </Typography>
                    <Typography variant="h6" fontWeight={600}>
                      {patient.vitals.oxygenSaturation}%
                    </Typography>
                  </Paper>
                </Grid>
              </Grid>
            </CardContent>
          </Card>
        </Grid>

        {/* Medical History & Timeline */}
        <Grid item xs={12} md={4}>
          <Card>
            <CardContent>
              <Typography variant="h6" fontWeight={600} gutterBottom>
                Medical Summary
              </Typography>
              <Box sx={{ mb: 2 }}>
                <Typography variant="subtitle2" color="textSecondary">
                  Chronic Conditions
                </Typography>
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mt: 0.5 }}>
                  {patient.chronicConditions.map((condition, index) => (
                    <Chip key={index} label={condition} size="small" color="info" />
                  ))}
                </Box>
              </Box>
              <Box sx={{ mb: 2 }}>
                <Typography variant="subtitle2" color="textSecondary">
                  Current Medications
                </Typography>
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mt: 0.5 }}>
                  {patient.medications.map((med, index) => (
                    <Chip key={index} label={med} size="small" color="success" />
                  ))}
                </Box>
              </Box>
              <Divider sx={{ my: 2 }} />
              <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                <Box>
                  <Typography variant="caption" color="textSecondary">
                    Last Visit
                  </Typography>
                  <Typography variant="body2">{patient.lastVisit}</Typography>
                </Box>
                <Box>
                  <Typography variant="caption" color="textSecondary">
                    Next Appointment
                  </Typography>
                  <Typography variant="body2" color="primary">
                    {patient.nextAppointment}
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* Tabs for More Details */}
        <Grid item xs={12}>
          <Card>
            <CardContent>
              <Tabs value={activeTab} onChange={(e, v) => setActiveTab(v)}>
                <Tab label="Medical History" icon={<History />} />
                <Tab label="Appointments" icon={<Assignment />} />
                <Tab label="Timeline" icon={<AccessTime />} />
              </Tabs>

              <Box sx={{ mt: 3 }}>
                {activeTab === 0 && (
                  <List>
                    {patient.medicalHistory.map((record, index) => (
                      <ListItem key={index} divider={index < patient.medicalHistory.length - 1}>
                        <ListItemText
                          primary={record.diagnosis}
                          secondary={
                            <>
                              <Typography variant="caption" display="block" color="textSecondary">
                                {record.date} - {record.doctor}
                              </Typography>
                            </>
                          }
                        />
                        <Chip label="View Details" size="small" />
                      </ListItem>
                    ))}
                  </List>
                )}

                {activeTab === 1 && (
                  <List>
                    {patient.upcomingAppointments.map((appointment, index) => (
                      <ListItem key={index} divider={index < patient.upcomingAppointments.length - 1}>
                        <ListItemText
                          primary={appointment.type}
                          secondary={
                            <>
                              <Typography variant="caption" display="block">
                                {appointment.date} at {appointment.time}
                              </Typography>
                              <Typography variant="caption" color="textSecondary">
                                {appointment.doctor}
                              </Typography>
                            </>
                          }
                        />
                        <Button size="small" variant="outlined">
                          Reschedule
                        </Button>
                      </ListItem>
                    ))}
                  </List>
                )}

                {activeTab === 2 && (
                  <Timeline position="alternate">
                    {patient.medicalHistory.map((record, index) => (
                      <TimelineItem key={index}>
                        <TimelineOppositeContent color="textSecondary">
                          {record.date}
                        </TimelineOppositeContent>
                        <TimelineSeparator>
                          <TimelineDot color={index === 0 ? 'primary' : 'grey'}>
                            {index === 0 ? <CheckCircle /> : <MedicalServices />}
                          </TimelineDot>
                          {index < patient.medicalHistory.length - 1 && <TimelineConnector />}
                        </TimelineSeparator>
                        <TimelineContent>
                          <Typography variant="subtitle2">{record.diagnosis}</Typography>
                          <Typography variant="caption" color="textSecondary">
                            {record.doctor}
                          </Typography>
                        </TimelineContent>
                      </TimelineItem>
                    ))}
                  </Timeline>
                )}
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};

export default PatientDetails;