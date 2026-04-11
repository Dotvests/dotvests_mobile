import apiClient from '../client';
import { ApiResponse } from '../types/api';
import {
  PaymentMethod,
  PaymentInitiation,
  PaymentResponse,
} from '../../types/models';

export const paymentService = {
  // Get payment methods
  getPaymentMethods: async () => {
    const response = await apiClient.get<ApiResponse<PaymentMethod[]>>(
      '/api/payment/methods'
    );
    return response.data;
  },

  // Add payment method
  addPaymentMethod: async (data: {
    type: string;
    name: string;
    details: Record<string, any>;
  }) => {
    const response = await apiClient.post<ApiResponse<PaymentMethod>>(
      '/api/payment/methods',
      data
    );
    return response.data;
  },

  // Set default payment method
  setDefaultPaymentMethod: async (methodId: string) => {
    const response = await apiClient.post<ApiResponse<{ message: string }>>(
      `/api/payment/methods/${methodId}/default`
    );
    return response.data;
  },

  // Remove payment method
  removePaymentMethod: async (methodId: string) => {
    const response = await apiClient.delete<ApiResponse<{ message: string }>>(
      `/api/payment/methods/${methodId}`
    );
    return response.data;
  },

  // Initiate payment
  initiatePayment: async (data: PaymentInitiation) => {
    const response = await apiClient.post<ApiResponse<PaymentResponse>>(
      '/api/payment/initiate',
      data
    );
    return response.data;
  },

  // Verify payment
  verifyPayment: async (paymentId: string) => {
    const response = await apiClient.get<
      ApiResponse<{ status: string; amount: number; timestamp: string }>
    >(`/api/payment/${paymentId}/verify`);
    return response.data;
  },

  // Get payment history
  getPaymentHistory: async () => {
    const response = await apiClient.get<
      ApiResponse<
        Array<{
          id: string;
          amount: number;
          status: string;
          timestamp: string;
          description?: string;
        }>
      >
    >('/api/payment/history');
    return response.data;
  },
};
