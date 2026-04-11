import apiClient from '../client';
import { DotvestUser } from './authService';

export const userService = {
  // Get user profile
  getProfile: async () => {
    const response = await apiClient.get<{ success: boolean; user: DotvestUser }>(
      '/api/user/profile'
    );
    return response.data;
  },

  // Update user profile
  updateProfile: async (data: Partial<DotvestUser>) => {
    const response = await apiClient.patch<{ success: boolean; user: DotvestUser }>(
      '/api/user/profile',
      data
    );
    return response.data;
  },

  // Submit KYC
  submitKYC: async (bvn: string, nin: string) => {
    const response = await apiClient.post<{
      success: boolean;
      message: string;
    }>('/api/user/kyc', { bvn, nin });
    return response.data;
  },

  // Get notifications
  getNotifications: async () => {
    const response = await apiClient.get<{
      success: boolean;
      unread_count: number;
      notifications: Array<{
        id: number;
        title: string;
        message: string;
        is_read: number;
      }>;
    }>('/api/user/notifications');
    return response.data;
  },

  // Change password
  changePassword: async (current_password: string, new_password: string) => {
    const response = await apiClient.patch<{ success: boolean; message: string }>(
      '/api/user/change-password',
      { current_password, new_password }
    );
    return response.data;
  },
};
