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
  Slider,
  Paper,
  Chip,
  LinearProgress,
  Alert,
  Divider,
  Tooltip,
} from '@mui/material';
import {
  Psychology,
  Warning,
  CheckCircle,
  Info,
  TrendingUp,
  TrendingDown,
} from '@mui/icons-material';
import toast from 'react-hot-toast';

const PriorityPredictor = () => {
  const [loading, setLoading] = useState(false);
  const [prediction, setPrediction] = useState(null);
  const [formData, setFormData] = useState({
    age: '',
    symptomSeverity: 'moderate',
    chronicConditions: '',
    painLevel: 5,
    timeSinceOnset: '',
    previousVisits: '',
    isEmergency: false,
  });

  const handleChange = (field) => (event) => {
    setFormData({
      ...formData,
      [field]: event.target.value,
    });
  };

  const handleSliderChange = (field) => (event, value) => {
    setFormData({
      ...formData,
      [field]: value,
    });
  };

  const handlePredict = () => {
    // Validate
    if (!formData.age || !formData.timeSinceOnset) {
      toast.error('Please fill in all required fields');
      return;
    }

    setLoading(true);
    // Simulate AI prediction
    setTimeout(() => {
      const priority = Math.floor(Math.random() * 5) + 5;
      const factors = [
        { name: 'Symptom Severity', impact: 85, value: formData.symptomSeverity },
        { name: 'Pain Level', impact: 75, value: formData.painLevel },
        { name: 'Age Factor', impact: 60, value: formData.age },
        { name: 'Time Since Onset', impact: 55, value: formData.timeSinceOnset },
      ];

      setPrediction({
        priority,
        factors,
        confidence: 87,
        recommendation: priority >= 8 ? 'High priority - Immediate attention required' :
                       priority >= 6 ? 'Moderate priority - Should be seen within 30 minutes' :
                       'Low priority - Can be scheduled for routine care',
        waitTime: priority >= 8 ? '0-5 minutes' :
                  priority >= 6 ? '15-30 minutes' :
                  '45+ minutes',
      });
      setLoading(false);
      toast.success('Priority prediction completed');
    }, 2000);
  };

  const getPriorityColor = (priority) => {
    if (priority >= 8) return 'error';
    if (priority >= 6) return 'warning';
    return 'info';
  };

  const getPriorityLabel = (priority) => {
    if (priority >= 8) return 'Critical';
    if (priority >= 6) return 'High';
    if (priority >= 4) return 'Medium';
    return 'Low';
  };

  return (
    <Box sx={{ p: 3, animation: 'fadeInUp 0.5s ease-out' }}>
      <Grid container spacing={3}>
        {/* Input Form */}
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
                <Psychology sx={{ fontSize: 32, color: 'primary.main' }} />
                <Typography variant="h5" fontWeight={700}>
                  Priority Predictor
                </Typography>
              </Box>

              <Grid container spacing={2}>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    type="number"
                    label="Patient Age"
                    value={formData.age}
                    onChange={handleChange('age')}
                    required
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
                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    label="Chronic Conditions (comma separated)"
                    value={formData.chronicConditions}
                    onChange={handleChange('chronicConditions')}
                    placeholder="e.g., Diabetes, Hypertension"
                  />
                </Grid>
                <Grid item xs={12}>
                  <Typography gutterBottom>
                    Pain Level: {formData.painLevel}/10
                  </Typography>
                  <Slider
                    value={formData.painLevel}
                    onChange={handleSliderChange('painLevel')}
                    min={0}
                    max={10}
                    step={1}
                    marks
                    valueLabelDisplay="auto"
                    color={formData.painLevel >= 7 ? 'error' : 'primary'}
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    type="number"
                    label="Time Since Onset (minutes)"
                    value={formData.timeSinceOnset}
                    onChange={handleChange('timeSinceOnset')}
                    required
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    type="number"
                    label="Previous Emergency Visits"
                    value={formData.previousVisits}
                    onChange={handleChange('previousVisits')}
                  />
                </Grid>
                <Grid item xs={12}>
                  <Button
                    fullWidth
                    variant="contained"
                    size="large"
                    onClick={handlePredict}
                    disabled={loading}
                    startIcon={<Psychology />}
                  >
                    {loading ? 'Analyzing...' : 'Predict Priority'}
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
                  <Psychology sx={{ fontSize: 80, color: 'text.secondary' }} />
                  <Typography variant="body2" color="textSecondary">
                    Fill in the patient data and click Predict
                  </Typography>
                </Box>
              ) : (
                <Box>
                  {/* Priority Score */}
                  <Paper
                    sx={{
                      p: 3,
                      textAlign: 'center',
                      bgcolor: `${getPriorityColor(prediction.priority)}.light`,
                      mb: 3,
                    }}
                  >
                    <Typography variant="caption" color="textSecondary">
                      Predicted Priority Score
                    </Typography>
                    <Typography
                      variant="h1"
                      fontWeight={700}
                      color={`${getPriorityColor(prediction.priority)}.main`}
                    >
                      {prediction.priority}/10
                    </Typography>
                    <Chip
                      label={getPriorityLabel(prediction.priority)}
                      color={getPriorityColor(prediction.priority)}
                      sx={{ mt: 1 }}
                    />
                  </Paper>

                  {/* Confidence */}
                  <Box sx={{ mb: 3 }}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                      <Typography variant="body2">Confidence</Typography>
                      <Typography variant="body2" fontWeight={600}>
                        {prediction.confidence}%
                      </Typography>
                    </Box>
                    <LinearProgress
                      variant="determinate"
                      value={prediction.confidence}
                      sx={{ height: 8, borderRadius: 4 }}
                    />
                  </Box>

                  <Alert severity="info" sx={{ mb: 2 }}>
                    <Typography variant="body2">{prediction.recommendation}</Typography>
                  </Alert>

                  <Alert severity="warning" sx={{ mb: 3 }}>
                    <Typography variant="body2">
                      Estimated Wait Time: <strong>{prediction.waitTime}</strong>
                    </Typography>
                  </Alert>

                  <Divider sx={{ my: 2 }} />

                  <Typography variant="subtitle2" gutterBottom>
                    Key Factors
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
                        color={factor.impact >= 70 ? 'success' : 'primary'}
                      />
                      <Typography variant="caption" color="textSecondary">
                        Value: {factor.value}
                      </Typography>
                    </Box>
                  ))}

                  <Divider sx={{ my: 2 }} />

                  <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                    <Tooltip title="High priority patients need immediate attention">
                      <Chip
                        icon={<Warning />}
                        label="High Priority"
                        size="small"
                        color="error"
                        variant="outlined"
                      />
                    </Tooltip>
                    <Tooltip title="Medium priority patients should be seen within 30 minutes">
                      <Chip
                        icon={<Info />}
                        label="Medium Priority"
                        size="small"
                        color="warning"
                        variant="outlined"
                      />
                    </Tooltip>
                    <Tooltip title="Low priority patients can be scheduled for routine care">
                      <Chip
                        icon={<CheckCircle />}
                        label="Low Priority"
                        size="small"
                        color="info"
                        variant="outlined"
                      />
                    </Tooltip>
                  </Box>
                </Box>
              )}
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};

export default PriorityPredictor;