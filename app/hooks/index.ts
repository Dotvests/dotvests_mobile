// Base hooks
export { useQuery } from './useQuery';
export { useMutation } from './useMutation';

// Auth hooks
export { useLogin, useSignup, useLogout } from './useAuth';

// Stock hooks
export {
  useStocks,
  useStock,
  useSearchStocks,
  useTrendingStocks,
  useWatchlist,
  useStockPriceHistory,
} from './useStocks';

// Portfolio hooks
export {
  usePortfolio,
  usePortfolioOverview,
  usePortfolioMetrics,
  usePortfolioHoldings,
  usePortfolioPerformance,
  usePortfolioAllocation,
  usePortfolioDiversification,
  usePortfolioAlerts,
  useRefreshPortfolio,
} from './usePortfolio';

// Wallet hooks
export {
  useWallet,
  useWalletBalance,
  useWalletTransactions,
  useDepositMethods,
  useWithdrawalMethods,
  useInitiateDeposit,
  useInitiateWithdrawal,
} from './useWallet';

// Order hooks
export {
  useOrders,
  usePendingOrders,
  useCompletedOrders,
  useOrder,
  useCreateOrder,
  useCancelOrder,
} from './useOrders';
