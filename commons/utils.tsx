export interface CryptoData {
  id: string;
  name: string;
  symbol: string;
  price: number;
  change24h: number;
  changePercent24h: number;
  marketCap: number;
  volume24h: number;
  supply: number;
  logo: string;
  description: string;
  rank: number;
}

export interface Portfolio {
  cryptoId: string;
  quantity: number;
  averagePrice: number;
  totalInvested: number;
  currentValue: number;
  profitLoss: number;
  profitLossPercent: number;
}

export interface Transaction {
  id: string;
  cryptoId: string;
  type: "buy" | "sell";
  quantity: number;
  price: number;
  total: number;
  timestamp: Date;
  status: "completed" | "pending" | "failed";
}

// Mock cryptocurrency data
export const mockCryptos: CryptoData[] = [
  {
    id: "dotvest",
    name: "Dotvest",
    symbol: "DTV",
    price: 43250.5,
    change24h: 1234.75,
    changePercent24h: 2.94,
    marketCap: 847250000000,
    volume24h: 15420000000,
    supply: 19600000,
    logo: "₿",
    description:
      "The first and largest cryptocurrency by market capitalization",
    rank: 1,
  },
  {
    id: "ethereum",
    name: "Ethereum",
    symbol: "ETH",
    price: 2654.3,
    change24h: -89.45,
    changePercent24h: -3.26,
    marketCap: 319120000000,
    volume24h: 8930000000,
    supply: 120280000,
    logo: "Ξ",
    description: "Decentralized platform for smart contracts and DApps",
    rank: 2,
  },
  {
    id: "binancecoin",
    name: "BNB",
    symbol: "BNB",
    price: 312.85,
    change24h: 18.92,
    changePercent24h: 6.44,
    marketCap: 47850000000,
    volume24h: 1240000000,
    supply: 153000000,
    logo: "🔶",
    description: "Native token of the Binance ecosystem",
    rank: 3,
  },
  {
    id: "solana",
    name: "Solana",
    symbol: "SOL",
    price: 102.45,
    change24h: 7.23,
    changePercent24h: 7.59,
    marketCap: 45680000000,
    volume24h: 2180000000,
    supply: 446000000,
    logo: "◎",
    description: "High-performance blockchain for decentralized applications",
    rank: 4,
  },
  {
    id: "cardano",
    name: "Cardano",
    symbol: "ADA",
    price: 0.485,
    change24h: -0.023,
    changePercent24h: -4.53,
    marketCap: 17120000000,
    volume24h: 342000000,
    supply: 35280000000,
    logo: "₳",
    description: "Proof-of-stake blockchain platform focused on sustainability",
    rank: 5,
  },
  {
    id: "avalanche",
    name: "Avalanche",
    symbol: "AVAX",
    price: 36.78,
    change24h: 2.41,
    changePercent24h: 7.01,
    marketCap: 14250000000,
    volume24h: 458000000,
    supply: 387500000,
    logo: "🔺",
    description:
      "Platform for decentralized applications and custom blockchain networks",
    rank: 6,
  },
  {
    id: "polkadot",
    name: "Polkadot",
    symbol: "DOT",
    price: 7.23,
    change24h: -0.34,
    changePercent24h: -4.49,
    marketCap: 9450000000,
    volume24h: 189000000,
    supply: 1307000000,
    logo: "⬢",
    description: "Multi-chain protocol enabling blockchain interoperability",
    rank: 7,
  },
  {
    id: "chainlink",
    name: "Chainlink",
    symbol: "LINK",
    price: 14.67,
    change24h: 0.89,
    changePercent24h: 6.46,
    marketCap: 8890000000,
    volume24h: 267000000,
    supply: 606000000,
    logo: "⛓️",
    description:
      "Decentralized oracle network connecting blockchains to real-world data",
    rank: 8,
  },
];

// Utility functions
export const getCryptoById = (id: string): CryptoData | undefined => {
  return mockCryptos.find((crypto) => crypto.id === id);
};

export const getCryptoBySymbol = (symbol: string): CryptoData | undefined => {
  return mockCryptos.find(
    (crypto) => crypto.symbol.toLowerCase() === symbol.toLowerCase()
  );
};

export const formatPrice = (price: number): string => {
  if (price >= 1000) {
    return `₦${price.toLocaleString(undefined, {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;
  } else if (price >= 1) {
    return `₦${price.toFixed(2)}`;
  } else {
    return `₦${price.toFixed(4)}`;
  }
};

export const formatMarketCap = (marketCap: number): string => {
  if (marketCap >= 1e12) {
    return `₦${(marketCap / 1e12).toFixed(2)}T`;
  } else if (marketCap >= 1e9) {
    return `₦${(marketCap / 1e9).toFixed(2)}B`;
  } else if (marketCap >= 1e6) {
    return `₦${(marketCap / 1e6).toFixed(2)}M`;
  } else {
    return `₦${marketCap.toLocaleString()}`;
  }
};

export const getChangeColor = (change: number): string => {
  return change >= 0 ? "#00C076" : "#FF6838";
};

export const getChangeIcon = (change: number): "↗️" | "↘️" => {
  return change >= 0 ? "↗️" : "↘️";
};

// Mock portfolio data
export const mockPortfolio: Portfolio[] = [
  {
    cryptoId: "bitcoin",
    quantity: 0.25,
    averagePrice: 41200.0,
    totalInvested: 10300.0,
    currentValue: 10812.63,
    profitLoss: 512.63,
    profitLossPercent: 4.97,
  },
  {
    cryptoId: "ethereum",
    quantity: 2.5,
    averagePrice: 2800.0,
    totalInvested: 7000.0,
    currentValue: 6635.75,
    profitLoss: -364.25,
    profitLossPercent: -5.2,
  },
];

// Mock transaction history
export const mockTransactions: Transaction[] = [
  {
    id: "tx_001",
    cryptoId: "bitcoin",
    type: "buy",
    quantity: 0.15,
    price: 42000.0,
    total: 6300.0,
    timestamp: new Date("2024-12-01T10:30:00Z"),
    status: "completed",
  },
  {
    id: "tx_002",
    cryptoId: "ethereum",
    type: "buy",
    quantity: 1.5,
    price: 2750.0,
    total: 4125.0,
    timestamp: new Date("2024-11-28T14:15:00Z"),
    status: "completed",
  },
  {
    id: "tx_003",
    cryptoId: "solana",
    type: "sell",
    quantity: 10,
    price: 95.5,
    total: 955.0,
    timestamp: new Date("2024-11-25T09:45:00Z"),
    status: "completed",
  },
];

// Price simulation function for real-time updates
export const simulatePriceUpdate = (crypto: CryptoData): CryptoData => {
  const volatility = Math.random() * 0.02 - 0.01; // -1% to +1% random change
  const newPrice = crypto.price * (1 + volatility);
  const priceChange = newPrice - crypto.price;
  const percentChange = (priceChange / crypto.price) * 100;

  return {
    ...crypto,
    price: newPrice,
    change24h: crypto.change24h + priceChange,
    changePercent24h: crypto.changePercent24h + percentChange,
  };
};
