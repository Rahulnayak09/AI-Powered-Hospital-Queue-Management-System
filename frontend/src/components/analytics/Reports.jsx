import React, { useState, useEffect } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Grid,
  Button,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  TextField,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Alert,
  LinearProgress,
  Divider,
  Tabs,
  Tab,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Tooltip,
} from '@mui/material';
import {
  Download,
  Print,
  Refresh,
  Description,
  Visibility,
  Delete,
  CheckCircle,
  Cancel,
  PictureAsPdf,
  FileCopy,
  InsertDriveFile,
  Analytics,
  TrendingUp,
  People,
  CalendarToday,
  AccessTime,
  MedicalServices,
} from '@mui/icons-material';
import toast from 'react-hot-toast';
import { format } from 'date-fns';

const Reports = () => {
  const [reportType, setReportType] = useState('appointments');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(false);
  const [previewDialog, setPreviewDialog] = useState(false);
  const [selectedReport, setSelectedReport] = useState(null);
  const [tabValue, setTabValue] = useState(0);
  const [generating, setGenerating] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Load saved reports from localStorage
    const savedReports = localStorage.getItem('generatedReports');
    if (savedReports) {
      setReports(JSON.parse(savedReports));
    }

    // Set default date range (last 7 days)
    const today = new Date();
    const lastWeek = new Date(today);
    lastWeek.setDate(lastWeek.getDate() - 7);
    setDateTo(format(today, 'yyyy-MM-dd'));
    setDateFrom(format(lastWeek, 'yyyy-MM-dd'));
  }, []);

  const reportTypes = [
    { value: 'appointments', label: 'Appointments Report', icon: <CalendarToday /> },
    { value: 'patients', label: 'Patient Report', icon: <People /> },
    { value: 'doctors', label: 'Doctor Performance', icon: <MedicalServices /> },
    { value: 'queue', label: 'Queue Analytics', icon: <AccessTime /> },
    { value: 'revenue', label: 'Revenue Report', icon: <TrendingUp /> },
    { value: 'satisfaction', label: 'Patient Satisfaction', icon: <Analytics /> },
  ];

  const handleGenerateReport = () => {
    if (!dateFrom || !dateTo) {
      toast.error('Please select date range');
      return;
    }

    if (new Date(dateFrom) > new Date(dateTo)) {
      toast.error('Start date must be before end date');
      return;
    }

    setGenerating(true);
    setProgress(0);

    // Simulate report generation progress
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 10;
      });
    }, 200);

    // Simulate report generation
    setTimeout(() => {
      clearInterval(interval);
      setProgress(100);

      const newReport = {
        id: Date.now(),
        type: reportType,
        dateFrom,
        dateTo,
        generatedAt: new Date().toISOString(),
        status: 'completed',
        records: Math.floor(Math.random() * 200) + 50,
        size: `${(Math.random() * 5 + 0.5).toFixed(1)} MB`,
        format: 'pdf',
        fileName: `${reportType}_report_${format(new Date(), 'yyyyMMdd_HHmmss')}.pdf`,
        data: generateMockReportData(reportType),
      };

      const updatedReports = [newReport, ...reports];
      setReports(updatedReports);
      localStorage.setItem('generatedReports', JSON.stringify(updatedReports));
      
      setGenerating(false);
      toast.success('Report generated successfully');
    }, 3000);
  };

  const generateMockReportData = (type) => {
    const data = {
      appointments: {
        total: 342,
        completed: 287,
        cancelled: 32,
        noShow: 23,
        byDepartment: [
          { name: 'Cardiology', count: 85 },
          { name: 'Neurology', count: 62 },
          { name: 'Orthopedics', count: 78 },
          { name: 'Pediatrics', count: 54 },
          { name: 'Emergency', count: 63 },
        ],
        byStatus: [
          { status: 'Completed', count: 287 },
          { status: 'Scheduled', count: 45 },
          { status: 'In Progress', count: 10 },
          { status: 'Cancelled', count: 32 },
          { status: 'No Show', count: 23 },
        ],
      },
      patients: {
        total: 1247,
        new: 87,
        active: 892,
        inactive: 268,
        byAge: [
          { range: '0-18', count: 215 },
          { range: '19-35', count: 342 },
          { range: '36-50', count: 287 },
          { range: '51-65', count: 256 },
          { range: '65+', count: 147 },
        ],
        byGender: [
          { gender: 'Male', count: 587 },
          { gender: 'Female', count: 634 },
          { gender: 'Other', count: 26 },
        ],
      },
      doctors: {
        total: 25,
        active: 23,
        averageRating: 4.6,
        topPerformers: [
          { name: 'Dr. Sarah Smith', patients: 245, rating: 4.9 },
          { name: 'Dr. Michael Chen', patients: 210, rating: 4.8 },
          { name: 'Dr. Emily Rodriguez', patients: 198, rating: 4.7 },
        ],
        bySpecialty: [
          { specialty: 'Cardiology', count: 4 },
          { specialty: 'Neurology', count: 3 },
          { specialty: 'Orthopedics', count: 4 },
          { specialty: 'Pediatrics', count: 3 },
          { specialty: 'Emergency', count: 5 },
        ],
      },
    };
    return data[type] || data.appointments;
  };

  const handleDeleteReport = (id) => {
    if (window.confirm('Are you sure you want to delete this report?')) {
      const updatedReports = reports.filter(r => r.id !== id);
      setReports(updatedReports);
      localStorage.setItem('generatedReports', JSON.stringify(updatedReports));
      toast.success('Report deleted');
    }
  };

  const handlePreviewReport = (report) => {
    setSelectedReport(report);
    setPreviewDialog(true);
  };

  const handleDownloadReport = (report) => {
    toast.success(`Downloading ${report.fileName}...`);
    // In production, this would trigger actual file download
    setTimeout(() => {
      toast.success('Download complete');
    }, 2000);
  };

  const handlePrintReport = (report) => {
    toast.success('Preparing report for printing...');
    setTimeout(() => {
      window.print();
    }, 1000);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed': return 'success';
      case 'generating': return 'warning';
      case 'failed': return 'error';
      default: return 'default';
    }
  };

  const getReportTypeIcon = (type) => {
    const found = reportTypes.find(r => r.value === type);
    return found?.icon || <Description />;
  };

  const getReportTypeLabel = (type) => {
    const found = reportTypes.find(r => r.value === type);
    return found?.label || type;
  };

  return (
    <Box sx={{ p: 3, animation: 'fadeInUp 0.5s ease-out' }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Box>
          <Typography variant="h4" fontWeight={700}>
            Reports
          </Typography>
          <Typography variant="body2" color="textSecondary">
            Generate and manage analytics reports
          </Typography>
        </Box>
        <Box sx={{ display: 'flex', gap: 1 }}>
          <Button
            variant="outlined"
            startIcon={<Refresh />}
            onClick={() => {
              const saved = localStorage.getItem('generatedReports');
              if (saved) setReports(JSON.parse(saved));
              toast.success('Reports refreshed');
            }}
          >
            Refresh
          </Button>
        </Box>
      </Box>

      <Grid container spacing={3}>
        {/* Report Generator */}
        <Grid item xs={12} md={4}>
          <Card>
            <CardContent>
              <Typography variant="h6" fontWeight={600} gutterBottom>
                Generate Report
              </Typography>
              
              <FormControl fullWidth sx={{ mb: 2 }}>
                <InputLabel>Report Type</InputLabel>
                <Select
                  value={reportType}
                  onChange={(e) => setReportType(e.target.value)}
                  label="Report Type"
                >
                  {reportTypes.map((type) => (
                    <MenuItem key={type.value} value={type.value}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        {type.icon}
                        {type.label}
                      </Box>
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>

              <TextField
                fullWidth
                type="date"
                label="Date From"
                value={dateFrom}
                onChange={(e) => setDateFrom(e.target.value)}
                InputLabelProps={{ shrink: true }}
                sx={{ mb: 2 }}
              />

              <TextField
                fullWidth
                type="date"
                label="Date To"
                value={dateTo}
                onChange={(e) => setDateTo(e.target.value)}
                InputLabelProps={{ shrink: true }}
                sx={{ mb: 2 }}
              />

              {generating && (
                <Box sx={{ mb: 2 }}>
                  <Typography variant="caption" color="textSecondary">
                    Generating report... {progress}%
                  </Typography>
                  <LinearProgress variant="determinate" value={progress} sx={{ mt: 1 }} />
                </Box>
              )}

              <Button
                fullWidth
                variant="contained"
                onClick={handleGenerateReport}
                disabled={generating}
                startIcon={<Description />}
                size="large"
              >
                {generating ? 'Generating...' : 'Generate Report'}
              </Button>
            </CardContent>
          </Card>
        </Grid>

        {/* Reports List */}
        <Grid item xs={12} md={8}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                <Typography variant="h6" fontWeight={600}>
                  Generated Reports
                </Typography>
                <Chip
                  label={`${reports.length} reports`}
                  size="medium"
                  color="primary"
                  variant="outlined"
                />
              </Box>

              {reports.length === 0 ? (
                <Box sx={{ textAlign: 'center', py: 6 }}>
                  <Description sx={{ fontSize: 80, color: 'text.secondary' }} />
                  <Typography variant="h6" color="textSecondary" gutterBottom>
                    No Reports Generated
                  </Typography>
                  <Typography variant="body2" color="textSecondary">
                    Generate your first report using the form on the left
                  </Typography>
                </Box>
              ) : (
                <TableContainer component={Paper} variant="outlined">
                  <Table>
                    <TableHead>
                      <TableRow sx={{ bgcolor: '#f5f7fa' }}>
                        <TableCell>Report</TableCell>
                        <TableCell>Date Range</TableCell>
                        <TableCell>Records</TableCell>
                        <TableCell>Size</TableCell>
                        <TableCell>Status</TableCell>
                        <TableCell align="center">Actions</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {reports.map((report) => (
                        <TableRow key={report.id} hover>
                          <TableCell>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                              {getReportTypeIcon(report.type)}
                              <Box>
                                <Typography variant="body2" fontWeight={500}>
                                  {getReportTypeLabel(report.type)}
                                </Typography>
                                <Typography variant="caption" color="textSecondary">
                                  {format(new Date(report.generatedAt), 'MMM dd, yyyy HH:mm')}
                                </Typography>
                              </Box>
                            </Box>
                          </TableCell>
                          <TableCell>
                            <Typography variant="caption">
                              {report.dateFrom} to {report.dateTo}
                            </Typography>
                          </TableCell>
                          <TableCell>{report.records}</TableCell>
                          <TableCell>{report.size}</TableCell>
                          <TableCell>
                            <Chip
                              label={report.status}
                              size="small"
                              color={getStatusColor(report.status)}
                              icon={report.status === 'completed' ? <CheckCircle /> : <Cancel />}
                            />
                          </TableCell>
                          <TableCell align="center">
                            <Tooltip title="Preview">
                              <IconButton size="small" onClick={() => handlePreviewReport(report)}>
                                <Visibility />
                              </IconButton>
                            </Tooltip>
                            <Tooltip title="Download">
                              <IconButton size="small" onClick={() => handleDownloadReport(report)}>
                                <Download />
                              </IconButton>
                            </Tooltip>
                            <Tooltip title="Print">
                              <IconButton size="small" onClick={() => handlePrintReport(report)}>
                                <Print />
                              </IconButton>
                            </Tooltip>
                            <Tooltip title="Delete">
                              <IconButton size="small" color="error" onClick={() => handleDeleteReport(report.id)}>
                                <Delete />
                              </IconButton>
                            </Tooltip>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </TableContainer>
              )}
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Preview Dialog */}
      <Dialog 
        open={previewDialog} 
        onClose={() => setPreviewDialog(false)} 
        maxWidth="md" 
        fullWidth
      >
        <DialogTitle>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <Description color="primary" />
              <Typography variant="h6">Report Preview</Typography>
            </Box>
            <Chip
              label={selectedReport?.status}
              size="small"
              color={selectedReport?.status === 'completed' ? 'success' : 'warning'}
            />
          </Box>
        </DialogTitle>
        <DialogContent>
          {selectedReport && (
            <Box>
              <Grid container spacing={2} sx={{ mb: 3 }}>
                <Grid item xs={6}>
                  <Typography variant="caption" color="textSecondary">Report Type</Typography>
                  <Typography fontWeight={500}>
                    {getReportTypeLabel(selectedReport.type)}
                  </Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography variant="caption" color="textSecondary">Date Range</Typography>
                  <Typography>
                    {selectedReport.dateFrom} - {selectedReport.dateTo}
                  </Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography variant="caption" color="textSecondary">Records</Typography>
                  <Typography>{selectedReport.records}</Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography variant="caption" color="textSecondary">Generated</Typography>
                  <Typography>
                    {format(new Date(selectedReport.generatedAt), 'MMM dd, yyyy HH:mm')}
                  </Typography>
                </Grid>
              </Grid>

              <Alert severity="info" sx={{ mb: 2 }}>
                <Typography variant="body2">
                  This is a preview of the report. Download the full report for complete data.
                </Typography>
              </Alert>

              <Divider sx={{ my: 2 }} />

              {/* Report Data Preview */}
              <Paper sx={{ p: 2, bgcolor: '#f5f7fa', maxHeight: 300, overflow: 'auto' }}>
                <Typography variant="subtitle2" gutterBottom>
                  Report Summary
                </Typography>
                <List dense>
                  {selectedReport.data && Object.entries(selectedReport.data).map(([key, value]) => (
                    <ListItem key={key}>
                      <ListItemIcon>
                        <Analytics fontSize="small" />
                      </ListItemIcon>
                      <ListItemText
                        primary={key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}
                        secondary={typeof value === 'object' ? JSON.stringify(value).slice(0, 100) + '...' : String(value)}
                      />
                    </ListItem>
                  ))}
                </List>
              </Paper>
            </Box>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setPreviewDialog(false)}>Close</Button>
          {selectedReport && (
            <>
              <Button 
                variant="outlined" 
                startIcon={<Print />}
                onClick={() => handlePrintReport(selectedReport)}
              >
                Print
              </Button>
              <Button 
                variant="contained" 
                startIcon={<Download />}
                onClick={() => handleDownloadReport(selectedReport)}
              >
                Download
              </Button>
            </>
          )}
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default Reports;