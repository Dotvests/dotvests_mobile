import { YStack, Text, Button, XStack } from 'tamagui';
import { useRouter } from 'expo-router';
import { useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function OnboardingScreen3() {
  const router = useRouter();
  const [animateElements, setAnimateElements] = useState(false);

  useEffect(() => {
    setTimeout(() => setAnimateElements(true), 300);
  }, []);

  const handleCreateAccount = async () => {
    try {
      console.log('Create account button pressed');
      // Mark onboarding as complete
      let retries = 3;
      while (retries > 0) {
        try {
          await AsyncStorage.setItem('onboarding_completed', 'true');
          console.log('Onboarding marked complete');
          break;
        } catch (err) {
          retries--;
          if (retries > 0) {
            console.warn('AsyncStorage not ready, retrying...');
            await new Promise(resolve => setTimeout(resolve, 100));
          } else {
            throw err;
          }
        }
      }
      // Navigate to signup
      console.log('Navigating to signup');
      router.push('/auth/signup');
      console.log('Navigation called');
    } catch (error) {
      console.error('Error in handleCreateAccount:', error);
      // Still navigate even if AsyncStorage fails
      console.log('Navigating to signup despite error');
      router.push('/auth/signup');
    }
  };

  return (
    <YStack flex={1} bg="#000" p="$4" justify="space-between" pt="$12" pb="$6">
      {/* Progress Indicator */}
      <XStack gap="$2" mb="$6">
        {[1, 2, 3].map((i) => (
          <YStack
            key={i}
            flex={1}
            height={4}
            bg="#D4AF37"
            borderRadius={2}
          />
        ))}
      </XStack>

      {/* Content */}
      <YStack
        flex={1}
        justify="center"
        animation={animateElements ? 'bouncy' : undefined}
        enterStyle={{ opacity: 0, y: 30 }}
        style={{ animationDuration: '600ms' }}
      >
        <Text fontSize={48} textAlign="center" mb="$4">
          💎
        </Text>
        <Text
          fontSize={28}
          fontWeight="800"
          color="#D4AF37"
          textAlign="center"
          mb="$3"
          letterSpacing={-0.5}
        >
          Start Your Journey
        </Text>
        <Text
          fontSize={16}
          color="#FFF"
          opacity={0.8}
          textAlign="center"
          lineHeight={24}
        >
          Join thousands of Africans investing in their future. Zero fees, zero limits.
        </Text>
      </YStack>

      {/* Navigation */}
      <YStack gap="$3">
        <Button
          size="$5"
          bg="#D4AF37"
          color="#000"
          fontWeight="700"
          borderRadius={12}
          onPress={() => {
            console.log('Button pressed');
            handleCreateAccount();
          }}
          pressStyle={{ scale: 0.98 }}
        >
          Create Account
        </Button>
        <Button
          size="$5"
          bg="transparent"
          color="#D4AF37"
          fontWeight="700"
          borderRadius={12}
          borderWidth={1}
          borderColor="#D4AF37"
          onPress={() => router.push('/auth/login')}
        >
          Log In
        </Button>
      </YStack>
    </YStack>
  );
}
