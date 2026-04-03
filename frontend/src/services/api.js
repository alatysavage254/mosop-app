import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

class ApiService {
  constructor() {
    this.client = axios.create({
      baseURL: API_URL
    });
    
    this.setupInterceptors();
  }
  
  setupInterceptors() {
    // Add JWT token to requests
    this.client.interceptors.request.use(
      (config) => {
        const token = localStorage.getItem('token');
        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
      },
      (error) => Promise.reject(error)
    );
    
    // Handle 401 errors
    this.client.interceptors.response.use(
      (response) => response.data,
      (error) => {
        if (error.response?.status === 401) {
          localStorage.removeItem('token');
          localStorage.removeItem('user');
          window.location.href = '/login';
        }
        return Promise.reject(error);
      }
    );
  }
  
  // Auth
  async login(credentials) {
    const data = await this.client.post('/auth/login', credentials);
    if (data.token) {
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));
    }
    return data;
  }
  
  async register(userData) {
    const data = await this.client.post('/auth/register', userData);
    if (data.token) {
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));
    }
    return data;
  }
  
  async getCurrentUser() {
    return this.client.get('/auth/me');
  }
  
  // Students
  async getStudents() {
    return this.client.get('/students');
  }
  
  async getStudent(id) {
    return this.client.get(`/students/${id}`);
  }
  
  async createStudent(data) {
    return this.client.post('/students', data);
  }
  
  async updateStudent(id, data) {
    return this.client.put(`/students/${id}`, data);
  }
  
  async deleteStudent(id) {
    return this.client.delete(`/students/${id}`);
  }
  
  // Meals
  async getMeals() {
    return this.client.get('/meals');
  }
  
  async createMeal(data) {
    return this.client.post('/meals', data);
  }
  
  async updateMeal(id, data) {
    return this.client.put(`/meals/${id}`, data);
  }
  
  async getMealsByStudent(studentId) {
    return this.client.get(`/meals/student/${studentId}`);
  }
  
  // Suppliers
  async getSuppliers() {
    return this.client.get('/suppliers');
  }
  
  async createSupplier(data) {
    return this.client.post('/suppliers', data);
  }
  
  async updateSupplier(id, data) {
    return this.client.put(`/suppliers/${id}`, data);
  }
  
  async deleteSupplier(id) {
    return this.client.delete(`/suppliers/${id}`);
  }
  
  // Orders
  async getOrders() {
    return this.client.get('/orders');
  }
  
  async createOrder(data) {
    return this.client.post('/orders', data);
  }
  
  async updateOrderStatus(id, status) {
    return this.client.patch(`/orders/${id}/status`, { status });
  }
  
  // Reports
  async getDashboardStats() {
    return this.client.get('/reports/dashboard');
  }
  
  async getMealStatistics(params) {
    return this.client.get('/reports/meals', { params });
  }
  
  async getStudentAttendance() {
    return this.client.get('/reports/attendance');
  }
}

export default new ApiService();
