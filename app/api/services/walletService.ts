import apiClient from '../client';
import { ApiResponse } from '../types/api';
import {
  Wallet,
  Transaction,
  DepositRequest,
  WithdrawalRequest,
  PaginationParams,
  PaginatedList,
} from '../../types/models';

export const walletService = {
  // Get wallet details
  getWallet: async () => {
    const response = await apiClient.get<ApiResponse<Wallet>>('/api/wallet');
    return response.data;
  },

  // Get wallet balance
  getBalance: async () => {
    const response = await apiClient.get<ApiResponse<{ balance: number }>>(
      '/api/wallet/balance'
    );
    return response.data;
  },

  // Get transaction history
  getTransactions: async (params?: PaginationParams) => {
    const response = await apiClient.get<
      ApiResponse<PaginatedList<Transaction>>
    >('/api/wallet/transactions', { params });
    return response.data;
  },

  // Get specific transaction
  getTransaction: async (id: string) => {
    const response = await apiClient.get<ApiResponse<Transaction>>(
      `/api/wallet/transactions/${id}`
    );
    return response.data;
  },

  // Initiate deposit
  initiateDeposit: async (data: DepositRequest) => {
    const response = await apiClient.post<
      ApiResponse<{ paymentUrl?: string; transactionId: string }>
    >('/api/wallet/deposit', data);
    return response.data;
  },

  // Confirm deposit
  confirmDeposit: async (transactionId: string) => {
    const response = await apiClient.post<ApiResponse<Transaction>>(
      `/api/wallet/deposit/${transactionId}/confirm`
    );
    return response.data;
  },

  // Initiate withdrawal
  initiateWithdrawal: async (data: WithdrawalRequest) => {
    const response = await apiClient.post<ApiResponse<Transaction>>(
      '/api/wallet/withdraw',
      data
    );
    return response.data;
  },

  // Get withdrawal methods
  getWithdrawalMethods: async () => {
    const response = await apiClient.get<
      ApiResponse<
        Array<{ id: string; name: string; type: string; details: string }>
      >
    >('/api/wallet/withdrawal-methods');
    return response.data;
  },

  // Get deposit methods
  getDepositMethods: async () => {
    const response = await apiClient.get<
      ApiResponse<
        Array<{ id: string; name: string; type: string; details: string }>
      >
    >('/api/wallet/deposit-methods');
    return response.data;
  },
};
