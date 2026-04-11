import { useQuery, UseQueryOptions } from '@tanstack/react-query';
import { AxiosError } from 'axios';
import { stockService } from '../api/services';
import { transformStocks, transformStock, StockUI } from '../api/transformers';

/**
 * Get all stocks - returns UI-ready data
 */
export function useStocksUI(options?: UseQueryOptions<StockUI[], AxiosError>) {
  return useQuery<StockUI[], AxiosError>({
    queryKey: ['stocks-ui'],
    queryFn: async () => {
      const response = await stockService.getStocks();
      if (response.success && response.stocks) {
        return transformStocks(response.stocks);
      }
      return [];
    },
    staleTime: 1000 * 60 * 5, // 5 minutes
    ...options,
  });
}

/**
 * Get single stock - returns UI-ready data
 */
export function useStockUI(ticker: string, options?: UseQueryOptions<StockUI, AxiosError>) {
  return useQuery<StockUI, AxiosError>({
    queryKey: ['stock-ui', ticker],
    queryFn: async () => {
      const response = await stockService.getStock(ticker);
      if (response.success && response.stock) {
        return transformStock(response.stock);
      }
      throw new Error('Stock not found');
    },
    enabled: !!ticker && ticker.length > 0,
    ...options,
  });
}

/**
 * Get watchlist - returns UI-ready data
 */
export function useWatchlistUI(options?: UseQueryOptions<StockUI[], AxiosError>) {
  return useQuery<StockUI[], AxiosError>({
    queryKey: ['watchlist-ui'],
    queryFn: async () => {
      const response = await stockService.getWatchlist();
      if (response.success && response.watchlist) {
        return transformStocks(response.watchlist);
      }
      return [];
    },
    ...options,
  });
}
