import React from 'react';
import {
  Drawer,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  ListItemButton,
  Divider,
  Toolbar,
  Box,
  Typography,
  Chip,
} from '@mui/material';

import {
  Dashboard,
  PersonAdd,
  PersonSearch,
  CalendarToday,
  Queue,
  LocalHospital,
  MedicalServices,
  Analytics,
  Psychology,
  Settings,
  Help,
} from '@mui/icons-material';

import { useNavigate, useLocation } from 'react-router-dom';

const drawerWidth = 240;

const menuItems = [
  { text: 'Dashboard', icon: <Dashboard />, path: '/' },
  { text: 'Patients', icon: <PersonSearch />, path: '/patients/list' },
  { text: 'Register Patient', icon: <PersonAdd />, path: '/patients/register' },
  { text: 'Appointments', icon: <CalendarToday />, path: '/appointments/list' },
  { text: 'Book Appointment', icon: <CalendarToday />, path: '/appointments/book' },
  { text: 'Queue Management', icon: <Queue />, path: '/queue/manage' },
  { text: 'Emergency', icon: <LocalHospital />, path: '/queue/emergency' },
  { text: 'Doctors', icon: <MedicalServices />, path: '/doctors/manage' },
  { text: 'AI Recommendations', icon: <Psychology />, path: '/ai/recommendations' },
  { text: 'Analytics', icon: <Analytics />, path: '/analytics' },
];

const Sidebar = ({ open }) => {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <Drawer
      variant="persistent"
      anchor="left"
      open={open}
      sx={{
        width: drawerWidth,
        flexShrink: 0,
        '& .MuiDrawer-paper': {
          width: drawerWidth,
          boxSizing: 'border-box',
          background: '#1a2332',
          color: '#fff',
        },
      }}
    >
      <Toolbar />

      <Box sx={{ overflow: 'auto', py: 2 }}>

        <Box sx={{ px: 2, mb: 3 }}>
          <Typography 
            variant="caption" 
            color="rgba(255,255,255,0.5)"
          >
            MAIN MENU
          </Typography>
        </Box>


        <List>
          {menuItems.map((item) => (
            <ListItem key={item.text} disablePadding>

              <ListItemButton
                onClick={() => navigate(item.path)}
                selected={location.pathname === item.path}

                sx={{
                  mx: 1,
                  borderRadius: 1,

                  '&.Mui-selected': {
                    background: 'rgba(25,118,210,0.3)',

                    '&:hover': {
                      background: 'rgba(25,118,210,0.4)',
                    },
                  },

                  '&:hover': {
                    background: 'rgba(255,255,255,0.08)',
                  },
                }}
              >

                <ListItemIcon
                  sx={{
                    color: 'rgba(255,255,255,0.7)',
                    minWidth: 40,
                  }}
                >
                  {item.icon}
                </ListItemIcon>


                <ListItemText
                  primary={item.text}
                  primaryTypographyProps={{
                    fontSize: 14,
                    fontWeight:
                      location.pathname === item.path ? 600 : 400,
                  }}
                />


                {item.text === 'Emergency' && (
                  <Chip
                    label="Critical"
                    size="small"
                    sx={{
                      bgcolor: 'error.main',
                      color: 'white',
                      height: 20,
                      fontSize: '0.7rem',
                    }}
                  />
                )}

              </ListItemButton>

            </ListItem>
          ))}
        </List>


        <Divider
          sx={{
            borderColor: 'rgba(255,255,255,0.1)',
            my: 2,
          }}
        />


        <List>

          <ListItem disablePadding>

            <ListItemButton
              sx={{
                mx: 1,
                borderRadius: 1,
              }}
            >

              <ListItemIcon
                sx={{
                  color: 'rgba(255,255,255,0.5)',
                  minWidth:40,
                }}
              >
                <Settings />
              </ListItemIcon>

              <ListItemText primary="Settings" />

            </ListItemButton>

          </ListItem>



          <ListItem disablePadding>

            <ListItemButton
              sx={{
                mx:1,
                borderRadius:1,
              }}
            >

              <ListItemIcon
                sx={{
                  color:'rgba(255,255,255,0.5)',
                  minWidth:40,
                }}
              >
                <Help />
              </ListItemIcon>

              <ListItemText primary="Help & Support" />

            </ListItemButton>

          </ListItem>


        </List>



        <Box
          sx={{
            position:'absolute',
            bottom:16,
            left:16,
            right:16,
          }}
        >

          <Box
            sx={{
              p:2,
              borderRadius:1,
              bgcolor:'rgba(255,255,255,0.05)',
            }}
          >

            <Typography
              variant="caption"
              color="rgba(255,255,255,0.5)"
            >
              System Status
            </Typography>


            <Box
              sx={{
                display:'flex',
                alignItems:'center',
                mt:0.5,
              }}
            >

              <Box
                sx={{
                  width:8,
                  height:8,
                  borderRadius:'50%',
                  bgcolor:'#4caf50',
                  mr:1,
                }}
              />


              <Typography
                variant="body2"
                color="rgba(255,255,255,0.7)"
              >
                All systems operational
              </Typography>


            </Box>


          </Box>


        </Box>


      </Box>

    </Drawer>
  );
};


export default Sidebar;