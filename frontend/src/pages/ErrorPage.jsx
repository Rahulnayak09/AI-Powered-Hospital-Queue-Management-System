import React from 'react';
import { Box, Typography, Button, Container } from '@mui/material';
import { Error as ErrorIcon } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';

const ErrorPage = ({ code = 404, message = 'Page not found' }) => {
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
          <ErrorIcon sx={{ fontSize: 100, color: 'error.main', mb: 2 }} />
          <Typography variant="h1" fontWeight={700} gutterBottom>
            {code}
          </Typography>
          <Typography variant="h5" fontWeight={600} gutterBottom>
            {message}
          </Typography>
          <Typography variant="body2" color="textSecondary" sx={{ mb: 4 }}>
            The page you're looking for doesn't exist or has been moved.
          </Typography>
          <Button
            variant="contained"
            onClick={() => navigate('/')}
            sx={{ px: 4, py: 1.5 }}
          >
            Go Home
          </Button>
        </Box>
      </Container>
    </Box>
  );
};

export default ErrorPage;
