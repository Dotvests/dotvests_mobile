import { YStack, Text, ScrollView, XStack, Input, Button } from "tamagui";
import { useRouter } from "expo-router";
import { useTheme } from "tamagui";
import { useState } from "react";
import { Image } from "tamagui";
import { useBalance } from "app/context/balance-context";
import { ArrowUpRight, ArrowDownRight } from "@tamagui/lucide-icons";

export default function Trade() {
  const router = useRouter();
  const theme = useTheme();

  const [isTransacting, setIsTransacting] = useState(false);
  const [transactionSuccess, setTransactionSuccess] = useState<string | null>(
    null
  );
  const { balance, setBalance } = useBalance();

  const pricePerShare = 1869.5;
  const quantity = 10;
  const totalAmount = pricePerShare * quantity;

  const handleMockTransaction = (type: "buy" | "sell") => {
    const newBalance =
      type === "buy" ? balance - totalAmount : balance + totalAmount;

    if (type === "buy" && totalAmount > balance) {
      setTransactionSuccess("❌ Insufficient balance to buy.");
      setTimeout(() => setTransactionSuccess(null), 3000);
      return;
    }

    setIsTransacting(true);
    setTransactionSuccess(null);

    setTimeout(() => {
      setBalance(newBalance);
      setIsTransacting(false);
      setTransactionSuccess(
        type === "buy"
          ? `✅ Bought ${quantity} AIRTELAFRI for ₦${totalAmount.toLocaleString()}`
          : `✅ Sold ${quantity} AIRTELAFRI for ₦${totalAmount.toLocaleString()}`
      );
      setTimeout(() => setTransactionSuccess(null), 3000);
    }, 2000);
  };

  return (
    <YStack flex={1} bg={theme.background} pb={100}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Trade Content */}
        <YStack p="$3">
          <XStack justify="space-between" mb="$4">
            <Text fontSize={24} fontWeight="700" color="#D4AF37">
              Trade
            </Text>
            <Text fontSize={20} color="#D4AF37">
              ⏳
            </Text>
          </XStack>

          <YStack
            bg={theme.card}
            style={{ borderRadius: 8 }}
            p="$4"
            borderWidth={1}
            borderColor="rgba(212, 175, 55, 0.3)"
            mb="$4"
          >
            <XStack justify="space-between" mb="$4">
              <Text fontSize={18} fontWeight="600">
                Airtel Africa (AIRTELAFRI)
              </Text>
              <YStack>
                <Text fontSize={20} fontWeight="700">
                  ₦{pricePerShare.toLocaleString()}
                </Text>
                <XStack gap="$2" items="center">
                  <ArrowUpRight size="$1.5" color="#00C076" />
                  <Text color="#00C076" fontSize={14}>
                    6.38%
                  </Text>
                </XStack>
              </YStack>
            </XStack>

            <YStack
              height={200}
              bg="#121212"
              style={{ borderRadius: 8 }}
              borderWidth={1}
              borderColor="rgba(212, 175, 55, 0.3)"
              justify="center"
              items="center"
              mb="$4"
            >
              <Text color="#D4AF37" fontWeight="600">
                Professional Trading Chart
              </Text>
            </YStack>
          </YStack>

          <XStack
            bg="#121212"
            style={{ borderRadius: 8 }}
            borderWidth={1}
            borderColor="rgba(212, 175, 55, 0.3)"
            mb="$4"
          >
            <Text
              flex={1}
              p="$4"
              style={{ textAlign: "center" }}
              fontWeight="600"
              bg={theme.card}
            >
              Limit
            </Text>
            <Text
              flex={1}
              p="$4"
              style={{ textAlign: "center" }}
              fontWeight="600"
            >
              Market
            </Text>
            <Text
              flex={1}
              p="$4"
              style={{ textAlign: "center" }}
              fontWeight="600"
            >
              Stop
            </Text>
          </XStack>

          <YStack
            bg={theme.card}
            style={{ borderRadius: 8 }}
            p="$4"
            borderWidth={1}
            borderColor="rgba(212, 175, 55, 0.3)"
          >
            <YStack mb="$4">
              <Text fontSize={16} color="#D4AF37" fontWeight="500" mb="$2">
                Order Type
              </Text>
              <Input
                value="Buy"
                editable={false}
                bg="#121212"
                borderWidth={1}
                borderColor="rgba(212, 175, 55, 0.3)"
                style={{ borderRadius: 8 }}
                p="$3"
                color="#FFF"
                fontSize={16}
              />
            </YStack>

            <YStack mb="$4">
              <Text fontSize={16} color="#D4AF37" fontWeight="500" mb="$2">
                Quantity
              </Text>
              <Input
                value={String(quantity)}
                editable={false}
                bg="#121212"
                borderWidth={1}
                borderColor="rgba(212, 175, 55, 0.3)"
                style={{ borderRadius: 8 }}
                p="$3"
                color="#FFF"
                fontSize={16}
              />
            </YStack>

            <YStack mb="$4">
              <Text fontSize={16} color="#D4AF37" fontWeight="500" mb="$2">
                Price per Share
              </Text>
              <XStack position="relative">
                <Input
                  value={pricePerShare.toFixed(2)}
                  editable={false}
                  bg="#121212"
                  borderWidth={1}
                  borderColor="rgba(212, 175, 55, 0.3)"
                  style={{ borderRadius: 8 }}
                  p="$3"
                  color="#FFF"
                  fontSize={16}
                />
                <Text
                  position="absolute"
                  r="$3"
                  t="50%"
                  style={{ transform: "translateY(-50%)" }}
                  color="#D4AF37"
                >
                  NGN
                </Text>
              </XStack>
            </YStack>

            <YStack mb="$4">
              <Text fontSize={16} color="#D4AF37" fontWeight="500" mb="$2">
                Total Amount
              </Text>
              <XStack position="relative">
                <Input
                  value={totalAmount.toLocaleString()}
                  editable={false}
                  bg="#121212"
                  borderWidth={1}
                  borderColor="rgba(212, 175, 55, 0.3)"
                  style={{ borderRadius: 8 }}
                  p="$3"
                  color="#FFF"
                  fontSize={16}
                />
                <Text
                  position="absolute"
                  r="$3"
                  t="50%"
                  style={{ transform: "translateY(-50%)" }}
                  color="#D4AF37"
                >
                  NGN
                </Text>
              </XStack>
            </YStack>

            <XStack justify="space-between" mb="$4">
              <Text fontSize={14}>Available Balance</Text>
              <Text fontSize={14}>
                ₦
                {balance.toLocaleString(undefined, {
                  minimumFractionDigits: 2,
                })}
              </Text>
            </XStack>

            <XStack gap="$3">
              <Button
                flex={1}
                bg="#00C076"
                color="#000"
                fontWeight="600"
                style={{ borderRadius: 8 }}
                disabled={isTransacting || totalAmount > balance}
                pressStyle={{
                  bg: "#00C076",
                  transform: "translateY(-2px)",
                }}
                onPress={() => handleMockTransaction("buy")}
              >
                {isTransacting ? "Processing..." : "Buy AIRTELAFRI"}
              </Button>
              <Button
                flex={1}
                bg="#FF6838"
                color="#FFF"
                fontWeight="600"
                style={{ borderRadius: 8 }}
                disabled={isTransacting}
                pressStyle={{
                  bg: "#FF6838",
                  transform: "translateY(-2px)",
                }}
                onPress={() => handleMockTransaction("sell")}
              >
                {isTransacting ? "Processing..." : "Sell AIRTELAFRI"}
              </Button>
            </XStack>

            {transactionSuccess && (
              <YStack mt="$4" p="$3" style={{ borderRadius: 8 }} bg="#D4AF37">
                <Text
                  color="#000"
                  fontWeight="600"
                  style={{ textAlign: "center" }}
                >
                  {transactionSuccess}
                </Text>
              </YStack>
            )}
          </YStack>
        </YStack>
      </ScrollView>
    </YStack>
  );
}
