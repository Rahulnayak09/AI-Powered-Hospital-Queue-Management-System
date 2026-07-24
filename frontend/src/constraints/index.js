export const APP_CONSTANTS = {
  APP_NAME: 'AI Hospital Management System',
  APP_VERSION: '1.0.0',
  API_BASE_URL: import.meta.env.VITE_API_URL || 'http://localhost:8000',
  WS_BASE_URL: import.meta.env.VITE_WS_URL || 'ws://localhost:8000',
};

export const ROLES = {
  ADMIN: 'admin',
  DOCTOR: 'doctor',
  NURSE: 'nurse',
  STAFF: 'staff',
  RECEPTIONIST: 'receptionist',
};

export const PATIENT_STATUS = {
  ACTIVE: 'active',
  INACTIVE: 'inactive',
  EMERGENCY: 'emergency',
  DISCHARGED: 'discharged',
};

export const APPOINTMENT_STATUS = {
  SCHEDULED: 'scheduled',
  CONFIRMED: 'confirmed',
  IN_PROGRESS: 'in-progress',
  COMPLETED: 'completed',
  CANCELLED: 'cancelled',
  NO_SHOW: 'no-show',
};

export const QUEUE_STATUS = {
  WAITING: 'waiting',
  CALLED: 'called',
  IN_CONSULTATION: 'in-consultation',
  COMPLETED: 'completed',
  LEFT: 'left-without-see',
};

export const PRIORITY = {
  LOW: 1,
  MEDIUM: 5,
  HIGH: 8,
  CRITICAL: 10,
};

export const SPECIALTIES = [
  'Cardiology',
  'Neurology',
  'Orthopedics',
  'Pediatrics',
  'Dermatology',
  'Ophthalmology',
  'ENT',
  'Gynecology',
  'Urology',
  'Psychiatry',
  'Radiology',
  'Pathology',
  'Anesthesiology',
  'Emergency Medicine',
];

export const BLOOD_TYPES = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

export const GENDER = ['Male', 'Female', 'Other'];

export const SYMPTOM_SEVERITY = ['Mild', 'Moderate', 'Severe', 'Critical'];

export const NOTIFICATION_TYPES = {
  REMINDER: 'reminder',
  WAIT_TIME_UPDATE: 'wait_time_update',
  APPOINTMENT_CONFIRMATION: 'appointment_confirmation',
  APPOINTMENT_CANCELLATION: 'appointment_cancellation',
  EMERGENCY_ALERT: 'emergency_alert',
  QUEUE_UPDATE: 'queue_update',
};

export const ROUTES = {
  HOME: '/',
  LOGIN: '/login',
  REGISTER: '/register',
  DASHBOARD: '/dashboard',
  PATIENTS: '/patients',
  PATIENT_REGISTER: '/patients/register',
  PATIENT_LIST: '/patients/list',
  PATIENT_DETAILS: '/patients/:id',
  APPOINTMENTS: '/appointments',
  APPOINTMENT_BOOK: '/appointments/book',
  APPOINTMENT_LIST: '/appointments/list',
  APPOINTMENT_CALENDAR: '/appointments/calendar',
  QUEUE: '/queue',
  QUEUE_MANAGE: '/queue/manage',
  QUEUE_EMERGENCY: '/queue/emergency',
  DOCTORS: '/doctors',
  DOCTOR_MANAGE: '/doctors/manage',
  DOCTOR_AVAILABILITY: '/doctors/availability',
  ANALYTICS: '/analytics',
  AI_RECOMMENDATIONS: '/ai/recommendations',
  SETTINGS: '/settings',
  UNAUTHORIZED: '/unauthorized',
};