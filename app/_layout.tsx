import { YStack, Text } from 'tamagui';
import { StatusBar } from 'expo-status-bar';
import { Stack } from 'expo-router';
import { Provider } from './Provider';
import Config from './constants/Config';
import { useFonts } from 'expo-font';
import { SplashScreen } from 'expo-router';
import { useEffect } from 'react';
import { BalanceProvider } from './context/balance-context';
import { useAuthNavigation } from './hooks/useAuthNavigation';

SplashScreen.preventAutoHideAsync();

export { ErrorBoundary } from 'expo-router';

export default function RootLayout() {
  const [interLoaded, interError] = useFonts({
    Inter: require('@tamagui/font-inter/otf/Inter-Medium.otf'),
    InterBold: require('@tamagui/font-inter/otf/Inter-Bold.otf'),
  });

  useEffect(() => {
    if (interLoaded || interError) {
      SplashScreen.hideAsync();
    }
  }, [interLoaded, interError]);

  if (!interLoaded && !interError) {
    return null;
  }

  return (
    <Provider>
      <BalanceProvider>
        <RootLayoutNav />
      </BalanceProvider>
    </Provider>
  );
}

function RootLayoutNav() {
  const { isReady } = useAuthNavigation();

  // Show loading screen while checking auth
  if (!isReady) {
    return (
      <YStack flex={1} bg="#000" justify="center" items="center">
        <StatusBar style="light" backgroundColor="#000" />
        <Text color="#D4AF37" fontSize={16}>
          Loading...
        </Text>
      </YStack>
    );
  }

  return (
    <YStack flex={1} bg="#000">
      <StatusBar style="light" backgroundColor="#000" />
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: '#000' },
        }}
      >
        {/* Onboarding Screens */}
        <Stack.Screen name="onboarding" />

        {/* Auth Screens */}
        <Stack.Screen name="auth" />

        {/* App Screens */}
        <Stack.Screen name="(tabs)" />

        {/* Modal Screens */}
        <Stack.Screen
          name="modal"
          options={{
            title: 'DotVest',
            presentation: 'modal',
            animation: 'slide_from_right',
            gestureEnabled: true,
            gestureDirection: 'horizontal',
            headerShown: true,
            headerStyle: { backgroundColor: '#1A1A1A' },
            headerTintColor: '#D4AF37',
          }}
        />

        <Stack.Screen
          name="profile"
          options={{
            title: 'Profile',
            headerShown: true,
            headerStyle: { backgroundColor: '#000' },
            headerTintColor: '#D4AF37',
            headerTitleStyle: { fontWeight: '700' },
          }}
        />
      </Stack>
    </YStack>
  );
}
