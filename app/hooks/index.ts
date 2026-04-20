// Base hooks
export { useQuery } from './useQuery';
export { useMutation } from './useMutation';

// Auth hooks
export { useLogin, useSignup, useLogout } from './useAuth';
export { useAuthNavigation } from './useAuthNavigation';

// User hooks
export { useUser } from './useUser';

// Stock hooks
export {
  useStocks,
  useStock,
  useWatchlist,
  useAddToWatchlist,
  useRemoveFromWatchlist,
} from './useStocks';

// Portfolio hooks
export {
  usePortfolio,
  usePortfolioPerformance,
} from './usePortfolio';

// Wallet hooks
export {
  useWallet,
  useWalletTransactions,
  useDeposit,
  useWithdraw,
} from './useWallet';

// Order hooks
export {
  useMyOrders,
  usePlaceOrder,
} from './useOrders';
