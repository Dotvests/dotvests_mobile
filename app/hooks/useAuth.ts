import { useMutation } from '@tanstack/react-query';
import { AxiosError } from 'axios';
import { authService } from '../api/services';
import { useAuthStore } from '../store';
import { LoginCredentials, SignupCredentials } from '../types/models';

export function useLogin() {
  const { setToken, setUser, setError } = useAuthStore();

  return useMutation({
    mutationFn: (credentials: LoginCredentials) => authService.login(credentials),
    onSuccess: (data) => {
      if (data.data) {
        setToken(data.data.token);
        setUser(data.data.user);
        setError(null);
      }
    },
    onError: (error: AxiosError<any>) => {
      setError(error.response?.data?.message || 'Login failed');
    },
  });
}

export function useSignup() {
  const { setToken, setUser, setError } = useAuthStore();

  return useMutation({
    mutationFn: (credentials: SignupCredentials) => authService.signup(credentials),
    onSuccess: (data) => {
      if (data.data) {
        setToken(data.data.token);
        setUser(data.data.user);
        setError(null);
      }
    },
    onError: (error: AxiosError<any>) => {
      setError(error.response?.data?.message || 'Signup failed');
    },
  });
}

export function useLogout() {
  const { logout: clearAuth } = useAuthStore();

  return useMutation({
    mutationFn: () => authService.logout(),
    onSuccess: () => {
      clearAuth();
    },
  });
}
