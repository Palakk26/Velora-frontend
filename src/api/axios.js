import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || '',
  withCredentials: true, // This is crucial for session cookies (JSESSIONID)
  headers: {
    'Content-Type': 'application/json',
  },
});

export default api;
