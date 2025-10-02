// src/api/axios.ts

import axios from 'axios';
import { CONFIG } from '@/config';

const apiClient = axios.create({
  baseURL: CONFIG.API_BASE_URL,
  withCredentials: true, // 👈 Set this once for all requests
});

export default apiClient;