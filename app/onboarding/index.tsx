import { YStack, Text, Button, Image, XStack } from 'tamagui';
import { useRouter } from 'expo-router';
import { useTheme } from 'tamagui';
import { LinearGradient } from 'expo-linear-gradient';
import { StatusBar } from 'expo-status-bar';
import { useState, useEffect } from 'react';

export default function OnboardingWelcome() {
  const router = useRouter();
  const theme = useTheme();
  const [animateElements, setAnimateElements] = useState(false);

  useEffect(() => {
    setTimeout(() => setAnimateElements(true), 300);
  }, []);

  return (
    <YStack flex={1} bg="#000" position="relative">
      <StatusBar style="light" backgroundColor="#000" />

      {/* Animated Background */}
      <YStack position="absolute" t={0} l={0} width="100%" height="100%" z={1}>
        <LinearGradient
          colors={[
            'rgba(212, 175, 55, 0.1)',
            'rgba(0, 0, 0, 0.95)',
            'rgba(212, 175, 55, 0.08)',
          ]}
          start={[0, 0]}
          end={[1, 1]}
          style={{ flex: 1 }}
        />
      </YStack>

      {/* Content */}
      <YStack flex={1} z={10} justify="space-between" p="$4" pt="$8" pb="$8">
        {/* Logo */}
        <YStack
          animation={animateElements ? 'bouncy' : undefined}
          enterStyle={{ opacity: 0, scale: 0.8 }}
          style={{ animationDuration: '800ms' }}
          items="center"
          height={20}
        >
          <Image
            source={require('../../assets/images/logo.png')}
            width={40}
            height={16}
            style={{ borderRadius: 4, opacity: 0.6 }}
          />
        </YStack>

        {/* Main Content */}
        <YStack
          gap="$4"
          animation={animateElements ? 'bouncy' : undefined}
          enterStyle={{ opacity: 0, y: 30 }}
          style={{ animationDuration: '800ms', animationDelay: '200ms' }}
        >
          <YStack gap="$3" items="center">
            <Text
              fontSize={32}
              fontWeight="800"
              color="#D4AF37"
              textAlign="center"
              letterSpacing={-0.5}
            >
              Welcome to DotVests
            </Text>
            <Text
              fontSize={16}
              color="#FFF"
              opacity={0.8}
              textAlign="center"
              lineHeight={24}
            >
              Africa's First Blockchain-Powered Tokenized Stock Exchange
            </Text>
          </YStack>

          <YStack
            gap="$3"
            mt="$4"
            p="$4"
            bg="rgba(212, 175, 55, 0.1)"
            borderRadius={16}
            borderWidth={1}
            borderColor="rgba(212, 175, 55, 0.3)"
          >
            <XStack gap="$3">
              <Text fontSize={24}>💰</Text>
              <YStack flex={1}>
                <Text fontSize={14} fontWeight="600" color="#D4AF37">
                  Invest & Trade
                </Text>
                <Text fontSize={12} color="#FFF" opacity={0.7}>
                  Buy & sell Nigerian stocks with ease
                </Text>
              </YStack>
            </XStack>

            <XStack gap="$3">
              <Text fontSize={24}>🔒</Text>
              <YStack flex={1}>
                <Text fontSize={14} fontWeight="600" color="#D4AF37">
                  Secure & Safe
                </Text>
                <Text fontSize={12} color="#FFF" opacity={0.7}>
                  Blockchain-backed security for your assets
                </Text>
              </YStack>
            </XStack>

            <XStack gap="$3">
              <Text fontSize={24}>⚡</Text>
              <YStack flex={1}>
                <Text fontSize={14} fontWeight="600" color="#D4AF37">
                  Instant Transactions
                </Text>
                <Text fontSize={12} color="#FFF" opacity={0.7}>
                  Real-time trading with zero fees
                </Text>
              </YStack>
            </XStack>
          </YStack>
        </YStack>

        {/* Action Buttons */}
        <YStack
          gap="$3"
          animation={animateElements ? 'bouncy' : undefined}
          enterStyle={{ opacity: 0, y: 30 }}
          style={{ animationDuration: '800ms', animationDelay: '400ms' }}
        >
          <Button
            size="$5"
            bg="#D4AF37"
            color="#000"
            fontWeight="700"
            borderRadius={12}
            onPress={() => router.push('/onboarding/screen1')}
          >
            Get Started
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
            Already have an account? Log In
          </Button>
        </YStack>
      </YStack>
    </YStack>
  );
}
