import React from 'react';
import { Grid, Card, CardContent, Box, Typography, LinearProgress } from '@mui/material';
import {
  People,
  CalendarToday,
  AccessTime,
  Warning,
  Star,
  MedicalServices,
  TrendingUp,
  TrendingDown
} from '@mui/icons-material';

const StatsCards = ({ stats }) => {
  const cards = [
    {
      title: 'Total Patients',
      value: stats.totalPatients,
      icon: <People sx={{ fontSize: 32 }} />,
      color: '#1976d2',
      trend: '+12%',
      trendUp: true,
    },
    {
      title: 'Today\'s Appointments',
      value: stats.todayAppointments,
      icon: <CalendarToday sx={{ fontSize: 32 }} />,
      color: '#2e7d32',
      trend: '+8%',
      trendUp: true,
    },
    {
      title: 'Average Wait Time',
      value: `${stats.averageWaitTime} min`,
      icon: <AccessTime sx={{ fontSize: 32 }} />,
      color: '#ed6c02',
      trend: '-5%',
      trendUp: false,
    },
    {
      title: 'Emergency Cases',
      value: stats.emergencyCases,
      icon: <Warning sx={{ fontSize: 32 }} />,
      color: '#dc004e',
      trend: '+3%',
      trendUp: true,
    },
    {
      title: 'Patient Satisfaction',
      value: `${stats.patientSatisfaction}/5`,
      icon: <Star sx={{ fontSize: 32 }} />,
      color: '#9c27b0',
      trend: '+0.2',
      trendUp: true,
    },
    {
      title: 'Doctor Utilization',
      value: `${stats.doctorUtilization}%`,
      icon: <MedicalServices sx={{ fontSize: 32 }} />,
      color: '#2e7d32',
      trend: '+5%',
      trendUp: true,
    },
  ];

  return (
    <Grid container spacing={3}>
      {cards.map((card, index) => (
        <Grid item xs={12} sm={6} md={4} key={index}>
          <Card 
            sx={{ 
              height: '100%',
              transition: 'all 0.3s ease',
              '&:hover': {
                transform: 'translateY(-4px)',
                boxShadow: 3,
              },
            }}
          >
            <CardContent>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <Box>
                  <Typography color="textSecondary" variant="caption" fontWeight={500}>
                    {card.title}
                  </Typography>
                  <Typography variant="h4" fontWeight={700} sx={{ mt: 1 }}>
                    {card.value}
                  </Typography>
                </Box>
                <Box
                  sx={{
                    p: 1.5,
                    borderRadius: 2,
                    bgcolor: `${card.color}15`,
                    color: card.color,
                  }}
                >
                  {card.icon}
                </Box>
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center', mt: 2 }}>
                <Box
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    color: card.trendUp ? 'success.main' : 'error.main',
                  }}
                >
                  {card.trendUp ? <TrendingUp sx={{ fontSize: 16 }} /> : <TrendingDown sx={{ fontSize: 16 }} />}
                  <Typography variant="caption" fontWeight={600} sx={{ ml: 0.5 }}>
                    {card.trend}
                  </Typography>
                </Box>
                <Typography variant="caption" color="textSecondary" sx={{ ml: 1 }}>
                  vs last week
                </Typography>
              </Box>
              {card.title === 'Doctor Utilization' && (
                <LinearProgress 
                  variant="determinate" 
                  value={stats.doctorUtilization} 
                  sx={{ mt: 2, height: 6, borderRadius: 3 }}
                />
              )}
            </CardContent>
          </Card>
        </Grid>
      ))}
    </Grid>
  );
};

export default StatsCards;