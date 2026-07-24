import React from 'react';
import { Box, Typography, Button, Container, Grid, Card, CardContent, CardMedia } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { 
  LocalHospital, 
  Psychology, 
  Assignment, 
  People,
  AccessTime,
  Security,
  TrendingUp,
} from '@mui/icons-material';

const Home = () => {
  const navigate = useNavigate();

  const features = [
    {
      icon: <Psychology sx={{ fontSize: 60, color: 'primary.main' }} />,
      title: 'AI-Powered Triage',
      description: 'Intelligent priority scoring and doctor recommendations using advanced machine learning.',
    },
    {
      icon: <Assignment sx={{ fontSize: 60, color: 'secondary.main' }} />,
      title: 'Smart Queue Management',
      description: 'Real-time priority queue with dynamic adjustments and emergency override capabilities.',
    },
    {
      icon: <AccessTime sx={{ fontSize: 60, color: 'success.main' }} />,
      title: 'Reduced Wait Times',
      description: 'AI-driven scheduling reduces average patient wait times by up to 40%.',
    },
    {
      icon: <Security sx={{ fontSize: 60, color: 'info.main' }} />,
      title: 'HIPAA Compliant',
      description: 'Enterprise-grade security with full compliance to healthcare regulations.',
    },
  ];

  const stats = [
    { value: '40%', label: 'Reduced Wait Time', icon: <TrendingUp /> },
    { value: '94%', label: 'AI Accuracy', icon: <Psychology /> },
    { value: '10K+', label: 'Patients Served', icon: <People /> },
    { value: '4.8/5', label: 'Patient Satisfaction', icon: <LocalHospital /> },
  ];

  return (
    <Box>
      {/* Hero Section */}
      <Box
        sx={{
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          color: 'white',
          py: 12,
          textAlign: 'center',
        }}
      >
        <Container maxWidth="lg">
          <Typography variant="h1" fontWeight={800} gutterBottom>
            AI Hospital Queue & Appointment Management
          </Typography>
          <Typography variant="h5" sx={{ mb: 4, opacity: 0.9, maxWidth: 700, mx: 'auto' }}>
            Revolutionizing healthcare management with intelligent automation and real-time analytics
          </Typography>
          <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Button
              variant="contained"
              size="large"
              onClick={() => navigate('/login')}
              sx={{
                bgcolor: 'white',
                color: '#667eea',
                '&:hover': { bgcolor: '#f5f5f5' },
                px: 4,
                py: 1.5,
                fontWeight: 700,
                borderRadius: 2,
              }}
            >
              Get Started
            </Button>
            <Button
              variant="outlined"
              size="large"
              sx={{
                borderColor: 'white',
                color: 'white',
                '&:hover': { borderColor: 'white', bgcolor: 'rgba(255,255,255,0.1)' },
                px: 4,
                py: 1.5,
                fontWeight: 700,
                borderRadius: 2,
              }}
            >
              Learn More
            </Button>
          </Box>
        </Container>
      </Box>

      {/* Stats Section */}
      <Container maxWidth="lg" sx={{ py: 8 }}>
        <Grid container spacing={3}>
          {stats.map((stat, index) => (
            <Grid item xs={12} sm={6} md={3} key={index}>
              <Card sx={{ textAlign: 'center', p: 3, height: '100%' }}>
                <CardContent>
                  <Box sx={{ color: 'primary.main', mb: 1 }}>{stat.icon}</Box>
                  <Typography variant="h3" fontWeight={700} color="primary">
                    {stat.value}
                  </Typography>
                  <Typography variant="body2" color="textSecondary">
                    {stat.label}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* Features Section */}
      <Box sx={{ bgcolor: '#f5f7fa', py: 8 }}>
        <Container maxWidth="lg">
          <Typography variant="h3" fontWeight={700} textAlign="center" gutterBottom>
            Why Choose AI Hospital System?
          </Typography>
          <Typography variant="body1" color="textSecondary" textAlign="center" sx={{ mb: 6, maxWidth: 600, mx: 'auto' }}>
            Our AI-powered platform transforms healthcare management with intelligent automation
          </Typography>
          <Grid container spacing={4}>
            {features.map((feature, index) => (
              <Grid item xs={12} sm={6} md={3} key={index}>
                <Card sx={{ height: '100%', textAlign: 'center', p: 3 }}>
                  <CardContent>
                    <Box sx={{ mb: 2 }}>{feature.icon}</Box>
                    <Typography variant="h6" fontWeight={600} gutterBottom>
                      {feature.title}
                    </Typography>
                    <Typography variant="body2" color="textSecondary">
                      {feature.description}
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* CTA Section */}
      <Box sx={{ py: 8, textAlign: 'center' }}>
        <Container maxWidth="md">
          <Typography variant="h4" fontWeight={700} gutterBottom>
            Ready to Transform Your Hospital Management?
          </Typography>
          <Typography variant="body1" color="textSecondary" sx={{ mb: 4 }}>
            Join thousands of healthcare providers using AI to improve patient care
          </Typography>
          <Button
            variant="contained"
            size="large"
            onClick={() => navigate('/register')}
            sx={{
              px: 6,
              py: 2,
              borderRadius: 2,
              fontWeight: 700,
              fontSize: '1.1rem',
            }}
          >
            Start Free Trial
          </Button>
        </Container>
      </Box>
    </Box>
  );
};

export default Home;