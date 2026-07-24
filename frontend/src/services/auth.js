import api from './api';
import toast from 'react-hot-toast';

class AuthService {
  constructor() {
    this.token = localStorage.getItem('token');
    this.refreshToken = localStorage.getItem('refreshToken');
    this.user = JSON.parse(localStorage.getItem('user') || 'null');
  }

  async login(username, password) {
    try {
      const response = await api.post('/auth/login', { username, password });
      const { access_token, refresh_token, user } = response.data;
      
      this.setSession(access_token, refresh_token, user);
      return { success: true, user };
    } catch (error) {
      const message = error.response?.data?.detail || 'Login failed';
      toast.error(message);
      return { success: false, error: message };
    }
  }

  async register(userData) {
    try {
      const response = await api.post('/auth/register', userData);
      toast.success('Registration successful! Please login.');
      return { success: true, data: response.data };
    } catch (error) {
      const message = error.response?.data?.detail || 'Registration failed';
      toast.error(message);
      return { success: false, error: message };
    }
  }

  async refreshToken() {
    try {
      const response = await api.post('/auth/refresh', {
        refresh_token: this.refreshToken
      });
      const { access_token, refresh_token, user } = response.data;
      this.setSession(access_token, refresh_token, user);
      return { success: true };
    } catch (error) {
      this.clearSession();
      return { success: false };
    }
  }

  setSession(accessToken, refreshToken, user) {
    this.token = accessToken;
    this.refreshToken = refreshToken;
    this.user = user;
    
    localStorage.setItem('token', accessToken);
    localStorage.setItem('refreshToken', refreshToken);
    localStorage.setItem('user', JSON.stringify(user));
    
    api.defaults.headers.common['Authorization'] = `Bearer ${accessToken}`;
  }

  clearSession() {
    this.token = null;
    this.refreshToken = null;
    this.user = null;
    
    localStorage.removeItem('token');
    localStorage.removeItem('refreshToken');
    localStorage.removeItem('user');
    
    delete api.defaults.headers.common['Authorization'];
  }

  logout() {
    this.clearSession();
    toast.success('Logged out successfully');
    window.location.href = '/login';
  }

  getToken() {
    return this.token;
  }

  getUser() {
    return this.user;
  }

  isAuthenticated() {
    return !!this.token && !!this.user;
  }

  hasRole(role) {
    return this.user?.role === role;
  }

  hasAnyRole(roles) {
    return roles.includes(this.user?.role);
  }
}

export default new AuthService();