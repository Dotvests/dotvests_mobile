import { useQuery, useMutation, UseQueryOptions, useQueryClient } from '@tanstack/react-query';
import { AxiosError } from 'axios';
import { stockService } from '../api/services';

export function useStocks(options?: UseQueryOptions<any, AxiosError>) {
  return useQuery({
    queryKey: ['stocks'],
    queryFn: () => stockService.getStocks(),
    staleTime: 1000 * 60 * 5, // 5 minutes
    ...options,
  });
}

export function useStock(ticker: string, options?: UseQueryOptions<any, AxiosError>) {
  return useQuery({
    queryKey: ['stocks', ticker],
    queryFn: () => stockService.getStock(ticker),
    enabled: !!ticker && ticker.length > 0,
    ...options,
  });
}

export function useWatchlist(options?: UseQueryOptions<any, AxiosError>) {
  return useQuery({
    queryKey: ['watchlist'],
    queryFn: () => stockService.getWatchlist(),
    ...options,
  });
}

export function useAddToWatchlist() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (stock_id: number) => stockService.addToWatchlist(stock_id),
    onSuccess: () => {
      queryClient.refetchQueries({ queryKey: ['watchlist'] });
    },
  });
}

export function useRemoveFromWatchlist() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (stock_id: number) => stockService.removeFromWatchlist(stock_id),
    onSuccess: () => {
      queryClient.refetchQueries({ queryKey: ['watchlist'] });
    },
  });
}

export function useTrendingStocks(options?: UseQueryOptions<any, AxiosError>) {
  return useQuery({
    queryKey: ['stocks', 'trending'],
    queryFn: () => stockService.getTrendingStocks(),
    staleTime: 1000 * 60 * 10, // 10 minutes
    ...options,
  });
}
