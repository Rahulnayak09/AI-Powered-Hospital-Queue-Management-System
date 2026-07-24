import React, { useState, useEffect } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Grid,
  Paper,
  Chip,
  Button,
  LinearProgress,
  List,
  ListItem,
  ListItemText,
  ListItemAvatar,
  Avatar,
  Divider,
  Alert,
  IconButton,
  Tooltip,
} from '@mui/material';
import {
  Psychology,
  Person,
  Star,
  TrendingUp,
  AccessTime,
  MedicalServices,
  ThumbUp,
  ThumbDown,
  Refresh,
  Info,
} from '@mui/icons-material';
import { LineChart, Line, XAxis, YAxis, Tooltip as RechartsTooltip, ResponsiveContainer } from 'recharts';
import toast from 'react-hot-toast';

const AIRecommendations = () => {
  const [recommendations, setRecommendations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [insights, setInsights] = useState(null);

  useEffect(() => {
    fetchRecommendations();
  }, []);

  const fetchRecommendations = () => {
    setLoading(true);
    // Simulate AI recommendations
    setTimeout(() => {
      const mockRecommendations = [
        {
          id: 1,
          patient: 'John Doe',
          condition: 'Cardiovascular Disease',
          recommendedDoctor: 'Dr. Sarah Smith',
          confidence: 95,
          reason: 'Best match for cardiac conditions with 12 years experience',
          priority: 8,
          urgency: 'High',
          waitTimeReduction: 40,
        },
        {
          id: 2,
          patient: 'Jane Smith',
          condition: 'Neurological Disorder',
          recommendedDoctor: 'Dr. Michael Chen',
          confidence: 88,
          reason: 'Specialist in neurology with excellent patient reviews',
          priority: 6,
          urgency: 'Medium',
          waitTimeReduction: 35,
        },
        {
          id: 3,
          patient: 'Bob Johnson',
          condition: 'Orthopedic Injury',
          recommendedDoctor: 'Dr. Emily Rodriguez',
          confidence: 92,
          reason: 'Expert in sports medicine and orthopedic surgery',
          priority: 7,
          urgency: 'High',
          waitTimeReduction: 45,
        },
      ];

      setRecommendations(mockRecommendations);
      setInsights({
        totalPredictions: 156,
        accuracy: 94.2,
        avgConfidence: 87.5,
        waitTimeReduction: 38,
        topFactors: [
          { factor: 'Specialty Match', impact: 85 },
          { factor: 'Availability', impact: 72 },
          { factor: 'Patient History', impact: 68 },
          { factor: 'Urgency Level', impact: 65 },
        ],
        trends: [
          { day: 'Mon', accuracy: 92 },
          { day: 'Tue', accuracy: 94 },
          { day: 'Wed', accuracy: 93 },
          { day: 'Thu', accuracy: 96 },
          { day: 'Fri', accuracy: 95 },
          { day: 'Sat', accuracy: 91 },
          { day: 'Sun', accuracy: 88 },
        ],
      });
      setLoading(false);
    }, 1500);
  };

  const handleRecommend = (recommendation) => {
    toast.success(`Recommended ${recommendation.recommendedDoctor} for ${recommendation.patient}`);
  };

  const handleFeedback = (recommendation, isPositive) => {
    toast.success(
      isPositive 
        ? 'Thanks for your feedback! We\'ll improve our recommendations.'
        : 'We\'ll review this recommendation to improve accuracy.'
    );
  };

  if (loading) {
    return (
      <Box sx={{ p: 3, display: 'flex', justifyContent: 'center', alignItems: 'center', height: '50vh' }}>
        <Box sx={{ textAlign: 'center' }}>
          <div className="spinner" />
          <Typography sx={{ mt: 2 }}>Generating AI Recommendations...</Typography>
        </Box>
      </Box>
    );
  }

  return (
    <Box sx={{ p: 3, animation: 'fadeInUp 0.5s ease-out' }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Box>
          <Typography variant="h4" fontWeight={700}>
            AI Recommendations
          </Typography>
          <Typography variant="body2" color="textSecondary">
            AI-powered doctor recommendations and insights
          </Typography>
        </Box>
        <Button startIcon={<Refresh />} variant="outlined" onClick={fetchRecommendations}>
          Refresh
        </Button>
      </Box>

      {/* AI Insights Cards */}
      <Grid container spacing={3} sx={{ mb: 3 }}>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Typography variant="caption" color="textSecondary">Total Predictions</Typography>
              <Typography variant="h4" fontWeight={700}>{insights.totalPredictions}</Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Typography variant="caption" color="textSecondary">Accuracy Rate</Typography>
              <Typography variant="h4" fontWeight={700} color="success.main">
                {insights.accuracy}%
              </Typography>
              <LinearProgress 
                variant="determinate" 
                value={insights.accuracy} 
                sx={{ mt: 1, height: 6, borderRadius: 3 }}
              />
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Typography variant="caption" color="textSecondary">Avg. Confidence</Typography>
              <Typography variant="h4" fontWeight={700} color="info.main">
                {insights.avgConfidence}%
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Typography variant="caption" color="textSecondary">Wait Time Reduction</Typography>
              <Typography variant="h4" fontWeight={700} color="warning.main">
                {insights.waitTimeReduction}%
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      <Grid container spacing={3}>
        {/* Recommendations List */}
        <Grid item xs={12} md={8}>
          <Card>
            <CardContent>
              <Typography variant="h6" fontWeight={600} gutterBottom>
                Active Recommendations
              </Typography>
              <List>
                {recommendations.map((rec, index) => (
                  <React.Fragment key={rec.id}>
                    <ListItem
                      sx={{
                        bgcolor: index % 2 === 0 ? '#f8f9fa' : 'transparent',
                        borderRadius: 1,
                        py: 2,
                      }}
                      secondaryAction={
                        <Box sx={{ display: 'flex', gap: 1 }}>
                          <Tooltip title="Recommend">
                            <IconButton 
                              color="primary"
                              onClick={() => handleRecommend(rec)}
                            >
                              <ThumbUp />
                            </IconButton>
                          </Tooltip>
                          <Tooltip title="Not helpful">
                            <IconButton 
                              color="error"
                              onClick={() => handleFeedback(rec, false)}
                            >
                              <ThumbDown />
                            </IconButton>
                          </Tooltip>
                        </Box>
                      }
                    >
                      <ListItemAvatar>
                        <Avatar sx={{ bgcolor: rec.priority >= 7 ? 'error.main' : 'primary.main' }}>
                          <Person />
                        </Avatar>
                      </ListItemAvatar>
                      <ListItemText
                        primary={
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flexWrap: 'wrap' }}>
                            <Typography fontWeight={600}>{rec.patient}</Typography>
                            <Chip
                              label={`Priority ${rec.priority}`}
                              size="small"
                              color={rec.priority >= 7 ? 'error' : 'primary'}
                            />
                            <Chip
                              label={rec.urgency}
                              size="small"
                              color={rec.urgency === 'High' ? 'error' : 'warning'}
                            />
                          </Box>
                        }
                        secondary={
                          <Box sx={{ mt: 1 }}>
                            <Typography variant="body2" color="textSecondary">
                              <strong>Condition:</strong> {rec.condition}
                            </Typography>
                            <Typography variant="body2" color="textSecondary">
                              <strong>Recommended:</strong> {rec.recommendedDoctor}
                            </Typography>
                            <Typography variant="caption" display="block" color="textSecondary" sx={{ mt: 0.5 }}>
                              <Info sx={{ fontSize: 14, verticalAlign: 'middle', mr: 0.5 }} />
                              {rec.reason}
                            </Typography>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mt: 1 }}>
                              <Chip
                                label={`${rec.confidence}% match`}
                                size="small"
                                color="success"
                                icon={<Star />}
                              />
                              <Chip
                                label={`-${rec.waitTimeReduction}% wait time`}
                                size="small"
                                color="info"
                                icon={<AccessTime />}
                              />
                            </Box>
                          </Box>
                        }
                      />
                    </ListItem>
                    {index < recommendations.length - 1 && <Divider />}
                  </React.Fragment>
                ))}
              </List>
            </CardContent>
          </Card>
        </Grid>

        {/* AI Insights Panel */}
        <Grid item xs={12} md={4}>
          <Card>
            <CardContent>
              <Typography variant="h6" fontWeight={600} gutterBottom>
                AI Insights
              </Typography>
              
              <Box sx={{ mb: 3 }}>
                <Typography variant="subtitle2" gutterBottom>
                  Accuracy Trend
                </Typography>
                <ResponsiveContainer width="100%" height={150}>
                  <LineChart data={insights.trends}>
                    <XAxis dataKey="day" hide />
                    <YAxis hide />
                    <RechartsTooltip />
                    <Line 
                      type="monotone" 
                      dataKey="accuracy" 
                      stroke="#1976d2" 
                      strokeWidth={2}
                      dot={{ fill: '#1976d2' }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </Box>

              <Typography variant="subtitle2" gutterBottom>
                Top Factors
              </Typography>
              <List dense>
                {insights.topFactors.map((factor, index) => (
                  <ListItem key={index}>
                    <ListItemText
                      primary={factor.factor}
                      secondary={
                        <LinearProgress
                          variant="determinate"
                          value={factor.impact}
                          sx={{ height: 4, borderRadius: 2, mt: 0.5 }}
                          color={factor.impact > 75 ? 'success' : 'primary'}
                        />
                      }
                    />
                    <Typography variant="caption" fontWeight={600}>
                      {factor.impact}%
                    </Typography>
                  </ListItem>
                ))}
              </List>

              <Divider sx={{ my: 2 }} />

              <Alert severity="info" icon={<Psychology />}>
                <Typography variant="body2">
                  AI model trained on 10,000+ patient records with 94% accuracy
                </Typography>
              </Alert>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};

export default AIRecommendations;