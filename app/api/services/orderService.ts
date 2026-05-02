import apiClient from '../client';

export interface Order {
  id: number;
  stock_name: string;
  ticker: string;
  type: 'buy' | 'sell';
  quantity: number;
  total: number;
}

export interface PlaceOrderPayload {
  stock_id: number;
  type: 'buy' | 'sell';
  quantity: number;
  price: number;
  observed_price: number;
  slippage_tolerance_bps: number;
}

export const orderService = {
  // Place order (buy/sell)
  placeOrder: async (data: PlaceOrderPayload) => {
    const response = await apiClient.post<{
      success: boolean;
      message: string;
      order: Order;
    }>('/api/orders/place', data);
    return response.data;
  },

  // Get user's order history
  getMyOrders: async () => {
    const response = await apiClient.get<{
      success: boolean;
      count: number;
      orders: Order[];
    }>('/api/orders/my-orders');
    return response.data;
  },
};
