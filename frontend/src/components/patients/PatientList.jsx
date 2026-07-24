import React, { useState, useEffect } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  TextField,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TablePagination,
  Chip,
  IconButton,
  Avatar,
  Menu,
  MenuItem,
  InputAdornment,
  Paper,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Alert,
} from '@mui/material';
import {
  Search,
  FilterList,
  MoreVert,
  Visibility,
  Edit,
  Delete,
  PersonAdd,
  Warning,
  CheckCircle,
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';

const PatientList = () => {
  const navigate = useNavigate();
  const [patients, setPatients] = useState([]);
  const [filteredPatients, setFilteredPatients] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [anchorEl, setAnchorEl] = useState(null);
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);

  useEffect(() => {
    // Simulated patient data
    const mockPatients = [
      { id: 1, firstName: 'John', lastName: 'Doe', age: 45, gender: 'Male', phone: '+1234567890', status: 'active', priority: 8, lastVisit: '2024-01-15', condition: 'Hypertension' },
      { id: 2, firstName: 'Jane', lastName: 'Smith', age: 32, gender: 'Female', phone: '+1234567891', status: 'active', priority: 5, lastVisit: '2024-01-14', condition: 'Diabetes' },
      { id: 3, firstName: 'Bob', lastName: 'Johnson', age: 67, gender: 'Male', phone: '+1234567892', status: 'emergency', priority: 10, lastVisit: '2024-01-13', condition: 'Cardiac Issues' },
      { id: 4, firstName: 'Alice', lastName: 'Brown', age: 28, gender: 'Female', phone: '+1234567893', status: 'active', priority: 3, lastVisit: '2024-01-12', condition: 'Asthma' },
      { id: 5, firstName: 'Charlie', lastName: 'Wilson', age: 55, gender: 'Male', phone: '+1234567894', status: 'inactive', priority: 6, lastVisit: '2023-12-20', condition: 'Arthritis' },
    ];
    setPatients(mockPatients);
    setFilteredPatients(mockPatients);
  }, []);

  useEffect(() => {
    const filtered = patients.filter(patient => {
      const searchLower = searchTerm.toLowerCase();
      return (
        patient.firstName.toLowerCase().includes(searchLower) ||
        patient.lastName.toLowerCase().includes(searchLower) ||
        patient.phone.includes(searchTerm) ||
        patient.condition.toLowerCase().includes(searchLower)
      );
    });
    setFilteredPatients(filtered);
    setPage(0);
  }, [searchTerm, patients]);

  const handleMenuOpen = (event, patient) => {
    setAnchorEl(event.currentTarget);
    setSelectedPatient(patient);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const handleViewPatient = () => {
    if (selectedPatient) {
      navigate(`/patients/${selectedPatient.id}`);
    }
    handleMenuClose();
  };

  const handleEditPatient = () => {
    toast.success('Edit patient feature coming soon');
    handleMenuClose();
  };

  const handleDeletePatient = () => {
    setDeleteDialogOpen(true);
    handleMenuClose();
  };

  const confirmDelete = () => {
    setPatients(patients.filter(p => p.id !== selectedPatient.id));
    setDeleteDialogOpen(false);
    toast.success('Patient deleted successfully');
  };

  const getStatusChip = (status) => {
    switch (status) {
      case 'active':
        return <Chip label="Active" size="small" color="success" />;
      case 'emergency':
        return <Chip label="Emergency" size="small" color="error" icon={<Warning />} />;
      case 'inactive':
        return <Chip label="Inactive" size="small" color="default" />;
      default:
        return <Chip label={status} size="small" />;
    }
  };

  const getPriorityChip = (priority) => {
    if (priority >= 8) {
      return <Chip label={`High (${priority})`} size="small" color="error" />;
    } else if (priority >= 5) {
      return <Chip label={`Medium (${priority})`} size="small" color="warning" />;
    } else {
      return <Chip label={`Low (${priority})`} size="small" color="info" />;
    }
  };

  return (
    <Box sx={{ p: 3, animation: 'fadeInUp 0.5s ease-out' }}>
      <Card>
        <CardContent>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <Typography variant="h4" fontWeight={700}>
                Patients
              </Typography>
              <Chip label={`${filteredPatients.length} total`} size="medium" />
            </Box>
            <Button
              variant="contained"
              startIcon={<PersonAdd />}
              onClick={() => navigate('/patients/register')}
            >
              Register Patient
            </Button>
          </Box>

          <Box sx={{ display: 'flex', gap: 2, mb: 3 }}>
            <TextField
              placeholder="Search patients..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              sx={{ flex: 1 }}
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

          <TableContainer component={Paper} variant="outlined">
            <Table>
              <TableHead>
                <TableRow sx={{ bgcolor: '#f5f7fa' }}>
                  <TableCell>Patient</TableCell>
                  <TableCell>Age/Gender</TableCell>
                  <TableCell>Contact</TableCell>
                  <TableCell>Condition</TableCell>
                  <TableCell>Priority</TableCell>
                  <TableCell>Status</TableCell>
                  <TableCell>Last Visit</TableCell>
                  <TableCell align="center">Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {filteredPatients
                  .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                  .map((patient) => (
                    <TableRow 
                      key={patient.id}
                      hover
                      sx={{ 
                        '&:hover': { bgcolor: '#f5f7fa' },
                        bgcolor: patient.status === 'emergency' ? '#ffebee' : 'inherit'
                      }}
                    >
                      <TableCell>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                          <Avatar sx={{ bgcolor: 'primary.main' }}>
                            {patient.firstName[0]}{patient.lastName[0]}
                          </Avatar>
                          <Box>
                            <Typography fontWeight={500}>
                              {patient.firstName} {patient.lastName}
                            </Typography>
                            <Typography variant="caption" color="textSecondary">
                              ID: PAT-{String(patient.id).padStart(4, '0')}
                            </Typography>
                          </Box>
                        </Box>
                      </TableCell>
                      <TableCell>
                        {patient.age} years
                        <Typography variant="caption" display="block" color="textSecondary">
                          {patient.gender}
                        </Typography>
                      </TableCell>
                      <TableCell>{patient.phone}</TableCell>
                      <TableCell>{patient.condition}</TableCell>
                      <TableCell>{getPriorityChip(patient.priority)}</TableCell>
                      <TableCell>{getStatusChip(patient.status)}</TableCell>
                      <TableCell>{patient.lastVisit}</TableCell>
                      <TableCell align="center">
                        <IconButton
                          size="small"
                          onClick={(e) => handleMenuOpen(e, patient)}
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
            count={filteredPatients.length}
            page={page}
            onPageChange={(e, newPage) => setPage(newPage)}
            rowsPerPage={rowsPerPage}
            onRowsPerPageChange={(e) => {
              setRowsPerPage(parseInt(e.target.value, 10));
              setPage(0);
            }}
          />

          <Menu
            anchorEl={anchorEl}
            open={Boolean(anchorEl)}
            onClose={handleMenuClose}
          >
            <MenuItem onClick={handleViewPatient}>
              <Visibility sx={{ mr: 1, fontSize: 20 }} /> View Details
            </MenuItem>
            <MenuItem onClick={handleEditPatient}>
              <Edit sx={{ mr: 1, fontSize: 20 }} /> Edit
            </MenuItem>
            <MenuItem onClick={handleDeletePatient} sx={{ color: 'error.main' }}>
              <Delete sx={{ mr: 1, fontSize: 20 }} /> Delete
            </MenuItem>
          </Menu>

          <Dialog open={deleteDialogOpen} onClose={() => setDeleteDialogOpen(false)}>
            <DialogTitle>Confirm Delete</DialogTitle>
            <DialogContent>
              <Alert severity="warning" sx={{ mb: 2 }}>
                This action cannot be undone.
              </Alert>
              <Typography>
                Are you sure you want to delete patient "{selectedPatient?.firstName} {selectedPatient?.lastName}"?
                All associated records will be removed.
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

export default PatientList;