import { useQuery, UseQueryOptions } from '@tanstack/react-query';
import { AxiosError } from 'axios';
import { portfolioService } from '../api/services';

export function usePortfolio(options?: UseQueryOptions<any, AxiosError>) {
  return useQuery({
    queryKey: ['portfolio'],
    queryFn: () => portfolioService.getPortfolio(),
    refetchInterval: 1000 * 60, // Refetch every minute
    ...options,
  });
}

export function usePortfolioPerformance(options?: UseQueryOptions<any, AxiosError>) {
  return useQuery({
    queryKey: ['portfolio', 'performance'],
    queryFn: () => portfolioService.getPerformanceSummary(),
    refetchInterval: 1000 * 60, // Refetch every minute
    ...options,
  });
}
