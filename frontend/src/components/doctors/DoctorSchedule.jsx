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
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from '@mui/material';
import {
  ChevronLeft,
  ChevronRight,
  AccessTime,
  Person,
  MedicalServices,
  CalendarToday,
  Print,
  Download,
} from '@mui/icons-material';
import { format, addDays, subDays, startOfWeek, endOfWeek, eachDayOfInterval } from 'date-fns';
import toast from 'react-hot-toast';

const DoctorSchedule = () => {
  const [selectedDoctor, setSelectedDoctor] = useState('');
  const [doctors, setDoctors] = useState([]);
  const [schedule, setSchedule] = useState([]);
  const [currentWeek, setCurrentWeek] = useState(new Date());
  const [loading, setLoading] = useState(true);
  const [weekDays, setWeekDays] = useState([]);

  useEffect(() => {
    // Simulate fetching data
    setTimeout(() => {
      const mockDoctors = [
        { id: 1, name: 'Dr. Sarah Smith', specialty: 'Cardiology' },
        { id: 2, name: 'Dr. Michael Chen', specialty: 'Neurology' },
        { id: 3, name: 'Dr. Emily Rodriguez', specialty: 'Orthopedics' },
      ];
      setDoctors(mockDoctors);

      const mockSchedule = [
        { day: 'Monday', date: '2026-07-24', slots: ['09:00', '09:30', '10:00', '10:30', '14:00', '14:30'] },
        { day: 'Tuesday', date: '2026-07-25', slots: ['09:00', '09:30', '11:00', '11:30', '15:00', '15:30'] },
        { day: 'Wednesday', date: '2026-07-26', slots: ['10:00', '10:30', '13:00', '13:30', '16:00'] },
        { day: 'Thursday', date: '2026-07-27', slots: ['09:00', '09:30', '14:00', '14:30', '15:00'] },
        { day: 'Friday', date: '2026-07-28', slots: ['08:30', '09:00', '09:30', '10:00', '13:00'] },
      ];
      setSchedule(mockSchedule);

      const weekStart = startOfWeek(currentWeek, { weekStartsOn: 1 });
      const weekEnd = endOfWeek(currentWeek, { weekStartsOn: 1 });
      setWeekDays(eachDayOfInterval({ start: weekStart, end: weekEnd }));
      
      setLoading(false);
    }, 1000);
  }, [currentWeek]);

  const handlePrevWeek = () => {
    setCurrentWeek(subDays(currentWeek, 7));
  };

  const handleNextWeek = () => {
    setCurrentWeek(addDays(currentWeek, 7));
  };

  const handlePrint = () => {
    toast.success('Printing schedule...');
  };

  const handleExport = () => {
    toast.success('Schedule exported successfully');
  };

  if (loading) {
    return (
      <Box sx={{ p: 3, display: 'flex', justifyContent: 'center', alignItems: 'center', height: '50vh' }}>
        <Box sx={{ textAlign: 'center' }}>
          <div className="spinner" />
          <Typography sx={{ mt: 2 }}>Loading schedule...</Typography>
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
              <CalendarToday sx={{ fontSize: 32, color: 'primary.main' }} />
              <Typography variant="h4" fontWeight={700}>
                Doctor Schedule
              </Typography>
            </Box>
            <Box sx={{ display: 'flex', gap: 1 }}>
              <Button variant="outlined" startIcon={<Print />} onClick={handlePrint}>
                Print
              </Button>
              <Button variant="outlined" startIcon={<Download />} onClick={handleExport}>
                Export
              </Button>
            </Box>
          </Box>

          <Box sx={{ display: 'flex', gap: 2, mb: 3, flexWrap: 'wrap' }}>
            <FormControl sx={{ minWidth: 250 }}>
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
          </Box>

          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
            <IconButton onClick={handlePrevWeek}>
              <ChevronLeft />
            </IconButton>
            <Typography variant="h6" fontWeight={600}>
              {format(weekDays[0] || new Date(), 'MMM dd')} - {format(weekDays[6] || new Date(), 'MMM dd, yyyy')}
            </Typography>
            <IconButton onClick={handleNextWeek}>
              <ChevronRight />
            </IconButton>
          </Box>

          <TableContainer component={Paper} variant="outlined">
            <Table>
              <TableHead>
                <TableRow sx={{ bgcolor: '#f5f7fa' }}>
                  <TableCell>Time</TableCell>
                  {weekDays.map((day, index) => (
                    <TableCell key={index} align="center">
                      <Typography fontWeight={600}>
                        {format(day, 'EEE')}
                      </Typography>
                      <Typography variant="caption" color="textSecondary">
                        {format(day, 'MMM dd')}
                      </Typography>
                    </TableCell>
                  ))}
                </TableRow>
              </TableHead>
              <TableBody>
                {['09:00', '09:30', '10:00', '10:30', '11:00', '11:30', '12:00', '13:00', '13:30', '14:00', '14:30', '15:00', '15:30', '16:00', '16:30', '17:00'].map((time) => (
                  <TableRow key={time} hover>
                    <TableCell sx={{ fontWeight: 500, minWidth: 80 }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                        <AccessTime sx={{ fontSize: 14, color: 'text.secondary' }} />
                        {time}
                      </Box>
                    </TableCell>
                    {weekDays.map((day, index) => {
                      const daySchedule = schedule.find(s => s.date === format(day, 'yyyy-MM-dd'));
                      const isBooked = daySchedule?.slots?.includes(time);
                      const isToday = format(day, 'yyyy-MM-dd') === format(new Date(), 'yyyy-MM-dd');
                      
                      return (
                        <TableCell 
                          key={index} 
                          align="center"
                          sx={{
                            bgcolor: isToday ? '#e3f2fd' : 'inherit',
                            border: isToday ? '1px solid #1976d2' : 'none',
                          }}
                        >
                          {selectedDoctor ? (
                            isBooked ? (
                              <Chip
                                label="Booked"
                                size="small"
                                color="error"
                                sx={{ minWidth: 60 }}
                              />
                            ) : (
                              <Chip
                                label="Available"
                                size="small"
                                color="success"
                                sx={{ minWidth: 60 }}
                              />
                            )
                          ) : (
                            <Typography variant="caption" color="textSecondary">
                              Select doctor
                            </Typography>
                          )}
                        </TableCell>
                      );
                    })}
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </CardContent>
      </Card>
    </Box>
  );
};

export default DoctorSchedule;