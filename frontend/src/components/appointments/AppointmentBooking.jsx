import React, { useState, useEffect } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Grid,
  TextField,
  Button,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Paper,
  Chip,
  Divider,
  Alert,
  Stepper,
  Step,
  StepLabel,
  List,
  ListItem,
  ListItemText,
  ListItemAvatar,
  Avatar,
  IconButton,
  LinearProgress,
} from '@mui/material';
import {
  CalendarToday,
  AccessTime,
  MedicalServices,
  Person,
  CheckCircle,
  ArrowForward,
  ArrowBack,
  Psychology,
  Star,
} from '@mui/icons-material';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { TimePicker } from '@mui/x-date-pickers/TimePicker';
import toast from 'react-hot-toast';

const steps = ['Select Doctor', 'Choose Time', 'Confirm & Book'];

const AppointmentBooking = () => {
  const [activeStep, setActiveStep] = useState(0);
  const [formData, setFormData] = useState({
    patientId: '',
    doctorId: '',
    date: new Date(),
    time: new Date(),
    duration: 30,
    reason: '',
    urgency: 'routine',
  });

  const [patients, setPatients] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [availableSlots, setAvailableSlots] = useState([]);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [aiRecommendations, setAiRecommendations] = useState([]);

  useEffect(() => {
    // Mock data
    setPatients([
      { id: 1, name: 'John Doe' },
      { id: 2, name: 'Jane Smith' },
      { id: 3, name: 'Bob Johnson' },
    ]);

    setDoctors([
      { id: 1, name: 'Dr. Sarah Smith', specialty: 'Cardiology', rating: 4.8, experience: 12 },
      { id: 2, name: 'Dr. Michael Chen', specialty: 'Neurology', rating: 4.9, experience: 15 },
      { id: 3, name: 'Dr. Emily Rodriguez', specialty: 'Orthopedics', rating: 4.7, experience: 10 },
    ]);

    setAiRecommendations([
      { doctorId: 1, score: 95, reason: 'Best match for your condition' },
      { doctorId: 2, score: 88, reason: 'Excellent patient reviews' },
    ]);
  }, []);

  useEffect(() => {
    if (selectedDoctor && formData.date) {
      // Simulate fetching available slots
      const slots = [];
      const startHour = 9;
      const endHour = 17;
      for (let hour = startHour; hour < endHour; hour++) {
        for (let minute = 0; minute < 60; minute += 30) {
          const time = new Date(formData.date);
          time.setHours(hour, minute, 0);
          const available = Math.random() > 0.3;
          slots.push({
            time,
            available,
            formatted: time.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
          });
        }
      }
      setAvailableSlots(slots.filter(s => s.available));
    }
  }, [selectedDoctor, formData.date]);

  const handleDoctorSelect = (doctor) => {
    setSelectedDoctor(doctor);
    setFormData({ ...formData, doctorId: doctor.id });
  };

  const handleSlotSelect = (slot) => {
    setSelectedSlot(slot);
    setFormData({ ...formData, time: slot.time });
  };

  const handleNext = () => {
    if (activeStep === 0 && !selectedDoctor) {
      toast.error('Please select a doctor');
      return;
    }
    if (activeStep === 1 && !selectedSlot) {
      toast.error('Please select a time slot');
      return;
    }
    if (activeStep === 2) {
      handleBookAppointment();
    } else {
      setActiveStep((prev) => prev + 1);
    }
  };

  const handleBack = () => {
    setActiveStep((prev) => prev - 1);
  };

  const handleBookAppointment = () => {
    toast.loading('Booking appointment...');
    setTimeout(() => {
      toast.dismiss();
      toast.success('Appointment booked successfully!');
    }, 1500);
  };

  const getStepContent = (step) => {
    switch (step) {
      case 0:
        return (
          <Grid container spacing={3}>
            <Grid item xs={12}>
              <FormControl fullWidth>
                <InputLabel>Select Patient</InputLabel>
                <Select
                  value={formData.patientId}
                  onChange={(e) => setFormData({ ...formData, patientId: e.target.value })}
                  label="Select Patient"
                >
                  {patients.map((patient) => (
                    <MenuItem key={patient.id} value={patient.id}>
                      {patient.name}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12}>
              <Typography variant="h6" gutterBottom sx={{ mt: 2 }}>
                AI Doctor Recommendations
              </Typography>
              <Grid container spacing={2}>
                {aiRecommendations.map((rec) => {
                  const doctor = doctors.find(d => d.id === rec.doctorId);
                  if (!doctor) return null;
                  return (
                    <Grid item xs={12} md={6} key={rec.doctorId}>
                      <Paper
                        sx={{
                          p: 2,
                          cursor: 'pointer',
                          border: selectedDoctor?.id === doctor.id ? '2px solid #1976d2' : '1px solid #e0e0e0',
                          bgcolor: selectedDoctor?.id === doctor.id ? '#e3f2fd' : 'white',
                          transition: 'all 0.3s ease',
                          '&:hover': {
                            boxShadow: 3,
                            transform: 'translateY(-2px)',
                          },
                        }}
                        onClick={() => handleDoctorSelect(doctor)}
                      >
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                          <Avatar sx={{ bgcolor: 'primary.main', width: 56, height: 56 }}>
                            <MedicalServices />
                          </Avatar>
                          <Box sx={{ flex: 1 }}>
                            <Typography variant="subtitle1" fontWeight={600}>
                              {doctor.name}
                            </Typography>
                            <Typography variant="body2" color="textSecondary">
                              {doctor.specialty}
                            </Typography>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mt: 0.5 }}>
                              <Star sx={{ fontSize: 16, color: '#ffb300' }} />
                              <Typography variant="body2">{doctor.rating}</Typography>
                              <Typography variant="caption" color="textSecondary">
                                • {doctor.experience} years experience
                              </Typography>
                            </Box>
                          </Box>
                          <Chip
                            label={`${rec.score}% match`}
                            color="success"
                            size="small"
                            icon={<Psychology />}
                          />
                        </Box>
                        <Typography variant="caption" color="textSecondary" sx={{ mt: 1, display: 'block' }}>
                          {rec.reason}
                        </Typography>
                      </Paper>
                    </Grid>
                  );
                })}
              </Grid>
            </Grid>
            <Grid item xs={12}>
              <Divider sx={{ my: 2 }} />
              <Typography variant="h6" gutterBottom>
                All Doctors
              </Typography>
              <Grid container spacing={2}>
                {doctors.map((doctor) => (
                  <Grid item xs={12} sm={6} md={4} key={doctor.id}>
                    <Paper
                      sx={{
                        p: 2,
                        cursor: 'pointer',
                        border: selectedDoctor?.id === doctor.id ? '2px solid #1976d2' : '1px solid #e0e0e0',
                        bgcolor: selectedDoctor?.id === doctor.id ? '#e3f2fd' : 'white',
                        transition: 'all 0.3s ease',
                        '&:hover': {
                          boxShadow: 2,
                        },
                      }}
                      onClick={() => handleDoctorSelect(doctor)}
                    >
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <Avatar sx={{ bgcolor: 'secondary.main' }}>
                          {doctor.name.split(' ').map(n => n[0]).join('')}
                        </Avatar>
                        <Box>
                          <Typography variant="subtitle2" fontWeight={600}>
                            {doctor.name}
                          </Typography>
                          <Typography variant="caption" color="textSecondary">
                            {doctor.specialty}
                          </Typography>
                        </Box>
                      </Box>
                    </Paper>
                  </Grid>
                ))}
              </Grid>
            </Grid>
          </Grid>
        );

      case 1:
        return (
          <Grid container spacing={3}>
            <Grid item xs={12} md={6}>
              <Box sx={{ mb: 3 }}>
                <Typography variant="subtitle2" gutterBottom>
                  Selected Doctor
                </Typography>
                <Paper sx={{ p: 2, bgcolor: '#e3f2fd' }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                    <Avatar>{selectedDoctor?.name.split(' ').map(n => n[0]).join('')}</Avatar>
                    <Box>
                      <Typography fontWeight={600}>{selectedDoctor?.name}</Typography>
                      <Typography variant="caption" color="textSecondary">
                        {selectedDoctor?.specialty}
                      </Typography>
                    </Box>
                  </Box>
                </Paper>
              </Box>
              <TextField
                fullWidth
                type="date"
                label="Select Date"
                value={formData.date.toISOString().split('T')[0]}
                onChange={(e) => {
                  const newDate = new Date(e.target.value);
                  setFormData({ ...formData, date: newDate });
                }}
                InputLabelProps={{ shrink: true }}
                sx={{ mb: 3 }}
              />
              <FormControl fullWidth>
                <InputLabel>Appointment Duration</InputLabel>
                <Select
                  value={formData.duration}
                  onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
                  label="Appointment Duration"
                >
                  <MenuItem value={15}>15 minutes</MenuItem>
                  <MenuItem value={30}>30 minutes</MenuItem>
                  <MenuItem value={45}>45 minutes</MenuItem>
                  <MenuItem value={60}>60 minutes</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} md={6}>
              <Typography variant="subtitle2" gutterBottom>
                Available Time Slots
              </Typography>
              <Paper sx={{ p: 2, maxHeight: 400, overflow: 'auto' }}>
                {availableSlots.length === 0 ? (
                  <Box sx={{ textAlign: 'center', py: 4 }}>
                    <AccessTime sx={{ fontSize: 48, color: 'text.secondary' }} />
                    <Typography color="textSecondary">
                      No available slots for this date
                    </Typography>
                  </Box>
                ) : (
                  <Grid container spacing={1}>
                    {availableSlots.map((slot, index) => (
                      <Grid item xs={4} sm={3} key={index}>
                        <Button
                          variant={selectedSlot === slot ? 'contained' : 'outlined'}
                          fullWidth
                          sx={{
                            py: 1,
                            borderRadius: 2,
                            textTransform: 'none',
                            ...(selectedSlot === slot && {
                              bgcolor: 'primary.main',
                              color: 'white',
                            }),
                          }}
                          onClick={() => handleSlotSelect(slot)}
                        >
                          {slot.formatted}
                        </Button>
                      </Grid>
                    ))}
                  </Grid>
                )}
              </Paper>
            </Grid>
          </Grid>
        );

      case 2:
        return (
          <Grid container spacing={3}>
            <Grid item xs={12}>
              <Alert severity="success" icon={<CheckCircle />} sx={{ mb: 3 }}>
                Please review the appointment details before confirming
              </Alert>
            </Grid>
            <Grid item xs={12} md={6}>
              <Paper sx={{ p: 3 }}>
                <Typography variant="subtitle1" fontWeight={600} gutterBottom>
                  Appointment Details
                </Typography>
                <Box sx={{ mt: 2 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
                    <Person color="primary" />
                    <Box>
                      <Typography variant="caption" color="textSecondary">
                        Patient
                      </Typography>
                      <Typography>
                        {patients.find(p => p.id === formData.patientId)?.name || 'Not selected'}
                      </Typography>
                    </Box>
                  </Box>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
                    <MedicalServices color="primary" />
                    <Box>
                      <Typography variant="caption" color="textSecondary">
                        Doctor
                      </Typography>
                      <Typography>{selectedDoctor?.name}</Typography>
                      <Typography variant="caption" color="textSecondary">
                        {selectedDoctor?.specialty}
                      </Typography>
                    </Box>
                  </Box>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
                    <CalendarToday color="primary" />
                    <Box>
                      <Typography variant="caption" color="textSecondary">
                        Date
                      </Typography>
                      <Typography>
                        {formData.date.toLocaleDateString('en-US', { 
                          weekday: 'long', 
                          year: 'numeric', 
                          month: 'long', 
                          day: 'numeric' 
                        })}
                      </Typography>
                    </Box>
                  </Box>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                    <AccessTime color="primary" />
                    <Box>
                      <Typography variant="caption" color="textSecondary">
                        Time
                      </Typography>
                      <Typography>
                        {selectedSlot?.formatted}
                      </Typography>
                    </Box>
                  </Box>
                </Box>
              </Paper>
            </Grid>
            <Grid item xs={12} md={6}>
              <Paper sx={{ p: 3 }}>
                <Typography variant="subtitle1" fontWeight={600} gutterBottom>
                  Additional Information
                </Typography>
                <TextField
                  fullWidth
                  multiline
                  rows={4}
                  label="Reason for Visit"
                  value={formData.reason}
                  onChange={(e) => setFormData({ ...formData, reason: e.target.value })}
                  placeholder="Please describe the reason for this appointment..."
                  sx={{ mt: 2 }}
                />
                <FormControl fullWidth sx={{ mt: 2 }}>
                  <InputLabel>Urgency Level</InputLabel>
                  <Select
                    value={formData.urgency}
                    onChange={(e) => setFormData({ ...formData, urgency: e.target.value })}
                    label="Urgency Level"
                  >
                    <MenuItem value="routine">Routine</MenuItem>
                    <MenuItem value="urgent">Urgent</MenuItem>
                    <MenuItem value="emergency">Emergency</MenuItem>
                  </Select>
                </FormControl>
              </Paper>
            </Grid>
          </Grid>
        );

      default:
        return null;
    }
  };

  return (
    <Box sx={{ p: 3, animation: 'fadeInUp 0.5s ease-out' }}>
      <Card>
        <CardContent sx={{ p: 4 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
            <CalendarToday sx={{ fontSize: 32, color: 'primary.main' }} />
            <Box>
              <Typography variant="h4" fontWeight={700}>
                Book Appointment
              </Typography>
              <Typography variant="body2" color="textSecondary">
                Schedule a new appointment with AI-powered recommendations
              </Typography>
            </Box>
          </Box>

          <Stepper activeStep={activeStep} sx={{ mb: 4 }}>
            {steps.map((label) => (
              <Step key={label}>
                <StepLabel>{label}</StepLabel>
              </Step>
            ))}
          </Stepper>

          <Box sx={{ mt: 2 }}>
            {getStepContent(activeStep)}
          </Box>

          <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 4 }}>
            <Button
              disabled={activeStep === 0}
              onClick={handleBack}
              startIcon={<ArrowBack />}
              variant="outlined"
            >
              Back
            </Button>
            <Button
              variant="contained"
              onClick={handleNext}
              endIcon={activeStep === steps.length - 1 ? <CheckCircle /> : <ArrowForward />}
              color={activeStep === steps.length - 1 ? 'success' : 'primary'}
            >
              {activeStep === steps.length - 1 ? 'Book Appointment' : 'Next'}
            </Button>
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
};

export default AppointmentBooking;