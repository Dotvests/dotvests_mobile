import {
  useMutation as useReactMutation,
  UseMutationOptions,
  UseMutationResult,
} from '@tanstack/react-query';
import { AxiosError } from 'axios';
import apiClient from '../api/client';

interface MutationOptions<T, V> extends Omit<UseMutationOptions<T, AxiosError, V>, 'mutationFn'> {
  url: string;
  method?: 'post' | 'put' | 'patch' | 'delete';
}

export function useMutation<T = any, V = any>(
  options: MutationOptions<T, V>
): UseMutationResult<T, AxiosError, V> {
  const { url, method = 'post', ...rest } = options;

  return useReactMutation<T, AxiosError, V>({
    mutationFn: async (data: V) => {
      const response = await apiClient[method](url, data);
      return response.data;
    },
    ...rest,
  });
}
