import React, { useState, useEffect } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Grid,
  Paper,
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
  Avatar,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Rating,
  LinearProgress,
  Divider,
  Alert,
} from '@mui/material';
import {
  Search,
  Add,
  Edit,
  Delete,
  MedicalServices,
  Star,
  AccessTime,
  Person,
  Phone,
  Email,
  MoreVert,
  Visibility,
} from '@mui/icons-material';
import toast from 'react-hot-toast';

const DoctorManagement = () => {
  const [doctors, setDoctors] = useState([]);
  const [filteredDoctors, setFilteredDoctors] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    specialty: '',
    subSpecialties: [],
    email: '',
    phone: '',
    experience: '',
    rating: 0,
    consultationDuration: 30,
    maxPatientsPerDay: 30,
  });

  useEffect(() => {
    // Simulate fetching doctors
    setTimeout(() => {
      const mockDoctors = [
        {
          id: 1,
          firstName: 'Sarah',
          lastName: 'Smith',
          specialty: 'Cardiology',
          subSpecialties: ['Interventional', 'Electrophysiology'],
          email: 'sarah.smith@hospital.com',
          phone: '+1 (555) 123-4567',
          experience: 12,
          rating: 4.8,
          consultationDuration: 30,
          maxPatientsPerDay: 25,
          patientsToday: 18,
          availability: 'Available',
          department: 'Cardiology',
        },
        {
          id: 2,
          firstName: 'Michael',
          lastName: 'Chen',
          specialty: 'Neurology',
          subSpecialties: ['Stroke', 'Epilepsy'],
          email: 'michael.chen@hospital.com',
          phone: '+1 (555) 234-5678',
          experience: 15,
          rating: 4.9,
          consultationDuration: 45,
          maxPatientsPerDay: 20,
          patientsToday: 15,
          availability: 'In Consultation',
          department: 'Neurology',
        },
        {
          id: 3,
          firstName: 'Emily',
          lastName: 'Rodriguez',
          specialty: 'Orthopedics',
          subSpecialties: ['Sports Medicine', 'Joint Replacement'],
          email: 'emily.rodriguez@hospital.com',
          phone: '+1 (555) 345-6789',
          experience: 10,
          rating: 4.7,
          consultationDuration: 30,
          maxPatientsPerDay: 30,
          patientsToday: 22,
          availability: 'Available',
          department: 'Orthopedics',
        },
        {
          id: 4,
          firstName: 'James',
          lastName: 'Wilson',
          specialty: 'Pediatrics',
          subSpecialties: ['Neonatology', 'Adolescent Medicine'],
          email: 'james.wilson@hospital.com',
          phone: '+1 (555) 456-7890',
          experience: 8,
          rating: 4.6,
          consultationDuration: 20,
          maxPatientsPerDay: 35,
          patientsToday: 28,
          availability: 'On Break',
          department: 'Pediatrics',
        },
      ];
      setDoctors(mockDoctors);
      setFilteredDoctors(mockDoctors);
      setLoading(false);
    }, 1000);
  }, []);

  useEffect(() => {
    const filtered = doctors.filter(doc => 
      `${doc.firstName} ${doc.lastName}`.toLowerCase().includes(searchTerm.toLowerCase()) ||
      doc.specialty.toLowerCase().includes(searchTerm.toLowerCase()) ||
      doc.department.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredDoctors(filtered);
    setPage(0);
  }, [searchTerm, doctors]);

  const handleAddDoctor = () => {
    setDialogOpen(true);
  };

  const handleEditDoctor = (doctor) => {
    setSelectedDoctor(doctor);
    setFormData({
      firstName: doctor.firstName,
      lastName: doctor.lastName,
      specialty: doctor.specialty,
      subSpecialties: doctor.subSpecialties,
      email: doctor.email,
      phone: doctor.phone,
      experience: doctor.experience,
      rating: doctor.rating,
      consultationDuration: doctor.consultationDuration,
      maxPatientsPerDay: doctor.maxPatientsPerDay,
    });
    setEditDialogOpen(true);
  };

  const handleDeleteDoctor = (doctor) => {
    if (window.confirm(`Are you sure you want to delete Dr. ${doctor.firstName} ${doctor.lastName}?`)) {
      setDoctors(doctors.filter(d => d.id !== doctor.id));
      toast.success('Doctor deleted successfully');
    }
  };

  const handleSubmit = () => {
    const newDoctor = {
      id: doctors.length + 1,
      ...formData,
      patientsToday: 0,
      availability: 'Available',
      department: formData.specialty,
    };
    setDoctors([...doctors, newDoctor]);
    setDialogOpen(false);
    toast.success('Doctor added successfully');
    resetForm();
  };

  const handleUpdate = () => {
    setDoctors(doctors.map(d => 
      d.id === selectedDoctor.id 
        ? { ...d, ...formData }
        : d
    ));
    setEditDialogOpen(false);
    toast.success('Doctor updated successfully');
  };

  const resetForm = () => {
    setFormData({
      firstName: '',
      lastName: '',
      specialty: '',
      subSpecialties: [],
      email: '',
      phone: '',
      experience: '',
      rating: 0,
      consultationDuration: 30,
      maxPatientsPerDay: 30,
    });
  };

  const getAvailabilityColor = (availability) => {
    switch (availability) {
      case 'Available': return 'success';
      case 'In Consultation': return 'warning';
      case 'On Break': return 'info';
      case 'Off Duty': return 'error';
      default: return 'default';
    }
  };

  if (loading) {
    return (
      <Box sx={{ p: 3, display: 'flex', justifyContent: 'center', alignItems: 'center', height: '50vh' }}>
        <Box sx={{ textAlign: 'center' }}>
          <div className="spinner" />
          <Typography sx={{ mt: 2 }}>Loading doctors...</Typography>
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
                Doctors
              </Typography>
              <Chip label={`${filteredDoctors.length} doctors`} size="medium" />
            </Box>
            <Button
              variant="contained"
              startIcon={<Add />}
              onClick={handleAddDoctor}
            >
              Add Doctor
            </Button>
          </Box>

          <TextField
            fullWidth
            placeholder="Search doctors by name, specialty, or department..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            sx={{ mb: 3 }}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <Search />
                </InputAdornment>
              ),
            }}
          />

          <TableContainer component={Paper} variant="outlined">
            <Table>
              <TableHead>
                <TableRow sx={{ bgcolor: '#f5f7fa' }}>
                  <TableCell>Doctor</TableCell>
                  <TableCell>Specialty</TableCell>
                  <TableCell>Experience</TableCell>
                  <TableCell>Rating</TableCell>
                  <TableCell>Patients Today</TableCell>
                  <TableCell>Status</TableCell>
                  <TableCell align="center">Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {filteredDoctors
                  .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                  .map((doctor) => (
                    <TableRow key={doctor.id} hover>
                      <TableCell>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                          <Avatar sx={{ bgcolor: 'primary.main' }}>
                            {doctor.firstName[0]}{doctor.lastName[0]}
                          </Avatar>
                          <Box>
                            <Typography fontWeight={500}>
                              Dr. {doctor.firstName} {doctor.lastName}
                            </Typography>
                            <Typography variant="caption" color="textSecondary">
                              {doctor.department}
                            </Typography>
                          </Box>
                        </Box>
                      </TableCell>
                      <TableCell>
                        <Typography variant="body2">{doctor.specialty}</Typography>
                        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5, mt: 0.5 }}>
                          {doctor.subSpecialties.map((sub, idx) => (
                            <Chip key={idx} label={sub} size="small" variant="outlined" />
                          ))}
                        </Box>
                      </TableCell>
                      <TableCell>
                        <Typography variant="body2">{doctor.experience} years</Typography>
                        <LinearProgress 
                          variant="determinate" 
                          value={(doctor.experience / 20) * 100} 
                          sx={{ height: 4, borderRadius: 2, mt: 0.5 }}
                        />
                      </TableCell>
                      <TableCell>
                        <Box sx={{ display: 'flex', alignItems: 'center' }}>
                          <Rating value={doctor.rating} precision={0.1} readOnly size="small" />
                          <Typography variant="caption" sx={{ ml: 1 }}>
                            ({doctor.rating})
                          </Typography>
                        </Box>
                      </TableCell>
                      <TableCell>
                        <Typography variant="body2">
                          {doctor.patientsToday}/{doctor.maxPatientsPerDay}
                        </Typography>
                        <LinearProgress 
                          variant="determinate" 
                          value={(doctor.patientsToday / doctor.maxPatientsPerDay) * 100} 
                          sx={{ height: 4, borderRadius: 2, mt: 0.5 }}
                          color={doctor.patientsToday / doctor.maxPatientsPerDay > 0.8 ? 'warning' : 'primary'}
                        />
                      </TableCell>
                      <TableCell>
                        <Chip
                          label={doctor.availability}
                          size="small"
                          color={getAvailabilityColor(doctor.availability)}
                        />
                      </TableCell>
                      <TableCell align="center">
                        <IconButton size="small" onClick={() => handleEditDoctor(doctor)}>
                          <Edit />
                        </IconButton>
                        <IconButton size="small" color="error" onClick={() => handleDeleteDoctor(doctor)}>
                          <Delete />
                        </IconButton>
                      </TableCell>
                    </TableRow>
                  ))}
              </TableBody>
            </Table>
          </TableContainer>

          <TablePagination
            component="div"
            count={filteredDoctors.length}
            page={page}
            onPageChange={(e, newPage) => setPage(newPage)}
            rowsPerPage={rowsPerPage}
            onRowsPerPageChange={(e) => {
              setRowsPerPage(parseInt(e.target.value, 10));
              setPage(0);
            }}
          />
        </CardContent>
      </Card>

      {/* Add Doctor Dialog */}
      <Dialog open={dialogOpen} onClose={() => setDialogOpen(false)} maxWidth="md" fullWidth>
        <DialogTitle>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <MedicalServices /> Add New Doctor
          </Box>
        </DialogTitle>
        <DialogContent>
          <Grid container spacing={2} sx={{ mt: 1 }}>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="First Name"
                value={formData.firstName}
                onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Last Name"
                value={formData.lastName}
                onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <FormControl fullWidth>
                <InputLabel>Specialty</InputLabel>
                <Select
                  value={formData.specialty}
                  onChange={(e) => setFormData({ ...formData, specialty: e.target.value })}
                  label="Specialty"
                >
                  <MenuItem value="Cardiology">Cardiology</MenuItem>
                  <MenuItem value="Neurology">Neurology</MenuItem>
                  <MenuItem value="Orthopedics">Orthopedics</MenuItem>
                  <MenuItem value="Pediatrics">Pediatrics</MenuItem>
                  <MenuItem value="Dermatology">Dermatology</MenuItem>
                  <MenuItem value="Ophthalmology">Ophthalmology</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Experience (years)"
                type="number"
                value={formData.experience}
                onChange={(e) => setFormData({ ...formData, experience: parseInt(e.target.value) })}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Email"
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Phone"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Consultation Duration (minutes)"
                type="number"
                value={formData.consultationDuration}
                onChange={(e) => setFormData({ ...formData, consultationDuration: parseInt(e.target.value) })}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Max Patients Per Day"
                type="number"
                value={formData.maxPatientsPerDay}
                onChange={(e) => setFormData({ ...formData, maxPatientsPerDay: parseInt(e.target.value) })}
              />
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDialogOpen(false)}>Cancel</Button>
          <Button onClick={handleSubmit} variant="contained">Add Doctor</Button>
        </DialogActions>
      </Dialog>

      {/* Edit Doctor Dialog */}
      <Dialog open={editDialogOpen} onClose={() => setEditDialogOpen(false)} maxWidth="md" fullWidth>
        <DialogTitle>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Edit /> Edit Doctor
          </Box>
        </DialogTitle>
        <DialogContent>
          <Grid container spacing={2} sx={{ mt: 1 }}>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="First Name"
                value={formData.firstName}
                onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Last Name"
                value={formData.lastName}
                onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <FormControl fullWidth>
                <InputLabel>Specialty</InputLabel>
                <Select
                  value={formData.specialty}
                  onChange={(e) => setFormData({ ...formData, specialty: e.target.value })}
                  label="Specialty"
                >
                  <MenuItem value="Cardiology">Cardiology</MenuItem>
                  <MenuItem value="Neurology">Neurology</MenuItem>
                  <MenuItem value="Orthopedics">Orthopedics</MenuItem>
                  <MenuItem value="Pediatrics">Pediatrics</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Experience (years)"
                type="number"
                value={formData.experience}
                onChange={(e) => setFormData({ ...formData, experience: parseInt(e.target.value) })}
              />
            </Grid>
            <Grid item xs={12}>
              <Divider>Additional Information</Divider>
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Email"
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Phone"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Consultation Duration (minutes)"
                type="number"
                value={formData.consultationDuration}
                onChange={(e) => setFormData({ ...formData, consultationDuration: parseInt(e.target.value) })}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Max Patients Per Day"
                type="number"
                value={formData.maxPatientsPerDay}
                onChange={(e) => setFormData({ ...formData, maxPatientsPerDay: parseInt(e.target.value) })}
              />
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setEditDialogOpen(false)}>Cancel</Button>
          <Button onClick={handleUpdate} variant="contained">Update Doctor</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default DoctorManagement;