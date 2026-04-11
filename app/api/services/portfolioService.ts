import apiClient from '../client';
import { ApiResponse } from '../types/api';
import {
  Portfolio,
  PortfolioHolding,
  PortfolioMetrics,
} from '../../types/models';

export const portfolioService = {
  // Get user's portfolio
  getPortfolio: async () => {
    const response = await apiClient.get<ApiResponse<Portfolio>>(
      '/api/portfolio'
    );
    return response.data;
  },

  // Get portfolio overview (summary)
  getPortfolioOverview: async () => {
    const response = await apiClient.get<
      ApiResponse<{
        totalValue: number;
        totalInvested: number;
        totalGainLoss: number;
        gainLossPercent: number;
        holdingsCount: number;
        cash: number;
      }>
    >('/api/portfolio/overview');
    return response.data;
  },

  // Get portfolio metrics
  getPortfolioMetrics: async () => {
    const response = await apiClient.get<ApiResponse<PortfolioMetrics>>(
      '/api/portfolio/metrics'
    );
    return response.data;
  },

  // Get portfolio holdings
  getHoldings: async () => {
    const response = await apiClient.get<ApiResponse<PortfolioHolding[]>>(
      '/api/portfolio/holdings'
    );
    return response.data;
  },

  // Get single holding
  getHolding: async (holdingId: string) => {
    const response = await apiClient.get<ApiResponse<PortfolioHolding>>(
      `/api/portfolio/holdings/${holdingId}`
    );
    return response.data;
  },

  // Get portfolio performance
  getPerformance: async (period: 'DAY' | 'WEEK' | 'MONTH' | 'YEAR' | 'ALL') => {
    const response = await apiClient.get<
      ApiResponse<
        Array<{
          date: string;
          value: number;
          gainLoss: number;
          gainLossPercent: number;
        }>
      >
    >('/api/portfolio/performance', { params: { period } });
    return response.data;
  },

  // Get allocation breakdown
  getAllocation: async () => {
    const response = await apiClient.get<
      ApiResponse<
        Array<{
          symbol: string;
          percentage: number;
          value: number;
        }>
      >
    >('/api/portfolio/allocation');
    return response.data;
  },

  // Get diversification
  getDiversification: async () => {
    const response = await apiClient.get<
      ApiResponse<
        Array<{
          sector: string;
          percentage: number;
          value: number;
        }>
      >
    >('/api/portfolio/diversification');
    return response.data;
  },

  // Get portfolio alerts
  getAlerts: async () => {
    const response = await apiClient.get<
      ApiResponse<
        Array<{
          id: string;
          type: string;
          message: string;
          severity: 'INFO' | 'WARNING' | 'CRITICAL';
          createdAt: string;
        }>
      >
    >('/api/portfolio/alerts');
    return response.data;
  },
};
