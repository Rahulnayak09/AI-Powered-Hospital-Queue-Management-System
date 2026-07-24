import React from 'react';
import { Box, Typography, Button, Container } from '@mui/material';
import { Lock } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';

const Unauthorized = () => {
  const navigate = useNavigate();

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: '#f5f7fa',
      }}
    >
      <Container maxWidth="sm">
        <Box sx={{ textAlign: 'center' }}>
          <Lock sx={{ fontSize: 100, color: 'error.main', mb: 2 }} />
          <Typography variant="h4" fontWeight={700} gutterBottom>
            Unauthorized Access
          </Typography>
          <Typography variant="body2" color="textSecondary" sx={{ mb: 4 }}>
            You don't have permission to access this page. Please contact your administrator.
          </Typography>
          <Button
            variant="contained"
            onClick={() => navigate('/dashboard')}
            sx={{ px: 4, py: 1.5 }}
          >
            Go to Dashboard
          </Button>
        </Box>
      </Container>
    </Box>
  );
};

export default Unauthorized;