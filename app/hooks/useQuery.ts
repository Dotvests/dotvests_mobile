import { useQuery as useReactQuery, UseQueryOptions } from '@tanstack/react-query';
import { AxiosError } from 'axios';
import apiClient from '../api/client';

export function useQuery<T>(
  key: string[],
  url: string,
  options?: Omit<UseQueryOptions<T, AxiosError>, 'queryKey' | 'queryFn'>
) {
  return useReactQuery<T, AxiosError>({
    queryKey: key,
    queryFn: async () => {
      const response = await apiClient.get(url);
      return response.data;
    },
    ...options,
  });
}
