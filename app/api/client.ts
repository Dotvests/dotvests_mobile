import axios, { AxiosInstance, AxiosError } from 'axios';

import Config from '../constants/Config';

// Get API URL from Config or use environment override
const getAPIBaseURL = () => {
  const url = process.env.EXPO_PUBLIC_API_URL || Config.API_URL;
  console.log('🔗 API Base URL:', url, 'from Config:', Config.API_URL);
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
      async (error: AxiosError) => {
        const originalRequest = error.config;
        
        console.error('❌ API Error:', {
          status: error.response?.status,
          url: error.config?.url,
          message: error.message,
          data: error.response?.data,
        });

        // Handle 401 Unauthorized - Attempt Token Refresh
        if (error.response?.status === 401 && originalRequest && !originalRequest._retry) {
          originalRequest._retry = true;
          
          try {
            const { useAuthStore } = require('../store');
            const { authService } = require('./services/authService');
            
            // Get refresh token from store (which gets it from SecureStore)
            const refreshToken = useAuthStore.getState().refreshToken;
            
            if (refreshToken) {
              console.log('🔄 Attempting silent token refresh...');
              const refreshResponse = await authService.refreshToken(refreshToken);
              
              if (refreshResponse.success && refreshResponse.token) {
                console.log('✨ Token refreshed successfully');
                useAuthStore.getState().setToken(refreshResponse.token);
                
                // Update header and retry
                originalRequest.headers.Authorization = `Bearer ${refreshResponse.token}`;
                return this.client(originalRequest);
              }
            }
          } catch (refreshError) {
            console.error('⚠️ Token refresh failed:', refreshError);
          }
          
          // If refresh failed or no token, logout
          try {
            const { useAuthStore } = require('../store');
            console.log('🔓 Clearing auth - refresh failed or not available');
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
