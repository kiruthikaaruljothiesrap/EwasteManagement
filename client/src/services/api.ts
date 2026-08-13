import axios from 'axios';
import { auth } from '../firebase/config';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

export const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use(async (config) => {
  try {
    const currentUser = auth.currentUser;
    if (currentUser) {
      const token = await currentUser.getIdToken();
      config.headers.Authorization = `Bearer ${token}`;
    } else {
      // Check local stored session token for demo fallback mode
      const demoToken = localStorage.getItem('ecoloop_token');
      if (demoToken) {
        config.headers.Authorization = `Bearer ${demoToken}`;
      }
    }
  } catch (err) {
    console.error('Error fetching auth token for request', err);
  }
  return config;
});
