import axios, { type AxiosError, type InternalAxiosRequestConfig } from 'axios';
import { toast } from 'sonner';

export interface ApiError {
  message: string;
  statusCode: number;
  errors?: Record<string, string[]>;
}

const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || '/api',
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 30000,
});

// Request interceptor – attach JWT token
apiClient.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const token = localStorage.getItem('auth_token');
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor – unwrap data & handle errors
apiClient.interceptors.response.use(
  (response) => response.data,
  (error: AxiosError<ApiError>) => {
    const status = error.response?.status;
    const message =
      error.response?.data?.message || error.message || 'An unexpected error occurred';

    if (status === 401) {
      localStorage.removeItem('auth_token');
      window.location.href = '/lab';
    }

    if (status !== 401) {
      toast.error(message);
    }

    return Promise.reject({
      message,
      statusCode: status || 500,
      errors: error.response?.data?.errors,
    } satisfies ApiError);
  }
);

export default apiClient;
