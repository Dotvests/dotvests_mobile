import { useQuery, UseQueryOptions } from '@tanstack/react-query';
import { AxiosError } from 'axios';
import { orderService } from '../api/services';
import { transformOrders, OrderUI } from '../api/transformers';

/**
 * Get user's orders - returns UI-ready data
 */
export function useMyOrdersUI(options?: UseQueryOptions<OrderUI[], AxiosError>) {
  return useQuery<OrderUI[], AxiosError>({
    queryKey: ['orders-ui'],
    queryFn: async () => {
      const response = await orderService.getMyOrders();
      if (response.success && response.orders) {
        return transformOrders(response.orders);
      }
      return [];
    },
    ...options,
  });
}
