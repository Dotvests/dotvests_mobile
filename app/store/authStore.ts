import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { DotvestUser } from '../api/services/authService';

interface AuthState {
  token: string | null;
  refreshToken: string | null;
  user: DotvestUser | null;
  isLoading: boolean;
  error: string | null;
  onboardingCompleted: boolean;
  slippageToleranceBps: number;

  setToken: (token: string | null) => void;
  setRefreshToken: (token: string | null) => void;
  setUser: (user: DotvestUser | null) => void;
  setError: (error: string | null) => void;
  setIsLoading: (loading: boolean) => void;
  setOnboardingCompleted: (completed: boolean) => void;
  setSlippageTolerance: (bps: number) => void;
  logout: () => void;
  hydrate: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set, get) => ({
  token: null,
  refreshToken: null,
  user: null,
  isLoading: false,
  error: null,
  onboardingCompleted: false,
  slippageToleranceBps: 50, // Default 0.5%

  setToken: (token) => {
    set({ token });
    if (token) {
      AsyncStorage.setItem('auth_token', token).catch(() => {});
    } else {
      AsyncStorage.removeItem('auth_token').catch(() => {});
    }
  },

  setRefreshToken: (token) => {
    set({ refreshToken: token });
    if (token) {
      import('expo-secure-store').then(SecureStore => {
        SecureStore.setItemAsync('refresh_token', token).catch(() => {});
      });
    } else {
      import('expo-secure-store').then(SecureStore => {
        SecureStore.deleteItemAsync('refresh_token').catch(() => {});
      });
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

  setSlippageTolerance: (bps) => {
    set({ slippageToleranceBps: bps });
    AsyncStorage.setItem('slippage_tolerance', bps.toString()).catch(() => {});
  },

  logout: () => {
    set({ token: null, refreshToken: null, user: null, error: null });
    AsyncStorage.removeItem('auth_token').catch(() => {});
    AsyncStorage.removeItem('user').catch(() => {});
    import('expo-secure-store').then(SecureStore => {
      SecureStore.deleteItemAsync('refresh_token').catch(() => {});
    });
  },

  hydrate: async () => {
    try {
      set({ isLoading: true });

      // Add a small delay to ensure native modules are initialized
      await new Promise(resolve => setTimeout(resolve, 100));

      const token = await AsyncStorage.getItem('auth_token');
      const user = await AsyncStorage.getItem('user');
      const slippage = await AsyncStorage.getItem('slippage_tolerance');
      
      let refreshToken = null;
      try {
        const SecureStore = await import('expo-secure-store');
        refreshToken = await SecureStore.getItemAsync('refresh_token');
      } catch (e) {
        console.warn('SecureStore not available during hydration');
      }

      set({
        token,
        refreshToken,
        user: user ? JSON.parse(user) : null,
        slippageToleranceBps: slippage ? parseInt(slippage) : 50,
        isLoading: false,
      });
    } catch (error) {
      console.warn('Could not load auth state:', error);
      set({ isLoading: false, token: null, user: null });
    }
  },
}));
