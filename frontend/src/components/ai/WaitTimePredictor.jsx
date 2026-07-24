import React, { useState } from 'react';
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
  LinearProgress,
  Alert,
  Divider,
  List,
  ListItem,
  ListItemText,
  ListItemAvatar,
  Avatar,
} from '@mui/material';
import {
  AccessTime,
  Timeline,
  TrendingUp,
  TrendingDown,
  Person,
  MedicalServices,
  Schedule,
} from '@mui/icons-material';
import toast from 'react-hot-toast';
import { format, addHours } from 'date-fns';

const WaitTimePredictor = () => {
  const [loading, setLoading] = useState(false);
  const [prediction, setPrediction] = useState(null);
  const [formData, setFormData] = useState({
    department: '',
    priority: 5,
    timeOfDay: '',
    dayOfWeek: '',
    queueLength: '',
    doctorsAvailable: '',
  });

  const departments = ['Cardiology', 'Neurology', 'Orthopedics', 'Pediatrics', 'Emergency'];

  const handleChange = (field) => (event) => {
    setFormData({
      ...formData,
      [field]: event.target.value,
    });
  };

  const handlePredict = () => {
    // Validate
    if (!formData.department || !formData.queueLength || !formData.doctorsAvailable) {
      toast.error('Please fill in all required fields');
      return;
    }

    setLoading(true);
    // Simulate AI prediction
    setTimeout(() => {
      const baseWait = Math.floor(Math.random() * 30) + 10;
      const peakMultiplier = formData.timeOfDay === 'peak' ? 1.5 : 
                            formData.timeOfDay === 'off-peak' ? 0.8 : 1;
      const dayMultiplier = formData.dayOfWeek === 'weekend' ? 0.7 : 1;
      const queueFactor = Math.ceil(parseInt(formData.queueLength) / 3);
      const doctorFactor = Math.ceil(1 / parseInt(formData.doctorsAvailable));

      const waitTime = Math.ceil(baseWait * peakMultiplier * dayMultiplier + queueFactor * doctorFactor);
      
      const peakHours = ['08:00-10:00', '14:00-16:00'];
      const currentTime = new Date();
      const estimatedTime = addHours(currentTime, waitTime / 60);

      setPrediction({
        waitTime,
        peakHours,
        estimatedTime: format(estimatedTime, 'h:mm a'),
        factors: [
          { name: 'Current Queue', impact: Math.ceil(queueFactor / 5 * 100), value: `${formData.queueLength} patients` },
          { name: 'Available Doctors', impact: Math.ceil((5 - parseInt(formData.doctorsAvailable)) / 5 * 100), value: `${formData.doctorsAvailable} doctors` },
          { name: 'Time of Day', impact: formData.timeOfDay === 'peak' ? 80 : 40, value: formData.timeOfDay },
          { name: 'Day of Week', impact: formData.dayOfWeek === 'weekend' ? 30 : 60, value: formData.dayOfWeek },
        ],
        recommendation: waitTime > 60 ? 'Consider visiting during off-peak hours' :
                        waitTime > 30 ? 'Moderate wait time expected' :
                        'Short wait time expected',
        status: waitTime > 60 ? 'High' : waitTime > 30 ? 'Moderate' : 'Low',
      });
      setLoading(false);
      toast.success('Wait time prediction completed');
    }, 2000);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'High': return 'error';
      case 'Moderate': return 'warning';
      case 'Low': return 'success';
      default: return 'info';
    }
  };

  return (
    <Box sx={{ p: 3, animation: 'fadeInUp 0.5s ease-out' }}>
      <Grid container spacing={3}>
        {/* Input Form */}
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
                <AccessTime sx={{ fontSize: 32, color: 'primary.main' }} />
                <Typography variant="h5" fontWeight={700}>
                  Wait Time Predictor
                </Typography>
              </Box>

              <Grid container spacing={2}>
                <Grid item xs={12}>
                  <FormControl fullWidth>
                    <InputLabel>Department</InputLabel>
                    <Select
                      value={formData.department}
                      onChange={handleChange('department')}
                      label="Department"
                      required
                    >
                      {departments.map((dept) => (
                        <MenuItem key={dept} value={dept}>{dept}</MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                </Grid>
                <Grid item xs={12} sm={6}>
                  <FormControl fullWidth>
                    <InputLabel>Priority Level</InputLabel>
                    <Select
                      value={formData.priority}
                      onChange={handleChange('priority')}
                      label="Priority Level"
                    >
                      {[1,2,3,4,5,6,7,8,9,10].map((p) => (
                        <MenuItem key={p} value={p}>
                          {p} - {p >= 8 ? 'Critical' : p >= 6 ? 'High' : p >= 4 ? 'Medium' : 'Low'}
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                </Grid>
                <Grid item xs={12} sm={6}>
                  <FormControl fullWidth>
                    <InputLabel>Time of Day</InputLabel>
                    <Select
                      value={formData.timeOfDay}
                      onChange={handleChange('timeOfDay')}
                      label="Time of Day"
                    >
                      <MenuItem value="peak">Peak (8-10 AM, 2-4 PM)</MenuItem>
                      <MenuItem value="off-peak">Off-Peak</MenuItem>
                      <MenuItem value="evening">Evening</MenuItem>
                    </Select>
                  </FormControl>
                </Grid>
                <Grid item xs={12} sm={6}>
                  <FormControl fullWidth>
                    <InputLabel>Day of Week</InputLabel>
                    <Select
                      value={formData.dayOfWeek}
                      onChange={handleChange('dayOfWeek')}
                      label="Day of Week"
                    >
                      <MenuItem value="weekday">Weekday</MenuItem>
                      <MenuItem value="weekend">Weekend</MenuItem>
                    </Select>
                  </FormControl>
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    type="number"
                    label="Current Queue Length"
                    value={formData.queueLength}
                    onChange={handleChange('queueLength')}
                    required
                  />
                </Grid>
                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    type="number"
                    label="Available Doctors"
                    value={formData.doctorsAvailable}
                    onChange={handleChange('doctorsAvailable')}
                    required
                  />
                </Grid>
                <Grid item xs={12}>
                  <Button
                    fullWidth
                    variant="contained"
                    size="large"
                    onClick={handlePredict}
                    disabled={loading}
                    startIcon={<Timeline />}
                  >
                    {loading ? 'Calculating...' : 'Predict Wait Time'}
                  </Button>
                </Grid>
              </Grid>
            </CardContent>
          </Card>
        </Grid>

        {/* Results */}
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" fontWeight={600} gutterBottom>
                Prediction Results
              </Typography>

              {!prediction ? (
                <Box sx={{ textAlign: 'center', py: 4 }}>
                  <AccessTime sx={{ fontSize: 80, color: 'text.secondary' }} />
                  <Typography variant="body2" color="textSecondary">
                    Enter patient and queue data to predict wait time
                  </Typography>
                </Box>
              ) : (
                <Box>
                  {/* Wait Time Display */}
                  <Paper
                    sx={{
                      p: 3,
                      textAlign: 'center',
                      bgcolor: `${getStatusColor(prediction.status)}.light`,
                      mb: 3,
                    }}
                  >
                    <Typography variant="caption" color="textSecondary">
                      Estimated Wait Time
                    </Typography>
                    <Typography
                      variant="h1"
                      fontWeight={700}
                      color={`${getStatusColor(prediction.status)}.main`}
                    >
                      {prediction.waitTime} min
                    </Typography>
                    <Typography variant="body2">
                      Estimated arrival: {prediction.estimatedTime}
                    </Typography>
                    <Chip
                      label={`${prediction.status} Wait Time`}
                      color={getStatusColor(prediction.status)}
                      sx={{ mt: 1 }}
                    />
                  </Paper>

                  <Alert severity="info" sx={{ mb: 2 }}>
                    <Typography variant="body2">{prediction.recommendation}</Typography>
                  </Alert>

                  <Divider sx={{ my: 2 }} />

                  <Typography variant="subtitle2" gutterBottom>
                    Factors Affecting Wait Time
                  </Typography>
                  {prediction.factors.map((factor, index) => (
                    <Box key={index} sx={{ mb: 1.5 }}>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                        <Typography variant="body2">{factor.name}</Typography>
                        <Typography variant="body2" fontWeight={600}>
                          {factor.impact}%
                        </Typography>
                      </Box>
                      <LinearProgress
                        variant="determinate"
                        value={factor.impact}
                        sx={{ height: 4, borderRadius: 2 }}
                        color={factor.impact >= 70 ? 'error' : factor.impact >= 50 ? 'warning' : 'success'}
                      />
                      <Typography variant="caption" color="textSecondary">
                        {factor.value}
                      </Typography>
                    </Box>
                  ))}

                  <Divider sx={{ my: 2 }} />

                  <Alert severity="warning">
                    <Typography variant="body2">
                      <strong>Peak Hours:</strong> {prediction.peakHours.join(', ')}
                      <br />
                      <strong>Tip:</strong> Visit during off-peak hours for shorter wait times.
                    </Typography>
                  </Alert>
                </Box>
              )}
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};

export default WaitTimePredictor;