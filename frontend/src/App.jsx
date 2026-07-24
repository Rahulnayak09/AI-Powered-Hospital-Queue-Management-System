import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider } from '@mui/material/styles';
import { QueryClient, QueryClientProvider } from 'react-query';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './context/AuthContext';
import { AppProvider } from './context/AppContext';

// Components
import Navbar from './components/common/Navbar';
import Sidebar from './components/common/Sidebar';
import Dashboard from './components/dashboard/Dashboard';
import PatientRegistration from './components/patients/PatientRegistration';
import PatientList from './components/patients/PatientList';
import PatientDetails from './components/patients/PatientDetails';
import AppointmentBooking from './components/appointments/AppointmentBooking';
import AppointmentList from './components/appointments/AppointmentList';
import QueueManagement from './components/queue/QueueManagement';
import EmergencyOverride from './components/queue/EmergencyOverride';
import DoctorManagement from './components/doctors/DoctorManagement';
import DoctorAvailability from './components/doctors/DoctorAvailability';
import AnalyticsDashboard from './components/analytics/AnalyticsDashboard';
import AIRecommendations from './components/ai/AIRecommendations';
import Login from './pages/Login';
import Register from './pages/Register';
import { theme } from './styles/theme';
import './styles/global.css';

const queryClient = new QueryClient();

function App() {
  const [sidebarOpen, setSidebarOpen] = React.useState(true);

  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider theme={theme}>
        <AuthProvider>
          <AppProvider>
            <Router>
              <div className="app-container">
                <Toaster 
                  position="top-right"
                  toastOptions={{
                    duration: 4000,
                    style: {
                      background: '#363636',
                      color: '#fff',
                    },
                  }}
                />
                <Routes>
                  <Route path="/login" element={<Login />} />
                  <Route path="/register" element={<Register />} />
                  <Route path="/*" element={
                    <>
                      <Navbar onMenuClick={() => setSidebarOpen(!sidebarOpen)} />
                      <div style={{ display: 'flex' }}>
                        <Sidebar open={sidebarOpen} />
                        <main style={{ 
                          flex: 1, 
                          padding: '24px',
                          marginLeft: sidebarOpen ? '240px' : '0',
                          transition: 'margin-left 0.3s ease',
                          minHeight: 'calc(100vh - 64px)',
                          background: '#f5f7fa'
                        }}>
                          <Routes>
                            <Route path="/" element={<Dashboard />} />
                            <Route path="/dashboard" element={<Dashboard />} />
                            <Route path="/patients/register" element={<PatientRegistration />} />
                            <Route path="/patients/list" element={<PatientList />} />
                            <Route path="/patients/:id" element={<PatientDetails />} />
                            <Route path="/appointments/book" element={<AppointmentBooking />} />
                            <Route path="/appointments/list" element={<AppointmentList />} />
                            <Route path="/queue/manage" element={<QueueManagement />} />
                            <Route path="/queue/emergency" element={<EmergencyOverride />} />
                            <Route path="/doctors/manage" element={<DoctorManagement />} />
                            <Route path="/doctors/availability" element={<DoctorAvailability />} />
                            <Route path="/analytics" element={<AnalyticsDashboard />} />
                            <Route path="/ai/recommendations" element={<AIRecommendations />} />
                            <Route path="*" element={<Navigate to="/dashboard" />} />
                          </Routes>
                        </main>
                      </div>
                    </>
                  } />
                </Routes>
              </div>
            </Router>
          </AppProvider>
        </AuthProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}

export default App;