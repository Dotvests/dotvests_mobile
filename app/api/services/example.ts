import apiClient from '../client';
import { ApiResponse } from '../../types/api';

// Example service - copy this pattern for other endpoints

export interface StockData {
  id: string;
  symbol: string;
  name: string;
  price: number;
  change: number;
  changePercent: number;
}

export const stockService = {
  // Get all stocks
  getStocks: async () => {
    const response = await apiClient.get<ApiResponse<StockData[]>>('/stocks');
    return response.data;
  },

  // Get single stock
  getStock: async (id: string) => {
    const response = await apiClient.get<ApiResponse<StockData>>(`/stocks/${id}`);
    return response.data;
  },

  // Search stocks
  searchStocks: async (query: string) => {
    const response = await apiClient.get<ApiResponse<StockData[]>>('/stocks/search', {
      params: { q: query },
    });
    return response.data;
  },

  // Buy stock
  buyStock: async (stockId: string, quantity: number) => {
    const response = await apiClient.post<ApiResponse<{ orderId: string }>>(
      '/stocks/buy',
      { stockId, quantity }
    );
    return response.data;
  },

  // Sell stock
  sellStock: async (stockId: string, quantity: number) => {
    const response = await apiClient.post<ApiResponse<{ orderId: string }>>(
      '/stocks/sell',
      { stockId, quantity }
    );
    return response.data;
  },
};
