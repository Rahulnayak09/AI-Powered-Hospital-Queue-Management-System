const config = {
  api: {
    baseUrl: import.meta.env.VITE_API_URL || 'http://localhost:8000',
    wsUrl: import.meta.env.VITE_WS_URL || 'ws://localhost:8000',
    timeout: 30000,
  },
  app: {
    name: 'AI Hospital Management System',
    version: '1.0.0',
  },
  features: {
    enableAI: true,
    enableEmergency: true,
    enableAnalytics: true,
  },
  pagination: {
    defaultPageSize: 10,
    pageSizeOptions: [5, 10, 25, 50, 100],
  },
  upload: {
    maxSize: 5 * 1024 * 1024, // 5MB
    acceptedTypes: ['image/jpeg', 'image/png', 'image/gif'],
  },
  date: {
    format: 'YYYY-MM-DD',
    timeFormat: 'HH:mm',
  },
};

export default config;