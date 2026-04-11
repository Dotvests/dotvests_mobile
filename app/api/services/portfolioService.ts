import apiClient from '../client';

export interface PortfolioHolding {
  stock_name: string;
  ticker: string;
  quantity: number;
  current_price: number;
  profit_loss: number;
}

export interface Portfolio {
  summary: {
    total_current_value: number;
    total_profit_loss: number;
    total_profit_loss_percent: string;
    number_of_holdings: number;
  };
  holdings: PortfolioHolding[];
}

export interface PerformanceSummary {
  wallet_balance: number;
  portfolio_value: number;
  total_assets: number;
  total_trades: number;
  total_invested: number;
}

export const portfolioService = {
  // Get user's portfolio with holdings
  getPortfolio: async () => {
    const response = await apiClient.get<{
      success: boolean;
      summary: Portfolio['summary'];
      holdings: PortfolioHolding[];
    }>('/api/portfolio');
    return response.data;
  },

  // Get performance summary
  getPerformanceSummary: async () => {
    const response = await apiClient.get<{
      success: boolean;
      performance: PerformanceSummary;
    }>('/api/portfolio/summary/performance');
    return response.data;
  },
};
