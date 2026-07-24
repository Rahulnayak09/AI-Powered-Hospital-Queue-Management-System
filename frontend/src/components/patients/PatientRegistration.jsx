import React, { useState } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  TextField,
  Button,
  Grid,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  FormControlLabel,
  Switch,
  Alert,
  Stepper,
  Step,
  StepLabel,
  Paper,
  Divider,
  Chip,
} from '@mui/material';
import {
  PersonAdd,
  MedicalInformation,
  Assignment,
  CheckCircle,
  Warning,
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';

const steps = ['Patient Information', 'Medical History', 'Triage & Priority'];

const PatientRegistration = () => {
  const navigate = useNavigate();
  const [activeStep, setActiveStep] = useState(0);
  const [formData, setFormData] = useState({
    // Personal Information
    firstName: '',
    lastName: '',
    dateOfBirth: '',
    gender: '',
    phone: '',
    email: '',
    address: '',
    emergencyContact: '',
    // Medical History
    bloodType: '',
    allergies: [],
    chronicConditions: [],
    medications: [],
    previousSurgeries: '',
    familyHistory: '',
    // Triage
    symptoms: '',
    symptomSeverity: '',
    painLevel: '',
    isEmergency: false,
    priorityScore: 0,
  });

  const [errors, setErrors] = useState({});

  const validateStep = () => {
    let valid = true;
    const newErrors = {};

    if (activeStep === 0) {
      if (!formData.firstName) {
        newErrors.firstName = 'First name is required';
        valid = false;
      }
      if (!formData.lastName) {
        newErrors.lastName = 'Last name is required';
        valid = false;
      }
      if (!formData.dateOfBirth) {
        newErrors.dateOfBirth = 'Date of birth is required';
        valid = false;
      }
      if (!formData.phone) {
        newErrors.phone = 'Phone number is required';
        valid = false;
      }
    } else if (activeStep === 1) {
      if (!formData.bloodType) {
        newErrors.bloodType = 'Blood type is required';
        valid = false;
      }
    } else if (activeStep === 2) {
      if (!formData.symptoms) {
        newErrors.symptoms = 'Symptoms description is required';
        valid = false;
      }
    }

    setErrors(newErrors);
    return valid;
  };

  const handleNext = () => {
    if (validateStep()) {
      if (activeStep === steps.length - 1) {
        handleSubmit();
      } else {
        setActiveStep((prev) => prev + 1);
      }
    }
  };

  const handleBack = () => {
    setActiveStep((prev) => prev - 1);
  };

  const handleChange = (field) => (event) => {
    setFormData({
      ...formData,
      [field]: event.target.value,
    });
  };

  const handleEmergencyToggle = (event) => {
    setFormData({
      ...formData,
      isEmergency: event.target.checked,
      priorityScore: event.target.checked ? 10 : 0,
    });
  };

  const handleSubmit = async () => {
    try {
      // Simulate API call
      toast.loading('Registering patient...');
      
      setTimeout(() => {
        toast.dismiss();
        toast.success('Patient registered successfully!');
        navigate('/patients/list');
      }, 1500);
    } catch (error) {
      toast.error('Failed to register patient');
    }
  };

  const getStepContent = (step) => {
    switch (step) {
      case 0:
        return (
          <Grid container spacing={3}>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="First Name"
                value={formData.firstName}
                onChange={handleChange('firstName')}
                error={!!errors.firstName}
                helperText={errors.firstName}
                required
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Last Name"
                value={formData.lastName}
                onChange={handleChange('lastName')}
                error={!!errors.lastName}
                helperText={errors.lastName}
                required
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                type="date"
                label="Date of Birth"
                value={formData.dateOfBirth}
                onChange={handleChange('dateOfBirth')}
                error={!!errors.dateOfBirth}
                helperText={errors.dateOfBirth}
                required
                InputLabelProps={{ shrink: true }}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <FormControl fullWidth>
                <InputLabel>Gender</InputLabel>
                <Select
                  value={formData.gender}
                  onChange={handleChange('gender')}
                  label="Gender"
                >
                  <MenuItem value="male">Male</MenuItem>
                  <MenuItem value="female">Female</MenuItem>
                  <MenuItem value="other">Other</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Phone Number"
                value={formData.phone}
                onChange={handleChange('phone')}
                error={!!errors.phone}
                helperText={errors.phone}
                required
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Email"
                type="email"
                value={formData.email}
                onChange={handleChange('email')}
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Address"
                multiline
                rows={2}
                value={formData.address}
                onChange={handleChange('address')}
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Emergency Contact"
                placeholder="Name and phone number"
                value={formData.emergencyContact}
                onChange={handleChange('emergencyContact')}
              />
            </Grid>
          </Grid>
        );

      case 1:
        return (
          <Grid container spacing={3}>
            <Grid item xs={12} sm={6}>
              <FormControl fullWidth>
                <InputLabel>Blood Type</InputLabel>
                <Select
                  value={formData.bloodType}
                  onChange={handleChange('bloodType')}
                  label="Blood Type"
                  error={!!errors.bloodType}
                >
                  <MenuItem value="A+">A+</MenuItem>
                  <MenuItem value="A-">A-</MenuItem>
                  <MenuItem value="B+">B+</MenuItem>
                  <MenuItem value="B-">B-</MenuItem>
                  <MenuItem value="AB+">AB+</MenuItem>
                  <MenuItem value="AB-">AB-</MenuItem>
                  <MenuItem value="O+">O+</MenuItem>
                  <MenuItem value="O-">O-</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Allergies"
                placeholder="e.g., Penicillin, Peanuts"
                value={formData.allergies.join(', ')}
                onChange={(e) => {
                  setFormData({
                    ...formData,
                    allergies: e.target.value.split(',').map(s => s.trim()).filter(Boolean),
                  });
                }}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Chronic Conditions"
                placeholder="e.g., Diabetes, Hypertension"
                value={formData.chronicConditions.join(', ')}
                onChange={(e) => {
                  setFormData({
                    ...formData,
                    chronicConditions: e.target.value.split(',').map(s => s.trim()).filter(Boolean),
                  });
                }}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Current Medications"
                placeholder="e.g., Metformin 500mg"
                value={formData.medications.join(', ')}
                onChange={(e) => {
                  setFormData({
                    ...formData,
                    medications: e.target.value.split(',').map(s => s.trim()).filter(Boolean),
                  });
                }}
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Previous Surgeries"
                multiline
                rows={2}
                value={formData.previousSurgeries}
                onChange={handleChange('previousSurgeries')}
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Family Medical History"
                multiline
                rows={2}
                value={formData.familyHistory}
                onChange={handleChange('familyHistory')}
              />
            </Grid>
          </Grid>
        );

      case 2:
        return (
          <Grid container spacing={3}>
            <Grid item xs={12}>
              <Alert 
                severity={formData.isEmergency ? 'error' : 'info'}
                icon={formData.isEmergency ? <Warning /> : <MedicalInformation />}
              >
                {formData.isEmergency 
                  ? '⚠️ Emergency Case - Priority Level 10 (Highest)' 
                  : 'Please provide symptom details for priority assessment'}
              </Alert>
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Symptoms Description"
                multiline
                rows={4}
                value={formData.symptoms}
                onChange={handleChange('symptoms')}
                error={!!errors.symptoms}
                helperText={errors.symptoms}
                required
                placeholder="Describe the symptoms in detail..."
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <FormControl fullWidth>
                <InputLabel>Symptom Severity</InputLabel>
                <Select
                  value={formData.symptomSeverity}
                  onChange={handleChange('symptomSeverity')}
                  label="Symptom Severity"
                >
                  <MenuItem value="mild">Mild</MenuItem>
                  <MenuItem value="moderate">Moderate</MenuItem>
                  <MenuItem value="severe">Severe</MenuItem>
                  <MenuItem value="critical">Critical</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} sm={6}>
              <FormControl fullWidth>
                <InputLabel>Pain Level (1-10)</InputLabel>
                <Select
                  value={formData.painLevel}
                  onChange={handleChange('painLevel')}
                  label="Pain Level"
                >
                  {[1,2,3,4,5,6,7,8,9,10].map(level => (
                    <MenuItem key={level} value={level}>{level}</MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12}>
              <FormControlLabel
                control={
                  <Switch
                    checked={formData.isEmergency}
                    onChange={handleEmergencyToggle}
                    color="error"
                  />
                }
                label="Mark as Emergency Case"
              />
              {formData.isEmergency && (
                <Box sx={{ mt: 2, p: 2, bgcolor: '#ffebee', borderRadius: 1 }}>
                  <Typography variant="body2" color="error">
                    ⚠️ Emergency protocol will be activated. The patient will be given highest priority (10).
                  </Typography>
                </Box>
              )}
            </Grid>
            {!formData.isEmergency && (
              <Grid item xs={12}>
                <Paper sx={{ p: 2, bgcolor: '#f5f7fa' }}>
                  <Typography variant="subtitle2" gutterBottom>
                    AI Priority Score Prediction
                  </Typography>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                    <Box sx={{ flex: 1 }}>
                      <LinearProgress
                        variant="determinate"
                        value={formData.priorityScore * 10}
                        sx={{ height: 8, borderRadius: 4 }}
                      />
                    </Box>
                    <Typography variant="h6" color="primary">
                      {formData.priorityScore || 'Pending'}
                    </Typography>
                  </Box>
                  <Typography variant="caption" color="textSecondary">
                    Based on symptoms, severity, and medical history
                  </Typography>
                </Paper>
              </Grid>
            )}
          </Grid>
        );

      default:
        return 'Unknown step';
    }
  };

  return (
    <Box sx={{ p: 3, animation: 'fadeInUp 0.5s ease-out' }}>
      <Card>
        <CardContent sx={{ p: 4 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
            <PersonAdd sx={{ fontSize: 32, color: 'primary.main' }} />
            <Box>
              <Typography variant="h4" fontWeight={700}>
                Patient Registration
              </Typography>
              <Typography variant="body2" color="textSecondary">
                Register a new patient with complete medical information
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
              variant="outlined"
            >
              Back
            </Button>
            <Button
              variant="contained"
              onClick={handleNext}
              startIcon={activeStep === steps.length - 1 ? <CheckCircle /> : null}
              color={activeStep === steps.length - 1 ? 'success' : 'primary'}
            >
              {activeStep === steps.length - 1 ? 'Register Patient' : 'Next'}
            </Button>
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
};

export default PatientRegistration;