import { useMutation } from '@tanstack/react-query';
import { AxiosError } from 'axios';
import { authService, LoginPayload, SignupPayload } from '../api/services/authService';
import { useAuthStore } from '../store';

export function useLogin() {
  const { setToken, setUser, setError } = useAuthStore();

  return useMutation({
    mutationFn: (credentials: LoginPayload) => authService.login(credentials),
    onSuccess: (response) => {
      if (response.success && response.token && response.user) {
        setToken(response.token);
        setUser(response.user);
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
  const { completeOnboarding } = useAuthNavigation();

  return useMutation({
    mutationFn: (credentials: SignupPayload) => authService.signup(credentials),
    onSuccess: async (response) => {
      if (response.success && response.token && response.user) {
        // Mark onboarding as completed
        await completeOnboarding();
        setToken(response.token);
        setUser(response.user);
        setError(null);
      }
    },
    onError: (error: AxiosError<any>) => {
      setError(error.response?.data?.message || 'Signup failed');
    },
  });
}

/**
 * Get auth navigation helper
 */
export function useAuthNavigation() {
  const router = useRouter();
  const { token } = useAuthStore();

  const completeOnboarding = async () => {
    try {
      await AsyncStorage.setItem('onboarding_completed', 'true');
    } catch (error) {
      console.error('Error saving onboarding state:', error);
    }
  };

  return { completeOnboarding };
}

// Import AsyncStorage
import AsyncStorage from '@react-native-async-storage/async-storage';

export function useLogout() {
  const { logout: clearAuth } = useAuthStore();

  return useMutation({
    mutationFn: async () => {
      clearAuth();
      return { success: true };
    },
  });
}
