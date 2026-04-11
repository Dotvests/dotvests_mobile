import { useQuery, UseQueryOptions, useQueryClient } from '@tanstack/react-query';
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

export function usePortfolioOverview(options?: UseQueryOptions<any, AxiosError>) {
  return useQuery({
    queryKey: ['portfolio', 'overview'],
    queryFn: () => portfolioService.getPortfolioOverview(),
    refetchInterval: 1000 * 60, // Refetch every minute
    ...options,
  });
}

export function usePortfolioMetrics(options?: UseQueryOptions<any, AxiosError>) {
  return useQuery({
    queryKey: ['portfolio', 'metrics'],
    queryFn: () => portfolioService.getPortfolioMetrics(),
    refetchInterval: 1000 * 60, // Refetch every minute
    ...options,
  });
}

export function usePortfolioHoldings(options?: UseQueryOptions<any, AxiosError>) {
  return useQuery({
    queryKey: ['portfolio', 'holdings'],
    queryFn: () => portfolioService.getHoldings(),
    ...options,
  });
}

export function usePortfolioPerformance(
  period: 'DAY' | 'WEEK' | 'MONTH' | 'YEAR' | 'ALL',
  options?: UseQueryOptions<any, AxiosError>
) {
  return useQuery({
    queryKey: ['portfolio', 'performance', period],
    queryFn: () => portfolioService.getPerformance(period),
    ...options,
  });
}

export function usePortfolioAllocation(options?: UseQueryOptions<any, AxiosError>) {
  return useQuery({
    queryKey: ['portfolio', 'allocation'],
    queryFn: () => portfolioService.getAllocation(),
    ...options,
  });
}

export function usePortfolioDiversification(
  options?: UseQueryOptions<any, AxiosError>
) {
  return useQuery({
    queryKey: ['portfolio', 'diversification'],
    queryFn: () => portfolioService.getDiversification(),
    ...options,
  });
}

export function usePortfolioAlerts(options?: UseQueryOptions<any, AxiosError>) {
  return useQuery({
    queryKey: ['portfolio', 'alerts'],
    queryFn: () => portfolioService.getAlerts(),
    ...options,
  });
}

// Helper hook to refetch all portfolio data
export function useRefreshPortfolio() {
  const queryClient = useQueryClient();

  return () => {
    queryClient.refetchQueries({ queryKey: ['portfolio'] });
  };
}
