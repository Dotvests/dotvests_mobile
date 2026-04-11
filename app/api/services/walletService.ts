import apiClient from '../client';

export interface Wallet {
  id: number;
  user_id: number;
  balance: number;
  currency: string;
}

export interface Transaction {
  id: number;
  type: 'deposit' | 'withdrawal';
  amount: number;
  description: string;
  reference: string;
}

export const walletService = {
  // Get wallet details
  getWallet: async () => {
    const response = await apiClient.get<{
      success: boolean;
      wallet: Wallet;
    }>('/api/wallet');
    return response.data;
  },

  // Deposit funds
  deposit: async (amount: number) => {
    const response = await apiClient.post<{
      success: boolean;
      message: string;
      new_balance: number;
      reference: string;
    }>('/api/wallet/deposit', { amount });
    return response.data;
  },

  // Withdraw funds
  withdraw: async (amount: number) => {
    const response = await apiClient.post<{
      success: boolean;
      message: string;
      new_balance: number;
      reference: string;
    }>('/api/wallet/withdraw', { amount });
    return response.data;
  },

  // Get transaction history
  getTransactions: async () => {
    const response = await apiClient.get<{
      success: boolean;
      count: number;
      transactions: Transaction[];
    }>('/api/wallet/transactions');
    return response.data;
  },
};
