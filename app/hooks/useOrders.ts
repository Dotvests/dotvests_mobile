import { useQuery, useMutation, UseQueryOptions, UseQueryClient } from '@tanstack/react-query';
import { useQueryClient } from '@tanstack/react-query';
import { AxiosError } from 'axios';
import { orderService } from '../api/services';
import { CreateOrderRequest } from '../types/models';

export function useOrders(options?: UseQueryOptions<any, AxiosError>) {
  return useQuery({
    queryKey: ['orders'],
    queryFn: () => orderService.getOrders(),
    ...options,
  });
}

export function usePendingOrders(options?: UseQueryOptions<any, AxiosError>) {
  return useQuery({
    queryKey: ['orders', 'pending'],
    queryFn: () => orderService.getPendingOrders(),
    refetchInterval: 1000 * 10, // Refetch every 10 seconds
    ...options,
  });
}

export function useCompletedOrders(options?: UseQueryOptions<any, AxiosError>) {
  return useQuery({
    queryKey: ['orders', 'completed'],
    queryFn: () => orderService.getCompletedOrders(),
    ...options,
  });
}

export function useOrder(id: string, options?: UseQueryOptions<any, AxiosError>) {
  return useQuery({
    queryKey: ['orders', id],
    queryFn: () => orderService.getOrder(id),
    enabled: !!id,
    ...options,
  });
}

export function useCreateOrder() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateOrderRequest) => orderService.createOrder(data),
    onSuccess: () => {
      queryClient.refetchQueries({ queryKey: ['orders'] });
      queryClient.refetchQueries({ queryKey: ['portfolio'] });
      queryClient.refetchQueries({ queryKey: ['wallet'] });
    },
  });
}

export function useCancelOrder() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => orderService.cancelOrder(id),
    onSuccess: () => {
      queryClient.refetchQueries({ queryKey: ['orders'] });
      queryClient.refetchQueries({ queryKey: ['portfolio'] });
      queryClient.refetchQueries({ queryKey: ['wallet'] });
    },
  });
}
