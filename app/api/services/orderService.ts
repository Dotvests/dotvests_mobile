import apiClient from '../client';
import { ApiResponse } from '../types/api';
import {
  Order,
  CreateOrderRequest,
  PaginationParams,
  PaginatedList,
} from '../../types/models';

export const orderService = {
  // Get user's orders
  getOrders: async (params?: PaginationParams) => {
    const response = await apiClient.get<ApiResponse<PaginatedList<Order>>>(
      '/api/orders',
      { params }
    );
    return response.data;
  },

  // Get single order
  getOrder: async (id: string) => {
    const response = await apiClient.get<ApiResponse<Order>>(`/api/orders/${id}`);
    return response.data;
  },

  // Create order (buy/sell)
  createOrder: async (data: CreateOrderRequest) => {
    const response = await apiClient.post<ApiResponse<Order>>(
      '/api/orders',
      data
    );
    return response.data;
  },

  // Update order (cancel, modify)
  updateOrder: async (id: string, data: Partial<CreateOrderRequest>) => {
    const response = await apiClient.put<ApiResponse<Order>>(
      `/api/orders/${id}`,
      data
    );
    return response.data;
  },

  // Cancel order
  cancelOrder: async (id: string) => {
    const response = await apiClient.post<ApiResponse<Order>>(
      `/api/orders/${id}/cancel`
    );
    return response.data;
  },

  // Get order history
  getOrderHistory: async (params?: PaginationParams) => {
    const response = await apiClient.get<ApiResponse<PaginatedList<Order>>>(
      '/api/orders/history',
      { params }
    );
    return response.data;
  },

  // Get pending orders
  getPendingOrders: async () => {
    const response = await apiClient.get<ApiResponse<Order[]>>(
      '/api/orders/pending'
    );
    return response.data;
  },

  // Get completed orders
  getCompletedOrders: async (params?: PaginationParams) => {
    const response = await apiClient.get<ApiResponse<PaginatedList<Order>>>(
      '/api/orders/completed',
      { params }
    );
    return response.data;
  },
};
