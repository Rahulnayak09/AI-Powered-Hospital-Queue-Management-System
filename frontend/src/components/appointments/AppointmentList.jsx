import React, { useState, useEffect } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TablePagination,
  Chip,
  IconButton,
  Button,
  TextField,
  InputAdornment,
  Paper,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Menu,
  MenuItem,
  Alert,
  Tabs,
  Tab,
  Avatar,
} from '@mui/material';
import {
  Search,
  FilterList,
  MoreVert,
  Visibility,
  Edit,
  Delete,
  CheckCircle,
  Cancel,
  CalendarToday,
  Person,
  MedicalServices,
  Refresh,
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { format, parseISO, isToday, isTomorrow, isPast } from 'date-fns';

const AppointmentList = () => {
  const navigate = useNavigate();
  const [appointments, setAppointments] = useState([]);
  const [filteredAppointments, setFilteredAppointments] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [tabValue, setTabValue] = useState(0);
  const [anchorEl, setAnchorEl] = useState(null);
  const [selectedAppointment, setSelectedAppointment] = useState(null);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [statusDialogOpen, setStatusDialogOpen] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate fetching appointments
    setTimeout(() => {
      const mockAppointments = [
        {
          id: 1,
          patientName: 'John Doe',
          patientId: 'PAT-0001',
          doctorName: 'Dr. Sarah Smith',
          doctorId: 'DOC-001',
          specialty: 'Cardiology',
          date: '2026-07-24',
          time: '10:30 AM',
          duration: 30,
          status: 'scheduled',
          type: 'Follow-up',
          priority: 8,
          notes: 'Chest pain follow-up',
        },
        {
          id: 2,
          patientName: 'Jane Smith',
          patientId: 'PAT-0002',
          doctorName: 'Dr. Michael Chen',
          doctorId: 'DOC-002',
          specialty: 'Neurology',
          date: '2026-07-24',
          time: '2:00 PM',
          duration: 45,
          status: 'confirmed',
          type: 'Consultation',
          priority: 6,
          notes: 'Headache evaluation',
        },
        {
          id: 3,
          patientName: 'Bob Johnson',
          patientId: 'PAT-0003',
          doctorName: 'Dr. Emily Rodriguez',
          doctorId: 'DOC-003',
          specialty: 'Orthopedics',
          date: '2026-07-25',
          time: '9:00 AM',
          duration: 30,
          status: 'in-progress',
          type: 'Surgery Follow-up',
          priority: 7,
          notes: 'Knee surgery follow-up',
        },
        {
          id: 4,
          patientName: 'Alice Brown',
          patientId: 'PAT-0004',
          doctorName: 'Dr. Sarah Smith',
          doctorId: 'DOC-001',
          specialty: 'Cardiology',
          date: '2026-07-23',
          time: '11:00 AM',
          duration: 30,
          status: 'completed',
          type: 'Check-up',
          priority: 5,
          notes: 'Routine check-up',
        },
        {
          id: 5,
          patientName: 'Charlie Wilson',
          patientId: 'PAT-0005',
          doctorName: 'Dr. Michael Chen',
          doctorId: 'DOC-002',
          specialty: 'Neurology',
          date: '2026-07-22',
          time: '3:30 PM',
          duration: 60,
          status: 'cancelled',
          type: 'Consultation',
          priority: 4,
          notes: 'Migraine consultation',
        },
      ];
      setAppointments(mockAppointments);
      setFilteredAppointments(mockAppointments);
      setLoading(false);
    }, 1000);
  }, []);

  useEffect(() => {
    let filtered = appointments;
    
    // Filter by search
    if (searchTerm) {
      filtered = filtered.filter(apt => 
        apt.patientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        apt.doctorName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        apt.patientId.toLowerCase().includes(searchTerm.toLowerCase()) ||
        apt.specialty.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    
    // Filter by status tab
    if (tabValue === 1) {
      filtered = filtered.filter(apt => apt.status === 'scheduled' || apt.status === 'confirmed');
    } else if (tabValue === 2) {
      filtered = filtered.filter(apt => apt.status === 'in-progress');
    } else if (tabValue === 3) {
      filtered = filtered.filter(apt => apt.status === 'completed');
    } else if (tabValue === 4) {
      filtered = filtered.filter(apt => apt.status === 'cancelled');
    }
    
    setFilteredAppointments(filtered);
    setPage(0);
  }, [searchTerm, appointments, tabValue]);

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

  const getStatusLabel = (status) => {
    return status.charAt(0).toUpperCase() + status.slice(1).replace('-', ' ');
  };

  const handleMenuOpen = (event, appointment) => {
    setAnchorEl(event.currentTarget);
    setSelectedAppointment(appointment);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const handleViewAppointment = () => {
    toast.info('View appointment details coming soon');
    handleMenuClose();
  };

  const handleEditAppointment = () => {
    toast.success('Edit appointment feature coming soon');
    handleMenuClose();
  };

  const handleStatusChange = (newStatus) => {
    if (selectedAppointment) {
      setAppointments(appointments.map(apt => 
        apt.id === selectedAppointment.id 
          ? { ...apt, status: newStatus }
          : apt
      ));
      toast.success(`Appointment ${newStatus} successfully`);
      setStatusDialogOpen(false);
      handleMenuClose();
    }
  };

  const handleDeleteAppointment = () => {
    setDeleteDialogOpen(true);
    handleMenuClose();
  };

  const confirmDelete = () => {
    setAppointments(appointments.filter(apt => apt.id !== selectedAppointment.id));
    setDeleteDialogOpen(false);
    toast.success('Appointment deleted successfully');
  };

  const formatDate = (dateStr) => {
    const date = parseISO(dateStr);
    if (isToday(date)) return 'Today';
    if (isTomorrow(date)) return 'Tomorrow';
    return format(date, 'MMM dd, yyyy');
  };

  if (loading) {
    return (
      <Box sx={{ p: 3, display: 'flex', justifyContent: 'center', alignItems: 'center', height: '50vh' }}>
        <Box sx={{ textAlign: 'center' }}>
          <div className="spinner" />
          <Typography sx={{ mt: 2 }}>Loading appointments...</Typography>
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
                Appointments
              </Typography>
              <Chip label={`${filteredAppointments.length} total`} size="medium" />
            </Box>
            <Box sx={{ display: 'flex', gap: 1 }}>
              <Button
                variant="outlined"
                startIcon={<Refresh />}
                onClick={() => {
                  setLoading(true);
                  setTimeout(() => setLoading(false), 1000);
                }}
              >
                Refresh
              </Button>
              <Button
                variant="contained"
                startIcon={<CalendarToday />}
                onClick={() => navigate('/appointments/book')}
              >
                Book Appointment
              </Button>
            </Box>
          </Box>

          <Box sx={{ display: 'flex', gap: 2, mb: 3, flexWrap: 'wrap' }}>
            <TextField
              placeholder="Search appointments..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              sx={{ flex: 1, minWidth: 200 }}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Search />
                  </InputAdornment>
                ),
              }}
            />
            <Button variant="outlined" startIcon={<FilterList />}>
              Filter
            </Button>
          </Box>

          <Tabs 
            value={tabValue} 
            onChange={(e, v) => setTabValue(v)}
            sx={{ mb: 3, borderBottom: 1, borderColor: 'divider' }}
          >
            <Tab label="All" />
            <Tab label="Upcoming" />
            <Tab label="In Progress" />
            <Tab label="Completed" />
            <Tab label="Cancelled" />
          </Tabs>

          <TableContainer component={Paper} variant="outlined">
            <Table>
              <TableHead>
                <TableRow sx={{ bgcolor: '#f5f7fa' }}>
                  <TableCell>Patient</TableCell>
                  <TableCell>Doctor</TableCell>
                  <TableCell>Date & Time</TableCell>
                  <TableCell>Type</TableCell>
                  <TableCell>Priority</TableCell>
                  <TableCell>Status</TableCell>
                  <TableCell align="center">Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {filteredAppointments
                  .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                  .map((appointment) => (
                    <TableRow 
                      key={appointment.id}
                      hover
                      sx={{ 
                        '&:hover': { bgcolor: '#f5f7fa' },
                        bgcolor: isPast(parseISO(appointment.date)) && appointment.status === 'scheduled' 
                          ? '#fff3e0' 
                          : 'inherit'
                      }}
                    >
                      <TableCell>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                          <Avatar sx={{ bgcolor: 'primary.main', width: 36, height: 36 }}>
                            {appointment.patientName[0]}
                          </Avatar>
                          <Box>
                            <Typography variant="body2" fontWeight={500}>
                              {appointment.patientName}
                            </Typography>
                            <Typography variant="caption" color="textSecondary">
                              ID: {appointment.patientId}
                            </Typography>
                          </Box>
                        </Box>
                      </TableCell>
                      <TableCell>
                        <Typography variant="body2">{appointment.doctorName}</Typography>
                        <Typography variant="caption" color="textSecondary">
                          {appointment.specialty}
                        </Typography>
                      </TableCell>
                      <TableCell>
                        <Typography variant="body2">{formatDate(appointment.date)}</Typography>
                        <Typography variant="caption" color="textSecondary">
                          {appointment.time} ({appointment.duration} min)
                        </Typography>
                      </TableCell>
                      <TableCell>
                        <Chip label={appointment.type} size="small" />
                      </TableCell>
                      <TableCell>
                        <Chip
                          label={`Priority ${appointment.priority}`}
                          size="small"
                          color={appointment.priority >= 7 ? 'error' : 'primary'}
                        />
                      </TableCell>
                      <TableCell>
                        <Chip
                          label={getStatusLabel(appointment.status)}
                          size="small"
                          color={getStatusColor(appointment.status)}
                        />
                      </TableCell>
                      <TableCell align="center">
                        <IconButton
                          size="small"
                          onClick={(e) => handleMenuOpen(e, appointment)}
                        >
                          <MoreVert />
                        </IconButton>
                      </TableCell>
                    </TableRow>
                  ))}
              </TableBody>
            </Table>
          </TableContainer>

          <TablePagination
            component="div"
            count={filteredAppointments.length}
            page={page}
            onPageChange={(e, newPage) => setPage(newPage)}
            rowsPerPage={rowsPerPage}
            onRowsPerPageChange={(e) => {
              setRowsPerPage(parseInt(e.target.value, 10));
              setPage(0);
            }}
          />

          {/* Actions Menu */}
          <Menu
            anchorEl={anchorEl}
            open={Boolean(anchorEl)}
            onClose={handleMenuClose}
          >
            <MenuItem onClick={handleViewAppointment}>
              <Visibility sx={{ mr: 1, fontSize: 20 }} /> View Details
            </MenuItem>
            <MenuItem onClick={handleEditAppointment}>
              <Edit sx={{ mr: 1, fontSize: 20 }} /> Edit
            </MenuItem>
            <MenuItem onClick={() => setStatusDialogOpen(true)}>
              <CheckCircle sx={{ mr: 1, fontSize: 20 }} /> Change Status
            </MenuItem>
            <MenuItem onClick={handleDeleteAppointment} sx={{ color: 'error.main' }}>
              <Delete sx={{ mr: 1, fontSize: 20 }} /> Delete
            </MenuItem>
          </Menu>

          {/* Status Change Dialog */}
          <Dialog open={statusDialogOpen} onClose={() => setStatusDialogOpen(false)}>
            <DialogTitle>Change Appointment Status</DialogTitle>
            <DialogContent>
              <Typography gutterBottom>
                Update status for {selectedAppointment?.patientName}
              </Typography>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1, mt: 2 }}>
                {['scheduled', 'confirmed', 'in-progress', 'completed', 'cancelled'].map((status) => (
                  <Button
                    key={status}
                    variant={selectedAppointment?.status === status ? 'contained' : 'outlined'}
                    onClick={() => handleStatusChange(status)}
                    sx={{ justifyContent: 'flex-start' }}
                  >
                    <Chip
                      label={getStatusLabel(status)}
                      size="small"
                      color={getStatusColor(status)}
                      sx={{ mr: 1 }}
                    />
                    {getStatusLabel(status)}
                  </Button>
                ))}
              </Box>
            </DialogContent>
            <DialogActions>
              <Button onClick={() => setStatusDialogOpen(false)}>Cancel</Button>
            </DialogActions>
          </Dialog>

          {/* Delete Dialog */}
          <Dialog open={deleteDialogOpen} onClose={() => setDeleteDialogOpen(false)}>
            <DialogTitle>Confirm Delete</DialogTitle>
            <DialogContent>
              <Alert severity="warning" sx={{ mb: 2 }}>
                This action cannot be undone.
              </Alert>
              <Typography>
                Are you sure you want to delete the appointment for "{selectedAppointment?.patientName}"?
              </Typography>
            </DialogContent>
            <DialogActions>
              <Button onClick={() => setDeleteDialogOpen(false)}>Cancel</Button>
              <Button onClick={confirmDelete} color="error" variant="contained">
                Delete
              </Button>
            </DialogActions>
          </Dialog>
        </CardContent>
      </Card>
    </Box>
  );
};

export default AppointmentList;