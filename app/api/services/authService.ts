import apiClient from '../client';
import { ApiResponse } from '../types/api';
import {
  LoginCredentials,
  SignupCredentials,
  AuthResponse,
  User,
} from '../../types/models';

export const authService = {
  login: async (credentials: LoginCredentials) => {
    const response = await apiClient.post<ApiResponse<AuthResponse>>(
      '/api/auth/login',
      credentials
    );
    return response.data;
  },

  signup: async (credentials: SignupCredentials) => {
    const response = await apiClient.post<ApiResponse<AuthResponse>>(
      '/api/auth/register',
      credentials
    );
    return response.data;
  },

  logout: async () => {
    const response = await apiClient.post<ApiResponse<null>>('/api/auth/logout');
    return response.data;
  },

  refreshToken: async () => {
    const response = await apiClient.post<ApiResponse<{ token: string }>>(
      '/api/auth/refresh'
    );
    return response.data;
  },

  getCurrentUser: async () => {
    const response = await apiClient.get<ApiResponse<User>>('/api/auth/me');
    return response.data;
  },

  updateProfile: async (data: Partial<User>) => {
    const response = await apiClient.put<ApiResponse<User>>(
      '/api/auth/profile',
      data
    );
    return response.data;
  },

  changePassword: async (oldPassword: string, newPassword: string) => {
    const response = await apiClient.post<ApiResponse<null>>(
      '/api/auth/change-password',
      { oldPassword, newPassword }
    );
    return response.data;
  },
};
