import { YStack, Text, Button, XStack, Card } from 'tamagui';
import { useRouter } from 'expo-router';
import { useState, useEffect } from 'react';
import { ChevronRight } from '@tamagui/lucide-icons';

export default function OnboardingScreen1() {
  const router = useRouter();
  const [animateElements, setAnimateElements] = useState(false);

  useEffect(() => {
    setTimeout(() => setAnimateElements(true), 300);
  }, []);

  return (
    <YStack flex={1} bg="#000" p="$4" justify="space-between" pt="$12" pb="$6">
      {/* Progress Indicator */}
      <XStack gap="$2" mb="$6">
        {[1, 2, 3].map((i) => (
          <YStack
            key={i}
            flex={1}
            height={4}
            bg={i === 1 ? '#D4AF37' : 'rgba(212, 175, 55, 0.3)'}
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
          📈
        </Text>
        <Text
          fontSize={28}
          fontWeight="800"
          color="#D4AF37"
          textAlign="center"
          mb="$3"
          letterSpacing={-0.5}
        >
          Trade Like a Pro
        </Text>
        <Text
          fontSize={16}
          color="#FFF"
          opacity={0.8}
          textAlign="center"
          lineHeight={24}
        >
          Access real-time market data, advanced charts, and professional trading tools all in your pocket.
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
          onPress={() => router.push('/onboarding/screen2')}
          icon={<ChevronRight size={20} />}
          pressStyle={{ scale: 0.98 }}
        >
          Next
        </Button>
        <Button
          size="$4"
          bg="transparent"
          color="#FFF"
          opacity={0.6}
          fontWeight="600"
          borderRadius={12}
          onPress={() => router.push('/auth/login')}
        >
          Skip for now
        </Button>
      </YStack>
    </YStack>
  );
}
