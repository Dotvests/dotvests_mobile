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
  const { token, hydrate, isLoading } = useAuthStore();
  const [isCheckingAuth, setIsCheckingAuth] = useState(true);
  const [onboardingCompleted, setOnboardingCompleted] = useState(false);

  useEffect(() => {
    const checkAuth = async () => {
      try {
        // Add a small delay to ensure native modules are initialized
        await new Promise(resolve => setTimeout(resolve, 150));

        // Check if onboarding was completed
        try {
          const onboardingDone = await AsyncStorage.getItem('onboarding_completed');
          setOnboardingCompleted(!!onboardingDone);
        } catch (storageError) {
          // AsyncStorage might not be available yet - that's okay
          console.warn('Could not check onboarding state:', storageError);
          setOnboardingCompleted(false);
        }

        // Hydrate auth state
        await hydrate();
      } catch (error) {
        console.warn('Error checking auth:', error);
      } finally {
        setIsCheckingAuth(false);
      }
    };

    checkAuth();
  }, [hydrate]);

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

  /**
   * Mark onboarding as completed
   */
  const completeOnboarding = async () => {
    try {
      await AsyncStorage.setItem('onboarding_completed', 'true');
      setOnboardingCompleted(true);
    } catch (error) {
      console.error('Error saving onboarding state:', error);
    }
  };

  return {
    isReady: !isCheckingAuth && !isLoading,
    isAuthenticated: !!token,
    onboardingCompleted,
    completeOnboarding,
  };
}
