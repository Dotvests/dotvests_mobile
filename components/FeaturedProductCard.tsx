import { YStack, XStack, Text, Button } from 'tamagui';
import React from 'react';
import { useTheme } from "tamagui";



export function FeaturedProductCard({
  label,
  emoji,
  title,
  yieldPercent,
  features,
}: {
  label: string;
  emoji: string;
  title: string;
  yieldPercent: string;
  features: string[];
}) {

    const theme = useTheme();
  
  return (
    <YStack
      width={300}
      bg={theme.background}
      style={{ borderRadius : 16 }}
      borderWidth={1}
      borderColor="rgba(212, 175, 55, 0.3)"
      pressStyle={{
        transform: 'translateY(-5px)',
        boxShadow: '0 10px 25px rgba(212, 175, 55, 0.15)',
      }}
    >
      <YStack
        p="$4"
        bg="rgba(212, 175, 55, 0.05)"
        borderBottomWidth={1}
        borderColor="rgba(212, 175, 55, 0.2)"
      >
        <Text
          fontSize={12}
          bg="#00C076"
          color="#000"
          fontWeight="600"
          px="$2"
          py="$1"
          style={{ borderRadius: 20 }}
        >
          {label}
        </Text>
        <XStack gap="$3" mt="$4">
          <YStack
            width={40}
            height={40}
            style={{ borderRadius : 12 }}
            bg="rgba(212, 175, 55, 0.1)"
            justify="center"
            items="center"
          >
            <Text fontSize={18} color="#D4AF37">{emoji}</Text>
          </YStack>
          <Text fontSize={20} fontWeight="700">{title}</Text>
        </XStack>
        <Text fontSize={28} fontWeight="700" color="#D4AF37" mt="$2">
          {yieldPercent}
        </Text>
        <Text fontSize={14} opacity={0.8}>Annual Percentage Yield</Text>
      </YStack>
      <YStack p="$4">
        <YStack gap="$3" mb="$4">
          {features.map((feature, i) => (
            <XStack key={i} gap="$2" items="center">
              <Text fontSize={14} color="#D4AF37">✅</Text>
              <Text fontSize={14}>{feature}</Text>
            </XStack>
          ))}
        </YStack>
        <Button
          bg="#D4AF37"
          color="#000"
          fontWeight="600"
          style={{ borderRadius : 10 }}
          pressStyle={{ bg: '#FFD700', transform: 'translateY(-2px)' }}
        >
          Start Earning
        </Button>
      </YStack>
    </YStack>
  );
}
