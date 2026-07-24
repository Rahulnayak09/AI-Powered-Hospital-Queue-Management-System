import { format, parseISO, differenceInMinutes, isToday, isTomorrow } from 'date-fns';

export const formatDate = (date) => {
  if (!date) return 'N/A';
  const d = typeof date === 'string' ? parseISO(date) : date;
  return format(d, 'MMM dd, yyyy');
};

export const formatDateTime = (date) => {
  if (!date) return 'N/A';
  const d = typeof date === 'string' ? parseISO(date) : date;
  return format(d, 'MMM dd, yyyy h:mm a');
};

export const formatTime = (date) => {
  if (!date) return 'N/A';
  const d = typeof date === 'string' ? parseISO(date) : date;
  return format(d, 'h:mm a');
};

export const getRelativeDate = (date) => {
  if (!date) return 'N/A';
  const d = typeof date === 'string' ? parseISO(date) : date;
  if (isToday(d)) return 'Today';
  if (isTomorrow(d)) return 'Tomorrow';
  return formatDate(d);
};

export const calculateAge = (dateOfBirth) => {
  if (!dateOfBirth) return null;
  const dob = typeof dateOfBirth === 'string' ? parseISO(dateOfBirth) : dateOfBirth;
  const age = differenceInMinutes(new Date(), dob) / (365.25 * 24 * 60);
  return Math.floor(age);
};

export const generateToken = () => {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  let token = '';
  for (let i = 0; i < 6; i++) {
    token += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return token;
};

export const getStatusColor = (status) => {
  const colors = {
    active: '#2e7d32',
    inactive: '#757575',
    emergency: '#d32f2f',
    scheduled: '#ed6c02',
    confirmed: '#1976d2',
    'in-progress': '#1976d2',
    completed: '#2e7d32',
    cancelled: '#757575',
    waiting: '#ed6c02',
    'in-consultation': '#1976d2',
    'no-show': '#757575',
  };
  return colors[status] || '#1976d2';
};

export const getStatusLabel = (status) => {
  return status.split('-').map(word => 
    word.charAt(0).toUpperCase() + word.slice(1)
  ).join(' ');
};

export const validateEmail = (email) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
};

export const validatePhone = (phone) => {
  const re = /^[+]?[(]?[0-9]{3}[)]?[-\s.]?[0-9]{3}[-\s.]?[0-9]{4,6}$/;
  return re.test(phone);
};

export const truncateText = (text, maxLength = 50) => {
  if (!text) return '';
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength) + '...';
};

export const sortByDate = (items, dateKey = 'date', order = 'desc') => {
  return [...items].sort((a, b) => {
    const dateA = new Date(a[dateKey]);
    const dateB = new Date(b[dateKey]);
    return order === 'desc' ? dateB - dateA : dateA - dateB;
  });
};

export const groupBy = (items, key) => {
  return items.reduce((result, item) => {
    const groupKey = item[key];
    if (!result[groupKey]) {
      result[groupKey] = [];
    }
    result[groupKey].push(item);
    return result;
  }, {});
};

export const calculateWaitTime = (queuePosition, avgConsultationTime, doctorsAvailable) => {
  if (doctorsAvailable === 0) return null;
  return Math.ceil((queuePosition * avgConsultationTime) / doctorsAvailable);
};

export const getPriorityLabel = (priority) => {
  if (priority >= 8) return { label: 'Critical', color: 'error' };
  if (priority >= 5) return { label: 'High', color: 'warning' };
  if (priority >= 3) return { label: 'Medium', color: 'info' };
  return { label: 'Low', color: 'success' };
};