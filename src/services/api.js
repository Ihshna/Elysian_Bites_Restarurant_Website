import axios from 'axios';

const api = axios.create({
  baseURL: process.env.REACT_APP_API_URL || 'http://localhost:5000/api',
});

export const fetchMenu = () => api.get('/menu');
export const createReservation = (data) => api.post('/reservations', data);
export const fetchReservations = () => api.get('/reservations');
export const fetchPromotions = () => api.get('/promotions');
export const createOrder = (data) => api.post('/orders', data);
export const fetchOrders = () => api.get('/orders');

export default api;