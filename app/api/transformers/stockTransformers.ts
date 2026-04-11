import { Stock as ApiStock } from '../services/stockService';

/**
 * UI Model for stocks - what your components expect
 */
export interface StockUI {
  id: number;
  symbol: string;
  name: string;
  price: number;
  trend: 'up' | 'down';
  change: string; // e.g., "+5.23%"
  changeValue: string; // e.g., "+341.25"
  marketCap: string;
  volume: string;
  logo: any; // Will be imported from assets
  sector?: string;
}

/**
 * Transform API stock response to UI model
 */
export function transformStock(apiStock: ApiStock): StockUI {
  const previousPrice = apiStock.price || 100; // Fallback if not available
  const change = previousPrice ? ((apiStock.price - previousPrice) / previousPrice) * 100 : 0;
  const changeValue = apiStock.price - previousPrice;

  return {
    id: apiStock.id,
    symbol: apiStock.ticker,
    name: apiStock.name,
    price: apiStock.price,
    trend: change >= 0 ? 'up' : 'down',
    change: `${change >= 0 ? '+' : ''}${change.toFixed(2)}%`,
    changeValue: `${changeValue >= 0 ? '+' : ''}${changeValue.toFixed(2)}`,
    marketCap: formatMarketCap(apiStock.price * 1000000), // Estimate
    volume: formatVolume(Math.random() * 10000000),
    logo: getStockLogo(apiStock.ticker),
    sector: apiStock.sector,
  };
}

/**
 * Transform multiple stocks
 */
export function transformStocks(apiStocks: ApiStock[]): StockUI[] {
  return apiStocks.map(transformStock);
}

/**
 * Get stock logo based on ticker
 * Maps to your local assets
 */
function getStockLogo(ticker: string) {
  const logoMap: Record<string, any> = {
    DTV: require('../../../assets/images/dotvestlogo.jpg'),
    DANGOTE: require('../../../assets/images/dangotelogo.jpg'),
    GTB: require('../../../assets/images/gtbanklogo.jpg'),
    ZENITH: require('../../../assets/images/zenithbanklogo.jpg'),
    MTN: require('../../../assets/images/mtnlogo.jpg'),
    ORUBANK: require('../../../assets/images/orubank.jpeg'),
    TELCO: require('../../../assets/images/telco.jpeg'),
    TSP: require('../../../assets/images/logotsp.png'),
  };

  return logoMap[ticker] || require('../../../assets/images/favicon.png');
}

/**
 * Format market cap for display
 */
function formatMarketCap(value: number): string {
  if (value >= 1e12) {
    return `₦${(value / 1e12).toFixed(1)}T`;
  } else if (value >= 1e9) {
    return `₦${(value / 1e9).toFixed(1)}B`;
  } else if (value >= 1e6) {
    return `₦${(value / 1e6).toFixed(1)}M`;
  }
  return `₦${value.toFixed(0)}`;
}

/**
 * Format volume for display
 */
function formatVolume(value: number): string {
  if (value >= 1e9) {
    return `${(value / 1e9).toFixed(1)}B`;
  } else if (value >= 1e6) {
    return `${(value / 1e6).toFixed(1)}M`;
  } else if (value >= 1e3) {
    return `${(value / 1e3).toFixed(1)}K`;
  }
  return value.toFixed(0);
}

/**
 * Format price for display
 */
export function formatPrice(price: number): string {
  return `₦${price.toLocaleString(undefined, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}
