export interface TokenizedStock {
  name: string;
  price: number;
  change: string;
  trend: "up" | "down";
  logo: any; // require() path
  volume: string;
  marketCap: string;
  symbol: string;
  changeValue: string;
  description?: string;
  sector?: string;
  rank?: number;
}

export interface Portfolio {
  stockSymbol: string;
  quantity: number;
  averagePrice: number;
  totalInvested: number;
  currentValue: number;
  profitLoss: number;
  profitLossPercent: number;
}

export interface Transaction {
  id: string;
  stockSymbol: string;
  type: "buy" | "sell";
  quantity: number;
  price: number;
  total: number;
  timestamp: Date;
  status: "completed" | "pending" | "failed";
}

// Your existing mock stocks with additional fields for enhanced functionality
export const mockStocks: TokenizedStock[] = [
  {
    name: "DOTVEST",
    price: 341.25,
    change: "+8.70%",
    trend: "up",
    logo: require("../assets/images/dotvest.jpeg"),
    volume: "3.2M",
    marketCap: "₦450B",
    symbol: "DTV",
    changeValue: "+112.20",
    description:
      "Digital investment platform specializing in diversified portfolio management",
    sector: "Financial Technology",
    rank: 1,
  },
  {
    name: "TELCO",
    price: 1869.5,
    symbol: "TEL",
    change: "+6.38%",
    trend: "up",
    logo: require("../assets/images/telco.jpeg"),
    volume: "2.3M",
    marketCap: "₦1.2T",
    changeValue: "+112.20",
    description: "Leading telecommunications and digital services provider",
    sector: "Telecommunications",
    rank: 2,
  },
  {
    name: "ORUBANK",
    price: 315.2,
    change: "+3.59%",
    trend: "up",
    logo: require("../assets/images/orubank.jpeg"),
    volume: "1.8M",
    marketCap: "₦890B",
    changeValue: "+10.95",
    symbol: "ORB",
    description: "Modern digital banking and financial services institution",
    sector: "Banking & Finance",
    rank: 3,
  },
  {
    name: "CEMENTPRO",
    price: 614.28,
    change: "-1.24%",
    trend: "down",
    logo: require("../assets/images/cementpro.jpeg"),
    volume: "956K",
    marketCap: "₦2.1T",
    changeValue: "-7.68",
    symbol: "CEM",
    description: "Leading cement and construction materials manufacturer",
    sector: "Construction Materials",
    rank: 4,
  },
];

// Utility functions
export const getStockBySymbol = (
  symbol: string
): TokenizedStock | undefined => {
  return mockStocks.find(
    (stock) => stock.symbol.toLowerCase() === symbol.toLowerCase()
  );
};

export const getStockByName = (name: string): TokenizedStock | undefined => {
  return mockStocks.find(
    (stock) => stock.name.toLowerCase() === name.toLowerCase()
  );
};

export const formatPrice = (price: number): string => {
  return `₦${price.toLocaleString(undefined, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
};

export const parseChangePercent = (change: string): number => {
  return parseFloat(change.replace("%", "").replace("+", ""));
};

export const parseChangeValue = (changeValue: string): number => {
  return parseFloat(changeValue.replace("+", "").replace("-", ""));
};

export const getChangeColor = (trend: "up" | "down"): string => {
  return trend === "up" ? "#00C076" : "#FF6838";
};

export const getChangeIcon = (trend: "up" | "down"): "↗️" | "↘️" => {
  return trend === "up" ? "↗️" : "↘️";
};

export const formatVolume = (volume: string): string => {
  return volume;
};

export const formatMarketCap = (marketCap: string): string => {
  return marketCap;
};

// Mock portfolio data
export const mockPortfolio: Portfolio[] = [
  {
    stockSymbol: "DTV",
    quantity: 50,
    averagePrice: 320.0,
    totalInvested: 16000.0,
    currentValue: 17062.5,
    profitLoss: 1062.5,
    profitLossPercent: 6.64,
  },
  {
    stockSymbol: "TEL",
    quantity: 10,
    averagePrice: 1750.0,
    totalInvested: 17500.0,
    currentValue: 18695.0,
    profitLoss: 1195.0,
    profitLossPercent: 6.83,
  },
  {
    stockSymbol: "ORB",
    quantity: 25,
    averagePrice: 305.0,
    totalInvested: 7625.0,
    currentValue: 7880.0,
    profitLoss: 255.0,
    profitLossPercent: 3.34,
  },
];

// Mock transaction history
export const mockTransactions: Transaction[] = [
  {
    id: "tx_001",
    stockSymbol: "DTV",
    type: "buy",
    quantity: 30,
    price: 325.0,
    total: 9750.0,
    timestamp: new Date("2024-12-01T10:30:00Z"),
    status: "completed",
  },
  {
    id: "tx_002",
    stockSymbol: "TEL",
    type: "buy",
    quantity: 5,
    price: 1800.0,
    total: 9000.0,
    timestamp: new Date("2024-11-28T14:15:00Z"),
    status: "completed",
  },
  {
    id: "tx_003",
    stockSymbol: "ORB",
    type: "sell",
    quantity: 15,
    price: 310.0,
    total: 4650.0,
    timestamp: new Date("2024-11-25T09:45:00Z"),
    status: "completed",
  },
];

// Price simulation function for real-time updates
export const simulateStockUpdate = (stock: TokenizedStock): TokenizedStock => {
  const volatility = Math.random() * 0.02 - 0.01; // -1% to +1% random change
  const newPrice = stock.price * (1 + volatility);
  const priceChange = newPrice - stock.price;
  const changeValue = parseChangeValue(stock.changeValue) + priceChange;
  const changePercent = (changeValue / (newPrice - changeValue)) * 100;

  return {
    ...stock,
    price: newPrice,
    change: `${changePercent > 0 ? "+" : ""}${changePercent.toFixed(2)}%`,
    trend: changePercent >= 0 ? "up" : "down",
    changeValue: `${changeValue > 0 ? "+" : ""}${changeValue.toFixed(2)}`,
  };
};
