import { useQuery, UseQueryOptions } from '@tanstack/react-query';
import { AxiosError } from 'axios';
import { walletService } from '../api/services';
import { transformWallet, transformTransactions, WalletUI, TransactionUI } from '../api/transformers';

/**
 * Get wallet - returns UI-ready data
 */
export function useWalletUI(options?: UseQueryOptions<WalletUI, AxiosError>) {
  return useQuery<WalletUI, AxiosError>({
    queryKey: ['wallet-ui'],
    queryFn: async () => {
      const response = await walletService.getWallet();
      if (response.success && response.wallet) {
        return transformWallet(response.wallet);
      }
      throw new Error('Failed to fetch wallet');
    },
    refetchInterval: 1000 * 30, // Refetch every 30 seconds
    ...options,
  });
}

/**
 * Get transactions - returns UI-ready data
 */
export function useTransactionsUI(options?: UseQueryOptions<TransactionUI[], AxiosError>) {
  return useQuery<TransactionUI[], AxiosError>({
    queryKey: ['transactions-ui'],
    queryFn: async () => {
      const response = await walletService.getTransactions();
      if (response.success && response.transactions) {
        return transformTransactions(response.transactions);
      }
      return [];
    },
    ...options,
  });
}
