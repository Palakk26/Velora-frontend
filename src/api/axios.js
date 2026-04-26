import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:8080',
  withCredentials: true, // This is crucial for session cookies (JSESSIONID)
  headers: {
    'Content-Type': 'application/json',
  },
});

export default api;
