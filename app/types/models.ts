// Auth types
export interface LoginCredentials {
  email: string;
  password: string;
}

export interface SignupCredentials extends LoginCredentials {
  firstName: string;
  lastName: string;
  phoneNumber?: string;
}

export interface AuthResponse {
  token: string;
  user: User;
}

export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  phoneNumber?: string;
  profileImage?: string;
  createdAt: string;
}

// Stock types
export interface Stock {
  id: string;
  symbol: string;
  name: string;
  currentPrice: number;
  change: number;
  changePercent: number;
  marketCap?: string;
  peRatio?: number;
  dividendYield?: number;
  description?: string;
  sector?: string;
}

export interface StockDetails extends Stock {
  high52Week: number;
  low52Week: number;
  averageVolume: number;
  eps: number;
  shares: number;
}

// Order types
export interface Order {
  id: string;
  stockId: string;
  stock: Stock;
  quantity: number;
  price: number;
  totalAmount: number;
  type: 'BUY' | 'SELL';
  status: 'PENDING' | 'COMPLETED' | 'FAILED' | 'CANCELLED';
  createdAt: string;
  executedAt?: string;
}

export interface CreateOrderRequest {
  stockId: string;
  quantity: number;
  type: 'BUY' | 'SELL';
  price?: number;
}

// Wallet types
export interface Wallet {
  id: string;
  userId: string;
  balance: number;
  currency: string;
  totalDeposits: number;
  totalWithdrawals: number;
  lastUpdated: string;
}

export interface Transaction {
  id: string;
  type: 'DEPOSIT' | 'WITHDRAWAL' | 'TRANSFER';
  amount: number;
  currency: string;
  status: 'PENDING' | 'COMPLETED' | 'FAILED';
  description?: string;
  createdAt: string;
}

export interface DepositRequest {
  amount: number;
  paymentMethod: string;
}

export interface WithdrawalRequest {
  amount: number;
  bankAccount?: string;
}

// Portfolio types
export interface PortfolioHolding {
  id: string;
  stockId: string;
  stock: Stock;
  quantity: number;
  averagePrice: number;
  totalCost: number;
  currentValue: number;
  gainLoss: number;
  gainLossPercent: number;
}

export interface Portfolio {
  id: string;
  userId: string;
  totalValue: number;
  totalInvested: number;
  totalGainLoss: number;
  gainLossPercent: number;
  holdings: PortfolioHolding[];
  cash: number;
  lastUpdated: string;
}

export interface PortfolioMetrics {
  dayChange: number;
  dayChangePercent: number;
  weekChange: number;
  monthChange: number;
  yearChange: number;
}

// Payment types
export interface PaymentMethod {
  id: string;
  type: 'CARD' | 'BANK' | 'WALLET';
  name: string;
  isDefault: boolean;
}

export interface PaymentInitiation {
  amount: number;
  currency: string;
  description?: string;
  paymentMethodId?: string;
}

export interface PaymentResponse {
  paymentId: string;
  status: string;
  authorizationUrl?: string;
}

// Pagination
export interface PaginationParams {
  page?: number;
  limit?: number;
  sortBy?: string;
  sortOrder?: 'ASC' | 'DESC';
}

export interface PaginatedList<T> {
  items: T[];
  total: number;
  page: number;
  limit: number;
  pages: number;
}
