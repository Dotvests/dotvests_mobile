import apiClient from '../client';
import { ApiResponse } from '../types/api';
import { User } from '../../types/models';

export const userService = {
  // Get user profile
  getProfile: async () => {
    const response = await apiClient.get<ApiResponse<User>>('/api/user');
    return response.data;
  },

  // Update user profile
  updateProfile: async (data: Partial<User>) => {
    const response = await apiClient.put<ApiResponse<User>>(
      '/api/user',
      data
    );
    return response.data;
  },

  // Upload profile image
  uploadProfileImage: async (formData: FormData) => {
    const response = await apiClient.post<ApiResponse<{ url: string }>>(
      '/api/user/avatar',
      formData,
      {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      }
    );
    return response.data;
  },

  // Get user stats
  getUserStats: async () => {
    const response = await apiClient.get<
      ApiResponse<{
        totalPortfolioValue: number;
        totalInvested: number;
        totalGainLoss: number;
        ordersCount: number;
        joinDate: string;
      }>
    >('/api/user/stats');
    return response.data;
  },

  // Get user preferences
  getPreferences: async () => {
    const response = await apiClient.get<
      ApiResponse<{
        notifications: boolean;
        emailAlerts: boolean;
        darkMode: boolean;
        currency: string;
        language: string;
      }>
    >('/api/user/preferences');
    return response.data;
  },

  // Update user preferences
  updatePreferences: async (data: Record<string, any>) => {
    const response = await apiClient.put<ApiResponse<{ message: string }>>(
      '/api/user/preferences',
      data
    );
    return response.data;
  },

  // Verify KYC status
  getKYCStatus: async () => {
    const response = await apiClient.get<
      ApiResponse<{
        status: 'PENDING' | 'VERIFIED' | 'REJECTED';
        submittedAt?: string;
        verifiedAt?: string;
      }>
    >('/api/user/kyc-status');
    return response.data;
  },
};
