import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || '',
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
  },
});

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

// Response interceptor to handle global errors (like token expiration)
api.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
    }
    return Promise.reject(error);
  }
);

export const normalizeProduct = (product) => ({
  ...product,
  image: product?.imageUrl || product?.image || null,
});

export const fetchAvailableProducts = async () => {
  const response = await api.get('/api/products/available');
  const products = Array.isArray(response?.data?.data) ? response.data.data : [];
  return products.map(normalizeProduct);
};

export default api;
