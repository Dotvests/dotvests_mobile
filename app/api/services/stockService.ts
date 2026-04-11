import apiClient from '../client';
import { ApiResponse } from '../types/api';
import {
  Stock,
  StockDetails,
  PaginationParams,
  PaginatedList,
} from '../../types/models';

export const stockService = {
  // Get all stocks with pagination
  getStocks: async (params?: PaginationParams) => {
    const response = await apiClient.get<ApiResponse<PaginatedList<Stock>>>(
      '/api/stocks',
      { params }
    );
    return response.data;
  },

  // Get single stock details
  getStock: async (id: string) => {
    const response = await apiClient.get<ApiResponse<StockDetails>>(
      `/api/stocks/${id}`
    );
    return response.data;
  },

  // Search stocks
  searchStocks: async (query: string, params?: PaginationParams) => {
    const response = await apiClient.get<ApiResponse<PaginatedList<Stock>>>(
      '/api/stocks/search',
      { params: { ...params, q: query } }
    );
    return response.data;
  },

  // Get trending stocks
  getTrendingStocks: async (limit: number = 10) => {
    const response = await apiClient.get<ApiResponse<Stock[]>>(
      '/api/stocks/trending',
      { params: { limit } }
    );
    return response.data;
  },

  // Get stocks by sector
  getStocksBySector: async (sector: string, params?: PaginationParams) => {
    const response = await apiClient.get<ApiResponse<PaginatedList<Stock>>>(
      `/api/stocks/sector/${sector}`,
      { params }
    );
    return response.data;
  },

  // Get stock price history
  getPriceHistory: async (
    id: string,
    period: 'DAY' | 'WEEK' | 'MONTH' | 'YEAR' | 'ALL' = 'MONTH'
  ) => {
    const response = await apiClient.get<
      ApiResponse<
        Array<{
          date: string;
          price: number;
          high: number;
          low: number;
          volume: number;
        }>
      >
    >(`/api/stocks/${id}/history`, { params: { period } });
    return response.data;
  },

  // Get watchlist (favorite stocks)
  getWatchlist: async () => {
    const response = await apiClient.get<ApiResponse<Stock[]>>(
      '/api/stocks/watchlist'
    );
    return response.data;
  },

  // Add to watchlist
  addToWatchlist: async (stockId: string) => {
    const response = await apiClient.post<ApiResponse<{ message: string }>>(
      '/api/stocks/watchlist',
      { stockId }
    );
    return response.data;
  },

  // Remove from watchlist
  removeFromWatchlist: async (stockId: string) => {
    const response = await apiClient.delete<ApiResponse<{ message: string }>>(
      `/api/stocks/watchlist/${stockId}`
    );
    return response.data;
  },
};
