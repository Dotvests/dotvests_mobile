import { Order as ApiOrder } from '../services/orderService';

/**
 * UI Model for orders
 */
export interface OrderUI {
  id: number;
  stockName: string;
  ticker: string;
  type: 'buy' | 'sell';
  quantity: number;
  price: number;
  total: number;
  status: 'completed' | 'pending' | 'failed';
  timestamp?: string;
}

/**
 * Transform API order to UI model
 */
export function transformOrder(apiOrder: ApiOrder): OrderUI {
  return {
    id: apiOrder.id,
    stockName: apiOrder.stock_name,
    ticker: apiOrder.ticker,
    type: apiOrder.type,
    quantity: apiOrder.quantity,
    price: apiOrder.total / apiOrder.quantity, // Calculate unit price
    total: apiOrder.total,
    status: 'completed',
  };
}

/**
 * Transform multiple orders
 */
export function transformOrders(apiOrders: ApiOrder[]): OrderUI[] {
  return apiOrders.map(transformOrder);
}
