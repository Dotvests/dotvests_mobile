import { Stack } from 'expo-router';

export default function OnboardingLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        animationEnabled: true,
      }}
    >
      <Stack.Screen name="index" />
      <Stack.Screen name="screen1" options={{ animationEnabled: true }} />
      <Stack.Screen name="screen2" options={{ animationEnabled: true }} />
      <Stack.Screen name="screen3" options={{ animationEnabled: true }} />
    </Stack>
  );
}
