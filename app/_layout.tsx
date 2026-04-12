import { YStack, Text, Button, Image } from 'tamagui';
import { useColorScheme } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { Stack, useRouter } from 'expo-router';
import { Provider } from './Provider';
import { useFonts } from 'expo-font';
import { SplashScreen } from 'expo-router';
import { useEffect } from 'react';
import { LinearGradient } from 'expo-linear-gradient';
import { BalanceProvider } from './context/balance-context';
import { useAuthNavigation } from './hooks/useAuthNavigation';
import { View } from 'react-native';

SplashScreen.preventAutoHideAsync();

export function ErrorBoundary() {
  return (
    <YStack flex={1} bg="#000" justify="center" items="center" p="$4">
      <StatusBar style="light" backgroundColor="#000" />
      <Text color="#FF6838" fontSize={18} fontWeight="bold" mb="$4">
        App Error
      </Text>
      <Text color="#FFF" fontSize={14} textAlign="center" opacity={0.8}>
        The app encountered an error. Please restart the app.
      </Text>
    </YStack>
  );
}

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
    return (
      <YStack flex={1} bg="#000" justify="center" items="center">
        <Text color="#D4AF37">Loading fonts...</Text>
      </YStack>
    );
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
  const colorScheme = useColorScheme();
  const authNav = useAuthNavigation();
  const isReady = authNav?.isReady ?? false;
  const isAuthenticated = authNav?.isAuthenticated ?? false;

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
          animationEnabled: false,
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
