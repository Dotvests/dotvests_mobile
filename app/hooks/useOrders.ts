import { useQuery, useMutation, UseQueryOptions, useQueryClient } from '@tanstack/react-query';
import { AxiosError } from 'axios';
import { orderService, PlaceOrderPayload } from '../api/services';

export function useMyOrders(options?: UseQueryOptions<any, AxiosError>) {
  return useQuery({
    queryKey: ['orders'],
    queryFn: () => orderService.getMyOrders(),
    ...options,
  });
}

export function usePlaceOrder() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: PlaceOrderPayload) => orderService.placeOrder(data),
    onSuccess: () => {
      queryClient.refetchQueries({ queryKey: ['orders'] });
      queryClient.refetchQueries({ queryKey: ['portfolio'] });
      queryClient.refetchQueries({ queryKey: ['wallet'] });
    },
  });
}
