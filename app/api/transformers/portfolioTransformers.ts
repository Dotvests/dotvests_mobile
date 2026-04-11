import { Portfolio as ApiPortfolio, PortfolioHolding as ApiHolding } from '../services/portfolioService';

/**
 * UI Model for portfolio
 */
export interface PortfolioUI {
  totalValue: number;
  totalInvested: number;
  totalGainLoss: number;
  gainLossPercent: number;
  holdingsCount: number;
  cash: number;
  holdings: PortfolioHoldingUI[];
}

export interface PortfolioHoldingUI {
  stockName: string;
  ticker: string;
  quantity: number;
  currentPrice: number;
  totalValue: number;
  gainLoss: number;
  gainLossPercent: number;
  trend: 'up' | 'down';
}

/**
 * Transform API portfolio response to UI model
 */
export function transformPortfolio(
  apiPortfolio: any,
  performanceSummary: any
): PortfolioUI {
  const holdings = transformHoldings(apiPortfolio.holdings || []);
  const totalValue = holdings.reduce((sum, h) => sum + h.totalValue, 0) + (performanceSummary?.wallet_balance || 0);
  const totalInvested = apiPortfolio.summary?.total_current_value || totalValue;

  return {
    totalValue,
    totalInvested: performanceSummary?.total_invested || totalInvested,
    totalGainLoss: parseFloat(apiPortfolio.summary?.total_profit_loss || 0),
    gainLossPercent: parseFloat(apiPortfolio.summary?.total_profit_loss_percent || 0),
    holdingsCount: apiPortfolio.summary?.number_of_holdings || holdings.length,
    cash: performanceSummary?.wallet_balance || 0,
    holdings,
  };
}

/**
 * Transform portfolio holdings
 */
function transformHoldings(apiHoldings: ApiHolding[]): PortfolioHoldingUI[] {
  return apiHoldings.map((holding) => {
    const gainLoss = holding.profit_loss || 0;
    const totalValue = holding.current_price * holding.quantity;

    return {
      stockName: holding.stock_name,
      ticker: holding.ticker,
      quantity: holding.quantity,
      currentPrice: holding.current_price,
      totalValue,
      gainLoss,
      gainLossPercent: totalValue > 0 ? (gainLoss / totalValue) * 100 : 0,
      trend: gainLoss >= 0 ? 'up' : 'down',
    };
  });
}

/**
 * Transform performance summary
 */
export interface PerformanceSummaryUI {
  walletBalance: number;
  portfolioValue: number;
  totalAssets: number;
  totalTrades: number;
  totalInvested: number;
}

export function transformPerformanceSummary(apiData: any): PerformanceSummaryUI {
  return {
    walletBalance: apiData.wallet_balance || 0,
    portfolioValue: apiData.portfolio_value || 0,
    totalAssets: apiData.total_assets || 0,
    totalTrades: apiData.total_trades || 0,
    totalInvested: apiData.total_invested || 0,
  };
}
