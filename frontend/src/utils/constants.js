export const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';
export const WS_BASE_URL = import.meta.env.VITE_WS_URL || 'ws://localhost:8000';

export const APP_NAME = 'AI Hospital Management System';
export const APP_VERSION = '1.0.0';

export const PATIENT_STATUSES = {
  ACTIVE: 'active',
  INACTIVE: 'inactive',
  EMERGENCY: 'emergency',
  DISCHARGED: 'discharged',
};

export const APPOINTMENT_STATUSES = {
  SCHEDULED: 'scheduled',
  CONFIRMED: 'confirmed',
  IN_PROGRESS: 'in-progress',
  COMPLETED: 'completed',
  CANCELLED: 'cancelled',
  NO_SHOW: 'no-show',
};

export const QUEUE_STATUSES = {
  WAITING: 'waiting',
  CALLED: 'called',
  IN_CONSULTATION: 'in-consultation',
  COMPLETED: 'completed',
  LEFT: 'left-without-see',
};

export const PRIORITY_LEVELS = {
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
];

export const BLOOD_TYPES = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

export const GENDER_OPTIONS = ['Male', 'Female', 'Other'];

export const SYMPTOM_SEVERITY = ['Mild', 'Moderate', 'Severe', 'Critical'];

export const TIME_SLOTS = [
  '09:00', '09:30', '10:00', '10:30', '11:00', '11:30',
  '12:00', '12:30', '13:00', '13:30', '14:00', '14:30',
  '15:00', '15:30', '16:00', '16:30', '17:00',
];

export const NOTIFICATION_TYPES = {
  REMINDER: 'reminder',
  WAIT_TIME_UPDATE: 'wait_time_update',
  APPOINTMENT_CONFIRMATION: 'appointment_confirmation',
  APPOINTMENT_CANCELLATION: 'appointment_cancellation',
  EMERGENCY_ALERT: 'emergency_alert',
};

export const ROLES = {
  ADMIN: 'admin',
  DOCTOR: 'doctor',
  NURSE: 'nurse',
  STAFF: 'staff',
  RECEPTIONIST: 'receptionist',
};