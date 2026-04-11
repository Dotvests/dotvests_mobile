import { useQuery, useMutation, UseQueryOptions, useQueryClient } from '@tanstack/react-query';
import { AxiosError } from 'axios';
import { walletService } from '../api/services';

export function useWallet(options?: UseQueryOptions<any, AxiosError>) {
  return useQuery({
    queryKey: ['wallet'],
    queryFn: () => walletService.getWallet(),
    refetchInterval: 1000 * 30, // Refetch every 30 seconds
    ...options,
  });
}

export function useWalletTransactions(options?: UseQueryOptions<any, AxiosError>) {
  return useQuery({
    queryKey: ['wallet', 'transactions'],
    queryFn: () => walletService.getTransactions(),
    ...options,
  });
}

export function useDeposit() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (amount: number) => walletService.deposit(amount),
    onSuccess: () => {
      queryClient.refetchQueries({ queryKey: ['wallet'] });
      queryClient.refetchQueries({ queryKey: ['wallet', 'transactions'] });
    },
  });
}

export function useWithdraw() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (amount: number) => walletService.withdraw(amount),
    onSuccess: () => {
      queryClient.refetchQueries({ queryKey: ['wallet'] });
      queryClient.refetchQueries({ queryKey: ['wallet', 'transactions'] });
    },
  });
}
