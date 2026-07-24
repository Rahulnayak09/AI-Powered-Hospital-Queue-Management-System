import React, { useState } from 'react';

import {
  Box,
  Card,
  CardContent,
  Typography,
  Grid,
  Button,
  TextField,
  Alert,
  Paper,
  Chip,
  LinearProgress,
  List,
  ListItem,
  ListItemText,
  ListItemAvatar,
  Avatar,
} from '@mui/material';

import {
  LocalHospital,
  Warning,
  Person,
} from '@mui/icons-material';

import toast from 'react-hot-toast';


const EmergencyOverride = () => {

  const [patientId, setPatientId] = useState('');
  const [symptoms, setSymptoms] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [emergencyPatient, setEmergencyPatient] = useState(null);
  const [showAlert, setShowAlert] = useState(false);


  const handleEmergencyActivation = () => {

    if (!patientId || !symptoms) {
      toast.error('Please provide patient ID and symptoms');
      return;
    }

    setIsLoading(true);


    setTimeout(() => {

      setEmergencyPatient({
        id: patientId,
        name: 'Emergency Patient',
        priority: 10,
        symptoms: symptoms,
        time: new Date().toLocaleTimeString(),
        status: 'emergency',
        assignedDoctor: 'Dr. Sarah Smith',
      });


      setShowAlert(true);
      setIsLoading(false);

      toast.error('🚨 Emergency protocol activated!');

    }, 2000);

  };


  const handleAssignDoctor = () => {

    toast.success('Doctor assigned to emergency case');
    setShowAlert(false);

  };


  return (

    <Box sx={{ p:3 }}>

      <Grid container spacing={3}>


        <Grid item xs={12} md={6}>

          <Card sx={{
            bgcolor:'#ffebee',
            border:'2px solid #ef5350'
          }}>


            <CardContent>


              <Box sx={{
                display:'flex',
                alignItems:'center',
                gap:2,
                mb:3
              }}>


                {/* FIXED ICON */}
                <LocalHospital
                  sx={{
                    fontSize:40,
                    color:'error.main'
                  }}
                />


                <Box>

                  <Typography
                    variant="h4"
                    fontWeight={700}
                    color="error"
                  >
                    Emergency Override
                  </Typography>


                  <Typography
                    variant="body2"
                    color="error"
                  >
                    ⚠️ Critical cases only - Highest priority (10)
                  </Typography>

                </Box>


              </Box>


              <Alert severity="error" sx={{mb:3}}>
                This will immediately push the patient to the front of all queues
              </Alert>



              <TextField
                fullWidth
                label="Patient ID"
                value={patientId}
                onChange={(e)=>setPatientId(e.target.value)}
                sx={{mb:2}}
                placeholder="Enter patient ID or name"
              />


              <TextField
                fullWidth
                multiline
                rows={4}
                label="Critical Symptoms"
                value={symptoms}
                onChange={(e)=>setSymptoms(e.target.value)}
                sx={{mb:3}}
                placeholder="Describe the emergency symptoms in detail..."
              />



              <Button
                fullWidth
                variant="contained"
                color="error"
                size="large"
                onClick={handleEmergencyActivation}
                disabled={isLoading}
                startIcon={<Warning />}
              >

                {
                  isLoading
                  ? 'Activating Emergency Protocol...'
                  : 'Activate Emergency Override'
                }

              </Button>



              {
                isLoading && (

                  <Box sx={{mt:2}}>

                    <LinearProgress color="error"/>

                    <Typography
                      variant="caption"
                      sx={{
                        mt:1,
                        display:'block'
                      }}
                    >
                      Alerting emergency team...
                    </Typography>

                  </Box>

                )
              }



            </CardContent>

          </Card>

        </Grid>




        <Grid item xs={12} md={6}>


          <Card>

            <CardContent>


              <Typography
                variant="h6"
                fontWeight={600}
              >
                Emergency Protocol Status
              </Typography>


              <Typography
                variant="body2"
                color="textSecondary"
                sx={{mb:3}}
              >
                Active emergency cases and response teams
              </Typography>



              <Paper
                sx={{
                  p:2,
                  bgcolor:'#fff3e0',
                  mb:2
                }}
              >

                <Typography variant="caption">
                  Active Emergencies
                </Typography>


                <Typography
                  variant="h4"
                  color="error"
                  fontWeight={700}
                >
                  2
                </Typography>


              </Paper>




              <List>


                <ListItem>

                  <ListItemAvatar>

                    <Avatar sx={{bgcolor:'error.main'}}>

                      <Person/>

                    </Avatar>

                  </ListItemAvatar>


                  <ListItemText

                    primary="Patient #1234 - Cardiac Arrest"

                    secondary={
                      <Box sx={{display:'flex',gap:1}}>

                        <Chip
                          label="Priority 10"
                          color="error"
                          size="small"
                        />

                        <Chip
                          label="Dr. Smith"
                          size="small"
                        />

                      </Box>
                    }

                  />

                </ListItem>



              </List>




              {
                showAlert && emergencyPatient && (

                  <Alert
                    severity="error"
                    sx={{mt:2}}
                  >

                    <Typography fontWeight={600}>
                      🚨 New Emergency: {emergencyPatient.name}
                    </Typography>


                    <Typography variant="body2">
                      Symptoms: {emergencyPatient.symptoms}
                    </Typography>


                    <Button
                      size="small"
                      onClick={handleAssignDoctor}
                    >
                      Assign Doctor
                    </Button>


                  </Alert>

                )
              }




            </CardContent>


          </Card>


        </Grid>


      </Grid>


    </Box>

  );

};


export default EmergencyOverride;