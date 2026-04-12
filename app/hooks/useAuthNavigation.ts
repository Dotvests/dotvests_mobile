import { useEffect, useState } from 'react';
import { useRouter, useSegments } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useAuthStore } from '../store';

/**
 * Hook to manage navigation based on auth state
 * - First time: Show onboarding
 * - Has token: Show app
 * - No token: Show login
 */
export function useAuthNavigation() {
  const router = useRouter();
  const segments = useSegments();
  const { token, hydrate, isLoading, onboardingCompleted, setOnboardingCompleted } = useAuthStore();
  const [isCheckingAuth, setIsCheckingAuth] = useState(true);

  useEffect(() => {
    const checkAuth = async () => {
      try {
        // Hydrate auth state from AsyncStorage
        await hydrate();

        // Try to restore onboarding state
        try {
          const onboardingDone = await AsyncStorage.getItem('onboarding_completed');
          if (onboardingDone) {
            setOnboardingCompleted(true);
          }
        } catch (error) {
          // AsyncStorage not available - that's okay
        }
      } catch (error) {
        console.warn('Error checking auth:', error);
      } finally {
        setIsCheckingAuth(false);
      }
    };

    checkAuth();
  }, [hydrate, setOnboardingCompleted]);

  // Navigation logic
  useEffect(() => {
    if (isCheckingAuth) return; // Still loading

    try {
      const inAuthGroup = segments?.[0] === 'auth';
      const inOnboardingGroup = segments?.[0] === 'onboarding';
      const inAppGroup = segments?.[0] === '(tabs)';

      // Don't auto-navigate while in onboarding - let user click buttons
      if (inOnboardingGroup) {
        return;
      }

      if (!token) {
        // No token - user needs to login
        if (!onboardingCompleted) {
          // First time - show onboarding
          if (!inOnboardingGroup) {
            console.log('Navigating to onboarding');
            router.replace('/onboarding');
          }
        } else {
          // Returning user - show login
          if (!inAuthGroup) {
            console.log('Navigating to login');
            router.replace('/auth/login');
          }
        }
      } else {
        // Has token - show app
        if (!inAppGroup) {
          console.log('Navigating to app');
          router.replace('/(tabs)');
        }
      }
    } catch (error) {
      console.error('Navigation error:', error);
    }
  }, [token, onboardingCompleted, isCheckingAuth, segments, router]);

  return {
    isReady: !isCheckingAuth && !isLoading,
    isAuthenticated: !!token,
    onboardingCompleted,
    completeOnboarding: setOnboardingCompleted,
  };
}
