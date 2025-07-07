import {
  YStack,
  XStack,
  Text,
  Stack,
  Button,
  Image,
  ScrollView,
} from "tamagui";
import { useTheme } from "tamagui";
import { TrendingUp, TrendingDown } from "@tamagui/lucide-icons";
import { useRouter } from "expo-router";

export default function Assets() {
  const theme = useTheme();
  const router = useRouter();

  return (
    <YStack flex={1} bg={theme.background} pb={100}>
      {/* Body Content */}
      <ScrollView contentContainerStyle={{ p: 16 }}>
        {/* Section: Portfolio Summary */}
        <YStack mb="$6">
          <Text fontSize={28} fontWeight="700" color="#D4AF37" mb="$2">
            Portfolio
          </Text>
          <XStack gap="$4">
            {/* Wallet Balance */}
            <YStack
              flex={1}
              bg="rgba(0, 0, 0, 0.4)"
              style={{ borderRadius: 12 }}
              p="$4"
              borderWidth={1}
              borderColor="rgba(212, 175, 55, 0.3)"
            >
              <Text fontSize={14} opacity={0.8} mb="$2">
                Wallet Balance
              </Text>
              <Text fontSize={24} fontWeight="700">
                ₦82,450.25
              </Text>
              <XStack gap="$2" items="center" mt="$2">
                <TrendingUp size="$1" color="#00C076" />
                <Text fontSize={14} color="#00C076">
                  ₦2,300 Today
                </Text>
              </XStack>
            </YStack>

            {/* Total Assets */}
            <YStack
              flex={1}
              bg="rgba(0, 0, 0, 0.4)"
              style={{ borderRadius: 12 }}
              p="$4"
              borderWidth={1}
              borderColor="rgba(212, 175, 55, 0.3)"
            >
              <Text fontSize={14} opacity={0.8} mb="$2">
                Total Assets Value
              </Text>
              <Text fontSize={24} fontWeight="700">
                ₦312,900.00
              </Text>
              <XStack gap="$2" items="center" mt="$2">
                <TrendingUp size="$1" color="#00C076" />
                <Text fontSize={14} color="#00C076">
                  +6.8% This Week
                </Text>
              </XStack>
            </YStack>
          </XStack>
        </YStack>

        {/* Section: Asset Allocation Chart Placeholder */}
        <YStack
          bg="rgba(212, 175, 55, 0.05)"
          style={{ borderRadius: 16 }}
          p="$4"
          borderWidth={1}
          borderColor="rgba(212, 175, 55, 0.3)"
          mb="$6"
        >
          <Text fontSize={20} fontWeight="700" color="#D4AF37" mb="$3">
            Asset Allocation
          </Text>
          <YStack height={200} justify="center" items="center">
            <Text fontSize={14} opacity={0.5}>
              [ Pie Chart Placeholder ]
            </Text>
          </YStack>
        </YStack>

        {/* Section: Holdings */}
        <YStack mb="$6">
          <Text fontSize={20} fontWeight="700" color="#D4AF37" mb="$4">
            Your Holdings
          </Text>

          {/* Asset Row */}
          <XStack
            p="$4"
            bg={theme.card}
            style={{ borderRadius: 12 }}
            borderWidth={1}
            borderColor="rgba(212, 175, 55, 0.2)"
            items="center"
            justify="space-between"
            mb="$3"
          >
            <XStack items="center" gap="$3">
              <YStack
                width={40}
                height={40}
                style={{ borderRadius: 12 }}
                bg="rgba(0, 192, 118, 0.1)"
                justify="center"
                items="center"
              >
                <Text fontSize={18} color="#00C076">
                  💹
                </Text>
              </YStack>
              <YStack>
                <Text fontWeight="600">Growth Fund</Text>
                <Text fontSize={12} opacity={0.6}>
                  ₦125,000 • +12%
                </Text>
              </YStack>
            </XStack>
            <Text fontWeight="600" color="#D4AF37">
              ₦140,000
            </Text>
          </XStack>

          {/* Another asset row */}
          <XStack
            p="$4"
            bg={theme.card}
            style={{ borderRadius: 12 }}
            borderWidth={1}
            borderColor="rgba(212, 175, 55, 0.2)"
            items="center"
            justify="space-between"
            mb="$3"
          >
            <XStack items="center" gap="$3">
              <YStack
                width={40}
                height={40}
                style={{ borderRadius: 12 }}
                bg="rgba(255, 104, 56, 0.1)"
                justify="center"
                items="center"
              >
                <Text fontSize={18} color="#FF6838">
                  🏠
                </Text>
              </YStack>
              <YStack>
                <Text fontWeight="600">Real Estate Bond</Text>
                <Text fontSize={12} opacity={0.6}>
                  ₦90,000 • +8.4%
                </Text>
              </YStack>
            </XStack>
            <Text fontWeight="600" color="#D4AF37">
              ₦97,500
            </Text>
          </XStack>
        </YStack>

        {/* Actions */}
        <XStack gap="$3" justify="space-between">
          <Button
            bg="#D4AF37"
            color="#000"
            fontWeight="600"
            flex={1}
            style={{ borderRadius: 10 }}
            pressStyle={{ bg: "#FFD700" }}
            onPress={() => router.push("/assets")}
          >
            Deposit
          </Button>
          <Button
            bg="#D4AF37"
            color="#000"
            fontWeight="600"
            flex={1}
            style={{ borderRadius: 10 }}
            pressStyle={{ bg: "#FFD700" }}
            onPress={() => router.push("/assets")}
          >
            Withdraw
          </Button>
          <Button
            bg="#D4AF37"
            color="#000"
            fontWeight="600"
            flex={1}
            style={{ borderRadius: 10 }}
            pressStyle={{ bg: "#FFD700" }}
            onPress={() => router.push("/trade")}
          >
            Buy
          </Button>
        </XStack>
      </ScrollView>
    </YStack>
  );
}
