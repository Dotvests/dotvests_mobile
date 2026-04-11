import { useQuery, UseQueryOptions } from '@tanstack/react-query';
import { useMutation, UseMutationOptions } from '@tanstack/react-query';
import { AxiosError } from 'axios';
import { walletService } from '../api/services';
import { DepositRequest, WithdrawalRequest } from '../types/models';

export function useWallet(options?: UseQueryOptions<any, AxiosError>) {
  return useQuery({
    queryKey: ['wallet'],
    queryFn: () => walletService.getWallet(),
    refetchInterval: 1000 * 30, // Refetch every 30 seconds
    ...options,
  });
}

export function useWalletBalance(options?: UseQueryOptions<any, AxiosError>) {
  return useQuery({
    queryKey: ['wallet', 'balance'],
    queryFn: () => walletService.getBalance(),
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

export function useDepositMethods(options?: UseQueryOptions<any, AxiosError>) {
  return useQuery({
    queryKey: ['wallet', 'deposit-methods'],
    queryFn: () => walletService.getDepositMethods(),
    staleTime: 1000 * 60 * 60, // 1 hour
    ...options,
  });
}

export function useWithdrawalMethods(options?: UseQueryOptions<any, AxiosError>) {
  return useQuery({
    queryKey: ['wallet', 'withdrawal-methods'],
    queryFn: () => walletService.getWithdrawalMethods(),
    staleTime: 1000 * 60 * 60, // 1 hour
    ...options,
  });
}

export function useInitiateDeposit(
  options?: UseMutationOptions<any, AxiosError, DepositRequest>
) {
  return useMutation({
    mutationFn: (data: DepositRequest) => walletService.initiateDeposit(data),
    ...options,
  });
}

export function useInitiateWithdrawal(
  options?: UseMutationOptions<any, AxiosError, WithdrawalRequest>
) {
  return useMutation({
    mutationFn: (data: WithdrawalRequest) => walletService.initiateWithdrawal(data),
    ...options,
  });
}
