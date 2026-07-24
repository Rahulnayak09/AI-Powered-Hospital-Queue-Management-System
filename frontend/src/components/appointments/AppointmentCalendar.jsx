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
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  List,
  ListItem,
  ListItemText,
  ListItemAvatar,
  Avatar,
  Divider,
  Alert,
  Badge,
} from '@mui/material';
import {
  ChevronLeft,
  ChevronRight,
  CalendarToday,
  Event,
  Person,
  AccessTime,
  MedicalServices,
  Add,
  Today,
} from '@mui/icons-material';
import { format, startOfMonth, endOfMonth, eachDayOfInterval, isSameMonth, isSameDay, isToday, addMonths, subMonths } from 'date-fns';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';

const AppointmentCalendar = () => {
  const navigate = useNavigate();
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [appointments, setAppointments] = useState([]);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [selectedDayAppointments, setSelectedDayAppointments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate fetching appointments
    setTimeout(() => {
      const mockAppointments = [
        { id: 1, date: new Date(2026, 6, 24), time: '10:30 AM', patient: 'John Doe', doctor: 'Dr. Smith', type: 'Follow-up', status: 'scheduled' },
        { id: 2, date: new Date(2026, 6, 24), time: '2:00 PM', patient: 'Jane Smith', doctor: 'Dr. Chen', type: 'Consultation', status: 'confirmed' },
        { id: 3, date: new Date(2026, 6, 25), time: '9:00 AM', patient: 'Bob Johnson', doctor: 'Dr. Rodriguez', type: 'Surgery', status: 'scheduled' },
        { id: 4, date: new Date(2026, 6, 25), time: '11:30 AM', patient: 'Alice Brown', doctor: 'Dr. Smith', type: 'Check-up', status: 'confirmed' },
        { id: 5, date: new Date(2026, 6, 26), time: '3:00 PM', patient: 'Charlie Wilson', doctor: 'Dr. Chen', type: 'Consultation', status: 'scheduled' },
        { id: 6, date: new Date(2026, 6, 27), time: '10:00 AM', patient: 'Diana Ross', doctor: 'Dr. Rodriguez', type: 'Follow-up', status: 'completed' },
        { id: 7, date: new Date(2026, 6, 28), time: '1:30 PM', patient: 'Edward Lee', doctor: 'Dr. Smith', type: 'Emergency', status: 'scheduled' },
      ];
      setAppointments(mockAppointments);
      setLoading(false);
    }, 1000);
  }, []);

  const monthStart = startOfMonth(currentDate);
  const monthEnd = endOfMonth(currentDate);
  const daysInMonth = eachDayOfInterval({ start: monthStart, end: monthEnd });

  const getAppointmentsForDay = (date) => {
    return appointments.filter(apt => isSameDay(apt.date, date));
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'scheduled': return 'warning';
      case 'confirmed': return 'info';
      case 'in-progress': return 'primary';
      case 'completed': return 'success';
      case 'cancelled': return 'error';
      default: return 'default';
    }
  };

  const handleDateClick = (date) => {
    setSelectedDate(date);
    const dayAppointments = getAppointmentsForDay(date);
    setSelectedDayAppointments(dayAppointments);
    setDialogOpen(true);
  };

  const handlePrevMonth = () => {
    setCurrentDate(subMonths(currentDate, 1));
  };

  const handleNextMonth = () => {
    setCurrentDate(addMonths(currentDate, 1));
  };

  const handleToday = () => {
    setCurrentDate(new Date());
    setSelectedDate(new Date());
  };

  const formatTime = (date) => {
    return format(date, 'h:mm a');
  };

  if (loading) {
    return (
      <Box sx={{ p: 3, display: 'flex', justifyContent: 'center', alignItems: 'center', height: '50vh' }}>
        <Box sx={{ textAlign: 'center' }}>
          <div className="spinner" />
          <Typography sx={{ mt: 2 }}>Loading calendar...</Typography>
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
              <Typography variant="h4" fontWeight={700}>
                Appointment Calendar
              </Typography>
              <Chip 
                label={`${appointments.length} appointments this month`} 
                size="medium" 
                color="primary"
              />
            </Box>
            <Box sx={{ display: 'flex', gap: 1 }}>
              <Button
                variant="outlined"
                startIcon={<Today />}
                onClick={handleToday}
              >
                Today
              </Button>
              <Button
                variant="contained"
                startIcon={<Add />}
                onClick={() => navigate('/appointments/book')}
              >
                New Appointment
              </Button>
            </Box>
          </Box>

          <Paper sx={{ p: 2, mb: 3 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
              <IconButton onClick={handlePrevMonth}>
                <ChevronLeft />
              </IconButton>
              <Typography variant="h5" fontWeight={600}>
                {format(currentDate, 'MMMM yyyy')}
              </Typography>
              <IconButton onClick={handleNextMonth}>
                <ChevronRight />
              </IconButton>
            </Box>

            <Grid container spacing={1}>
              {/* Day headers */}
              {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
                <Grid item xs={12/7} key={day}>
                  <Typography 
                    align="center" 
                    fontWeight={600}
                    sx={{ 
                      py: 1,
                      color: day === 'Sun' ? 'error.main' : 'text.primary',
                    }}
                  >
                    {day}
                  </Typography>
                </Grid>
              ))}

              {/* Calendar days */}
              {daysInMonth.map((day) => {
                const dayAppointments = getAppointmentsForDay(day);
                const isSelected = isSameDay(day, selectedDate);
                const isCurrentDay = isToday(day);

                return (
                  <Grid item xs={12/7} key={day.toISOString()}>
                    <Paper
                      sx={{
                        p: 1,
                        minHeight: 80,
                        bgcolor: isSelected ? '#e3f2fd' : isCurrentDay ? '#fff3e0' : 'inherit',
                        border: isCurrentDay ? '2px solid #1976d2' : '1px solid #e0e0e0',
                        cursor: 'pointer',
                        transition: 'all 0.2s ease',
                        '&:hover': {
                          boxShadow: 2,
                          transform: 'translateY(-2px)',
                        },
                      }}
                      onClick={() => handleDateClick(day)}
                    >
                      <Typography
                        align="right"
                        sx={{
                          fontWeight: isCurrentDay ? 700 : 400,
                          color: !isSameMonth(day, currentDate) ? 'text.disabled' : 'text.primary',
                        }}
                      >
                        {format(day, 'd')}
                      </Typography>
                      <Box sx={{ mt: 1 }}>
                        {dayAppointments.slice(0, 3).map((apt) => (
                          <Chip
                            key={apt.id}
                            size="small"
                            label={formatTime(apt.date)}
                            sx={{
                              mb: 0.5,
                              width: '100%',
                              fontSize: '0.65rem',
                              height: 18,
                              bgcolor: getStatusColor(apt.status) + '.main',
                              color: 'white',
                            }}
                          />
                        ))}
                        {dayAppointments.length > 3 && (
                          <Chip
                            size="small"
                            label={`+${dayAppointments.length - 3} more`}
                            sx={{
                              width: '100%',
                              fontSize: '0.6rem',
                              height: 16,
                              bgcolor: 'grey.300',
                            }}
                          />
                        )}
                      </Box>
                    </Paper>
                  </Grid>
                );
              })}
            </Grid>
          </Paper>
        </CardContent>
      </Card>

      {/* Day Details Dialog */}
      <Dialog 
        open={dialogOpen} 
        onClose={() => setDialogOpen(false)}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Box>
              <Typography variant="h6">
                {format(selectedDate, 'EEEE, MMMM d, yyyy')}
              </Typography>
              <Typography variant="caption" color="textSecondary">
                {selectedDayAppointments.length} appointments
              </Typography>
            </Box>
            <Button
              variant="outlined"
              size="small"
              startIcon={<Add />}
              onClick={() => {
                setDialogOpen(false);
                navigate('/appointments/book');
              }}
            >
              Book
            </Button>
          </Box>
        </DialogTitle>
        <DialogContent>
          {selectedDayAppointments.length === 0 ? (
            <Box sx={{ textAlign: 'center', py: 4 }}>
              <Event sx={{ fontSize: 60, color: 'text.secondary' }} />
              <Typography variant="h6" color="textSecondary">
                No appointments on this day
              </Typography>
              <Button
                variant="contained"
                startIcon={<Add />}
                sx={{ mt: 2 }}
                onClick={() => {
                  setDialogOpen(false);
                  navigate('/appointments/book');
                }}
              >
                Book an Appointment
              </Button>
            </Box>
          ) : (
            <List>
              {selectedDayAppointments.map((apt, index) => (
                <React.Fragment key={apt.id}>
                  <ListItem
                    sx={{
                      bgcolor: '#f8f9fa',
                      borderRadius: 1,
                      mb: 1,
                      '&:hover': { bgcolor: '#f0f0f0' },
                    }}
                  >
                    <ListItemAvatar>
                      <Avatar sx={{ bgcolor: 'primary.main' }}>
                        <Person />
                      </Avatar>
                    </ListItemAvatar>
                    <ListItemText
                      primary={
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <Typography fontWeight={600}>{apt.patient}</Typography>
                          <Chip
                            label={apt.status}
                            size="small"
                            color={getStatusColor(apt.status)}
                          />
                        </Box>
                      }
                      secondary={
                        <Box>
                          <Box sx={{ display: 'flex', gap: 2, mt: 0.5 }}>
                            <Box sx={{ display: 'flex', alignItems: 'center' }}>
                              <AccessTime sx={{ fontSize: 14, mr: 0.5, color: 'text.secondary' }} />
                              <Typography variant="caption">{apt.time}</Typography>
                            </Box>
                            <Box sx={{ display: 'flex', alignItems: 'center' }}>
                              <MedicalServices sx={{ fontSize: 14, mr: 0.5, color: 'text.secondary' }} />
                              <Typography variant="caption">{apt.doctor}</Typography>
                            </Box>
                          </Box>
                          <Typography variant="caption" color="textSecondary">
                            {apt.type}
                          </Typography>
                        </Box>
                      }
                    />
                  </ListItem>
                  {index < selectedDayAppointments.length - 1 && <Divider />}
                </React.Fragment>
              ))}
            </List>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDialogOpen(false)}>Close</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default AppointmentCalendar;