import { useQuery, UseQueryOptions } from '@tanstack/react-query';
import { AxiosError } from 'axios';
import { portfolioService } from '../api/services';
import {
  transformPortfolio,
  transformPerformanceSummary,
  PortfolioUI,
  PerformanceSummaryUI,
} from '../api/transformers';

/**
 * Get portfolio with holdings - returns UI-ready data
 */
export function usePortfolioUI(options?: UseQueryOptions<PortfolioUI, AxiosError>) {
  return useQuery<PortfolioUI, AxiosError>({
    queryKey: ['portfolio-ui'],
    queryFn: async () => {
      const [portfolioRes, performanceRes] = await Promise.all([
        portfolioService.getPortfolio(),
        portfolioService.getPerformanceSummary(),
      ]);

      if (portfolioRes.success) {
        return transformPortfolio(portfolioRes, performanceRes.performance);
      }

      throw new Error('Failed to fetch portfolio');
    },
    refetchInterval: 1000 * 60, // Refetch every minute
    ...options,
  });
}

/**
 * Get performance summary - returns UI-ready data
 */
export function usePortfolioPerformanceUI(
  options?: UseQueryOptions<PerformanceSummaryUI, AxiosError>
) {
  return useQuery<PerformanceSummaryUI, AxiosError>({
    queryKey: ['portfolio-performance-ui'],
    queryFn: async () => {
      const response = await portfolioService.getPerformanceSummary();
      if (response.success && response.performance) {
        return transformPerformanceSummary(response.performance);
      }
      throw new Error('Failed to fetch performance');
    },
    refetchInterval: 1000 * 60, // Refetch every minute
    ...options,
  });
}
