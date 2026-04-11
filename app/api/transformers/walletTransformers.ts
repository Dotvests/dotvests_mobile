import { Wallet as ApiWallet, Transaction as ApiTransaction } from '../services/walletService';

/**
 * UI Model for wallet
 */
export interface WalletUI {
  balance: number;
  currency: string;
  totalDeposits: number;
  totalWithdrawals: number;
}

export interface TransactionUI {
  id: number;
  type: 'deposit' | 'withdrawal' | 'transfer';
  amount: number;
  currency: string;
  description: string;
  reference: string;
  status: 'completed' | 'pending' | 'failed';
  timestamp: string;
  icon: string;
  color: string;
}

/**
 * Transform API wallet to UI model
 */
export function transformWallet(apiWallet: ApiWallet): WalletUI {
  return {
    balance: apiWallet.balance,
    currency: apiWallet.currency,
    totalDeposits: 0, // API doesn't provide this directly
    totalWithdrawals: 0, // API doesn't provide this directly
  };
}

/**
 * Transform API transaction to UI model
 */
export function transformTransaction(apiTx: ApiTransaction): TransactionUI {
  const typeConfig = {
    deposit: { icon: '⬇️', color: '#00C076' },
    withdrawal: { icon: '⬆️', color: '#FF6838' },
    transfer: { icon: '↔️', color: '#D4AF37' },
  };

  const config = typeConfig[apiTx.type] || typeConfig.transfer;

  return {
    id: apiTx.id,
    type: apiTx.type as 'deposit' | 'withdrawal' | 'transfer',
    amount: apiTx.amount,
    currency: 'NGN',
    description: apiTx.description,
    reference: apiTx.reference,
    status: 'completed',
    timestamp: new Date().toISOString(),
    icon: config.icon,
    color: config.color,
  };
}

/**
 * Transform multiple transactions
 */
export function transformTransactions(apiTransactions: ApiTransaction[]): TransactionUI[] {
  return apiTransactions.map(transformTransaction);
}
