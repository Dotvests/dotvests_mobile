import { useQuery, UseQueryOptions } from '@tanstack/react-query';
import { AxiosError } from 'axios';
import { stockService } from '../api/services';
import { Stock, StockDetails, PaginatedList } from '../types/models';

export function useStocks(options?: UseQueryOptions<any, AxiosError>) {
  return useQuery({
    queryKey: ['stocks'],
    queryFn: () => stockService.getStocks(),
    ...options,
  });
}

export function useStock(id: string, options?: UseQueryOptions<any, AxiosError>) {
  return useQuery({
    queryKey: ['stocks', id],
    queryFn: () => stockService.getStock(id),
    enabled: !!id,
    ...options,
  });
}

export function useSearchStocks(
  query: string,
  options?: UseQueryOptions<any, AxiosError>
) {
  return useQuery({
    queryKey: ['stocks', 'search', query],
    queryFn: () => stockService.searchStocks(query),
    enabled: !!query && query.length > 0,
    ...options,
  });
}

export function useTrendingStocks(options?: UseQueryOptions<any, AxiosError>) {
  return useQuery({
    queryKey: ['stocks', 'trending'],
    queryFn: () => stockService.getTrendingStocks(),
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

export function useStockPriceHistory(
  id: string,
  period: 'DAY' | 'WEEK' | 'MONTH' | 'YEAR' | 'ALL' = 'MONTH',
  options?: UseQueryOptions<any, AxiosError>
) {
  return useQuery({
    queryKey: ['stocks', id, 'history', period],
    queryFn: () => stockService.getPriceHistory(id, period),
    enabled: !!id,
    ...options,
  });
}
