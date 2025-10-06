import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests if it exists
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Auth API
export const authAPI = {
  register: (userData) => api.post('/auth/register', userData),
  login: (credentials) => api.post('/auth/login', credentials),
  getMe: () => api.get('/auth/me'),
};

// Stock API
export const stockAPI = {
  getStocks: () => api.get('/stocks'),
  getStock: (symbol) => api.get(`/stocks/${symbol}`),
  getStockHistory: (symbol) => api.get(`/stocks/${symbol}/history`),
  createStock: (stockData) => api.post('/stocks', stockData),
};

// Watchlist API
export const watchlistAPI = {
  getWatchlist: () => api.get('/watchlist'),
  addToWatchlist: (symbol) => api.post(`/watchlist/${symbol}`),
  removeFromWatchlist: (symbol) => api.delete(`/watchlist/${symbol}`),
  addPriceAlert: (symbol, targetPrice) => api.post(`/watchlist/${symbol}/alert`, { targetPrice }),
  removePriceAlert: (symbol) => api.delete(`/watchlist/${symbol}/alert`),
};

export default api;
