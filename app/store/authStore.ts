import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { DotvestUser } from '../api/services/authService';

interface AuthState {
  token: string | null;
  user: DotvestUser | null;
  isLoading: boolean;
  error: string | null;
  onboardingCompleted: boolean;

  setToken: (token: string | null) => void;
  setUser: (user: DotvestUser | null) => void;
  setError: (error: string | null) => void;
  setIsLoading: (loading: boolean) => void;
  setOnboardingCompleted: (completed: boolean) => void;
  logout: () => void;
  hydrate: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set) => ({
  token: null,
  user: null,
  isLoading: false,
  error: null,
  onboardingCompleted: false,

  setToken: (token) => {
    set({ token });
    if (token) {
      AsyncStorage.setItem('auth_token', token).catch(() => {});
    } else {
      AsyncStorage.removeItem('auth_token').catch(() => {});
    }
  },

  setUser: (user) => {
    set({ user });
    if (user) {
      AsyncStorage.setItem('user', JSON.stringify(user)).catch(() => {});
    } else {
      AsyncStorage.removeItem('user').catch(() => {});
    }
  },

  setError: (error) => set({ error }),

  setIsLoading: (loading) => set({ isLoading: loading }),

  setOnboardingCompleted: (completed) => {
    set({ onboardingCompleted: completed });
    if (completed) {
      AsyncStorage.setItem('onboarding_completed', 'true').catch(() => {});
    }
  },

  logout: () => {
    set({ token: null, user: null, error: null });
    AsyncStorage.removeItem('auth_token').catch(() => {});
    AsyncStorage.removeItem('user').catch(() => {});
  },

  hydrate: async () => {
    try {
      set({ isLoading: true });

      // Add a small delay to ensure native modules are initialized
      await new Promise(resolve => setTimeout(resolve, 100));

      const token = await AsyncStorage.getItem('auth_token');
      const user = await AsyncStorage.getItem('user');

      set({
        token,
        user: user ? JSON.parse(user) : null,
        isLoading: false,
      });
    } catch (error) {
      // AsyncStorage might not be available on first run
      // Just silently continue - user will be shown login screen
      console.warn('Could not load auth state:', error);
      set({ isLoading: false, token: null, user: null });
    }
  },
}));
