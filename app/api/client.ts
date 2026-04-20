import axios, { AxiosInstance, AxiosError } from 'axios';

// Get API URL from environment or use default
const getAPIBaseURL = () => {
  const url = process.env.EXPO_PUBLIC_API_URL || 'http://localhost:3000';
  console.log('🔗 API Base URL:', url, 'from env:', process.env.EXPO_PUBLIC_API_URL);
  return url;
};

const API_BASE_URL = getAPIBaseURL();

class APIClient {
  private client: AxiosInstance;

  constructor() {
    this.client = axios.create({
      baseURL: API_BASE_URL,
      timeout: 30000,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    // Add request interceptor for auth tokens
    this.client.interceptors.request.use(
      (config) => {
        // Add auth token from storage
        try {
          const { useAuthStore } = require('../store');
          const token = useAuthStore.getState().token;
          if (token) {
            config.headers.Authorization = `Bearer ${token}`;
            console.log('🔐 Auth token added to request');
          }
        } catch (error) {
          // Store not initialized yet
        }
        return config;
      },
      (error) => {
        return Promise.reject(error);
      }
    );

    // Add response interceptor for error handling
    this.client.interceptors.response.use(
      (response) => {
        console.log('✅ API Response:', response.status, response.config.url);
        return response;
      },
      (error: AxiosError) => {
        console.error('❌ API Error:', {
          status: error.response?.status,
          url: error.config?.url,
          message: error.message,
          data: error.response?.data,
        });

        if (error.response?.status === 401) {
          // Handle unauthorized
          try {
            const { useAuthStore } = require('../store');
            console.log('🔓 Clearing auth - token expired or invalid');
            useAuthStore.getState().logout();
          } catch (err) {
            // Store not initialized
          }
        }
        return Promise.reject(error);
      }
    );
  }

  getInstance(): AxiosInstance {
    return this.client;
  }
}

export const apiClient = new APIClient();
export default apiClient.getInstance();
