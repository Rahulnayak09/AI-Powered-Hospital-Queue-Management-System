import React, { useState, useEffect } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Grid,
  Paper,
  Chip,
  IconButton,
  Button,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  TextField,
  Switch,
  FormControlLabel,
  List,
  ListItem,
  ListItemText,
  ListItemSecondaryAction,
  Divider,
  Alert,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  ToggleButton,
  ToggleButtonGroup,
} from '@mui/material';
import {
  AccessTime,
  Add,
  Delete,
  Edit,
  Save,
  Cancel,
  Event,
  Today,
  Schedule,
} from '@mui/icons-material';
import { format, addDays, startOfWeek, endOfWeek, eachDayOfInterval } from 'date-fns';
import toast from 'react-hot-toast';

const DoctorAvailability = () => {
  const [selectedDoctor, setSelectedDoctor] = useState('');
  const [doctors, setDoctors] = useState([]);
  const [availability, setAvailability] = useState({});
  const [selectedDay, setSelectedDay] = useState(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [timeSlot, setTimeSlot] = useState({ start: '', end: '' });
  const [weekDays, setWeekDays] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate fetching data
    setTimeout(() => {
      const mockDoctors = [
        { id: 1, name: 'Dr. Sarah Smith', specialty: 'Cardiology' },
        { id: 2, name: 'Dr. Michael Chen', specialty: 'Neurology' },
        { id: 3, name: 'Dr. Emily Rodriguez', specialty: 'Orthopedics' },
      ];
      setDoctors(mockDoctors);

      const mockAvailability = {
        1: {
          monday: [{ start: '09:00', end: '12:00' }, { start: '14:00', end: '17:00' }],
          tuesday: [{ start: '09:00', end: '12:00' }, { start: '14:00', end: '17:00' }],
          wednesday: [{ start: '09:00', end: '12:00' }],
          thursday: [{ start: '09:00', end: '12:00' }, { start: '14:00', end: '17:00' }],
          friday: [{ start: '09:00', end: '12:00' }],
        },
        2: {
          monday: [{ start: '10:00', end: '13:00' }, { start: '15:00', end: '18:00' }],
          wednesday: [{ start: '10:00', end: '13:00' }, { start: '15:00', end: '18:00' }],
          friday: [{ start: '10:00', end: '13:00' }],
        },
        3: {
          tuesday: [{ start: '08:00', end: '12:00' }],
          thursday: [{ start: '08:00', end: '12:00' }],
          friday: [{ start: '08:00', end: '12:00' }],
        },
      };
      setAvailability(mockAvailability);

      const today = new Date();
      const weekStart = startOfWeek(today, { weekStartsOn: 1 });
      const weekEnd = endOfWeek(today, { weekStartsOn: 1 });
      const days = eachDayOfInterval({ start: weekStart, end: weekEnd });
      setWeekDays(days);
      
      setLoading(false);
    }, 1000);
  }, []);

  const handleDoctorChange = (event) => {
    setSelectedDoctor(event.target.value);
  };

  const handleAddTimeSlot = (day) => {
    setSelectedDay(day);
    setTimeSlot({ start: '', end: '' });
    setDialogOpen(true);
  };

  const handleSaveTimeSlot = () => {
    if (!timeSlot.start || !timeSlot.end) {
      toast.error('Please select start and end times');
      return;
    }

    const dayKey = selectedDay.toLowerCase();
    const currentSlots = availability[selectedDoctor]?.[dayKey] || [];
    
    setAvailability({
      ...availability,
      [selectedDoctor]: {
        ...availability[selectedDoctor],
        [dayKey]: [...currentSlots, { start: timeSlot.start, end: timeSlot.end }],
      },
    });

    setDialogOpen(false);
    toast.success('Time slot added successfully');
  };

  const handleRemoveTimeSlot = (day, index) => {
    const dayKey = day.toLowerCase();
    const currentSlots = availability[selectedDoctor]?.[dayKey] || [];
    const updatedSlots = currentSlots.filter((_, i) => i !== index);
    
    setAvailability({
      ...availability,
      [selectedDoctor]: {
        ...availability[selectedDoctor],
        [dayKey]: updatedSlots,
      },
    });
    
    toast.success('Time slot removed');
  };

  const getDayName = (date) => {
    return format(date, 'EEEE').toLowerCase();
  };

  const getFormattedDay = (date) => {
    return format(date, 'EEE, MMM d');
  };

  const selectedDoctorAvailability = selectedDoctor 
    ? availability[selectedDoctor] || {}
    : {};

  if (loading) {
    return (
      <Box sx={{ p: 3, display: 'flex', justifyContent: 'center', alignItems: 'center', height: '50vh' }}>
        <Box sx={{ textAlign: 'center' }}>
          <div className="spinner" />
          <Typography sx={{ mt: 2 }}>Loading availability...</Typography>
        </Box>
      </Box>
    );
  }

  return (
    <Box sx={{ p: 3, animation: 'fadeInUp 0.5s ease-out' }}>
      <Card>
        <CardContent>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <Schedule sx={{ fontSize: 32, color: 'primary.main' }} />
              <Typography variant="h4" fontWeight={700}>
                Doctor Availability
              </Typography>
            </Box>
            <Button variant="outlined" startIcon={<Event />}>
              View Schedule
            </Button>
          </Box>

          <FormControl fullWidth sx={{ mb: 3 }}>
            <InputLabel>Select Doctor</InputLabel>
            <Select
              value={selectedDoctor}
              onChange={handleDoctorChange}
              label="Select Doctor"
            >
              {doctors.map((doctor) => (
                <MenuItem key={doctor.id} value={doctor.id}>
                  {doctor.name} - {doctor.specialty}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          {!selectedDoctor ? (
            <Alert severity="info">
              Please select a doctor to view and manage their availability
            </Alert>
          ) : (
            <Grid container spacing={3}>
              {weekDays.map((day) => {
                const dayKey = getDayName(day);
                const slots = selectedDoctorAvailability[dayKey] || [];
                const isToday = format(day, 'yyyy-MM-dd') === format(new Date(), 'yyyy-MM-dd');

                return (
                  <Grid item xs={12} md={6} key={dayKey}>
                    <Paper
                      sx={{
                        p: 2,
                        bgcolor: isToday ? '#e3f2fd' : 'inherit',
                        border: isToday ? '2px solid #1976d2' : '1px solid #e0e0e0',
                        borderRadius: 2,
                      }}
                    >
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                        <Box>
                          <Typography variant="h6" fontWeight={600}>
                            {format(day, 'EEEE')}
                          </Typography>
                          <Typography variant="caption" color="textSecondary">
                            {getFormattedDay(day)}
                          </Typography>
                        </Box>
                        <Button
                          size="small"
                          startIcon={<Add />}
                          onClick={() => handleAddTimeSlot(dayKey)}
                        >
                          Add Slot
                        </Button>
                      </Box>

                      {slots.length === 0 ? (
                        <Typography variant="body2" color="textSecondary" sx={{ py: 2, textAlign: 'center' }}>
                          No time slots available
                        </Typography>
                      ) : (
                        <List dense>
                          {slots.map((slot, index) => (
                            <ListItem key={index}>
                              <ListItemText
                                primary={
                                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                    <AccessTime sx={{ fontSize: 16, color: 'text.secondary' }} />
                                    <Typography>
                                      {slot.start} - {slot.end}
                                    </Typography>
                                  </Box>
                                }
                                secondary={
                                  <Typography variant="caption" color="textSecondary">
                                    Duration: {calculateDuration(slot.start, slot.end)} minutes
                                  </Typography>
                                }
                              />
                              <ListItemSecondaryAction>
                                <IconButton
                                  size="small"
                                  color="error"
                                  onClick={() => handleRemoveTimeSlot(dayKey, index)}
                                >
                                  <Delete />
                                </IconButton>
                              </ListItemSecondaryAction>
                            </ListItem>
                          ))}
                        </List>
                      )}
                    </Paper>
                  </Grid>
                );
              })}
            </Grid>
          )}
        </CardContent>
      </Card>

      {/* Add Time Slot Dialog */}
      <Dialog open={dialogOpen} onClose={() => setDialogOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Add /> Add Time Slot - {selectedDay?.charAt(0).toUpperCase() + selectedDay?.slice(1)}
          </Box>
        </DialogTitle>
        <DialogContent>
          <Grid container spacing={2} sx={{ mt: 1 }}>
            <Grid item xs={6}>
              <TextField
                fullWidth
                type="time"
                label="Start Time"
                value={timeSlot.start}
                onChange={(e) => setTimeSlot({ ...timeSlot, start: e.target.value })}
                InputLabelProps={{ shrink: true }}
              />
            </Grid>
            <Grid item xs={6}>
              <TextField
                fullWidth
                type="time"
                label="End Time"
                value={timeSlot.end}
                onChange={(e) => setTimeSlot({ ...timeSlot, end: e.target.value })}
                InputLabelProps={{ shrink: true }}
              />
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDialogOpen(false)}>Cancel</Button>
          <Button onClick={handleSaveTimeSlot} variant="contained" startIcon={<Save />}>
            Add Slot
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

// Helper function
const calculateDuration = (start, end) => {
  const [startH, startM] = start.split(':').map(Number);
  const [endH, endM] = end.split(':').map(Number);
  const startMinutes = startH * 60 + startM;
  const endMinutes = endH * 60 + endM;
  return endMinutes - startMinutes;
};

export default DoctorAvailability;