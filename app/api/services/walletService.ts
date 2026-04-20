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
  status?: string;
  created_at?: string;
}

export interface DepositPayload {
  amount: number;
  payment_method?: 'bank_transfer' | 'card' | 'ussd';
}

export interface WithdrawPayload {
  amount: number;
  destination: 'bank_account' | 'card';
  account_number: string;
  account_name: string;
}

export interface DepositResponse {
  success: boolean;
  message: string;
  new_balance: number;
  reference: string;
  transaction: Transaction;
}

export interface WithdrawResponse {
  success: boolean;
  message: string;
  new_balance: number;
  reference: string;
  status: string;
  transaction: Transaction;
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

  // Deposit funds with payment method
  deposit: async (data: DepositPayload) => {
    const response = await apiClient.post<DepositResponse>(
      '/api/wallet/deposit',
      {
        amount: data.amount,
        payment_method: data.payment_method || 'bank_transfer',
      }
    );
    return response.data;
  },

  // Withdraw funds to bank or card
  withdraw: async (data: WithdrawPayload) => {
    const response = await apiClient.post<WithdrawResponse>(
      '/api/wallet/withdraw',
      {
        amount: data.amount,
        destination: data.destination,
        account_number: data.account_number,
        account_name: data.account_name,
      }
    );
    return response.data;
  },

  // Get transaction history
  getTransactions: async (filters?: {
    type?: 'all' | 'deposit' | 'withdrawal' | 'trade';
    limit?: number;
    offset?: number;
    start_date?: string;
    end_date?: string;
  }) => {
    const response = await apiClient.get<{
      success: boolean;
      count: number;
      total_count: number;
      transactions: Transaction[];
    }>('/api/wallet/transactions', {
      params: {
        type: filters?.type || 'all',
        limit: filters?.limit || 20,
        offset: filters?.offset || 0,
        start_date: filters?.start_date,
        end_date: filters?.end_date,
      },
    });
    return response.data;
  },
};
