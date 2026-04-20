import apiClient from '../client';

export interface Stock {
  id: number;
  name: string;
  ticker: string;
  price: number;
  sector?: string;
}

export interface StockDetails extends Stock {
  previous_price: number;
  change?: number;
}

export interface TrendingStock {
  id: number;
  name: string;
  ticker: string;
  expected_apy: number;
  risk_level: string;
  min_investment: number;
  current_price: number;
  icon: string;
  description: string;
}

export const stockService = {
  // Get all stocks
  getStocks: async () => {
    const response = await apiClient.get<{
      success: boolean;
      count: number;
      stocks: Stock[];
    }>('/api/stocks');
    return response.data;
  },

  // Get single stock by ticker
  getStock: async (ticker: string) => {
    const response = await apiClient.get<{
      success: boolean;
      stock: StockDetails;
    }>(`/api/stocks/${ticker}`);
    return response.data;
  },

  // Get trending stocks
  getTrendingStocks: async () => {
    const response = await apiClient.get<{
      success: boolean;
      count: number;
      trending: TrendingStock[];
    }>('/api/stocks/trending/list');
    return response.data;
  },

  // Get watchlist
  getWatchlist: async () => {
    const response = await apiClient.get<{
      success: boolean;
      count: number;
      watchlist: Stock[];
    }>('/api/stocks/watchlist/me');
    return response.data;
  },

  // Add to watchlist
  addToWatchlist: async (stock_id: number) => {
    const response = await apiClient.post<{ success: boolean; message: string }>(
      '/api/stocks/watchlist/add',
      { stock_id }
    );
    return response.data;
  },

  // Remove from watchlist
  removeFromWatchlist: async (stock_id: number) => {
    const response = await apiClient.delete<{ success: boolean; message: string }>(
      `/api/stocks/watchlist/${stock_id}`
    );
    return response.data;
  },
};
