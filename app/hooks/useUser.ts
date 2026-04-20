import { useQuery, UseQueryOptions } from '@tanstack/react-query';
import { AxiosError } from 'axios';
import { userService } from '../api/services';
import { DotvestUser } from '../api/services/authService';

export function useUser(options?: UseQueryOptions<any, AxiosError>) {
  return useQuery({
    queryKey: ['user', 'profile'],
    queryFn: () => userService.getProfile(),
    staleTime: 1000 * 60 * 5, // 5 minutes
    ...options,
  });
}
