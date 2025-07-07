import {
  YStack,
  Text,
  Stack,
  Image,
  XStack,
  Button,
  ScrollView,
} from "tamagui";
import { useRouter } from "expo-router";
import { useState, useEffect } from "react";
import { useTheme } from "tamagui";
import { useBalance } from "../context/balance-context"; // ✅ import the balance context
import { ArrowUpRight, ArrowDownRight } from "@tamagui/lucide-icons";

export default function Home() {
  const router = useRouter();
  const theme = useTheme();
  const { balance, setBalance } = useBalance(); // ✅ use the global balance
  const [currency, setCurrency] = useState<"NGN" | "USD">("NGN");

  const mockStocks = [
    {
      name: "MTNN",
      price: 315.2,
      change: "+3.59%",
      trend: "up",
      logo: require("../../assets/images/mtnlogo.jpg"),
    },
    {
      name: "DANGCEM",
      price: 614.28,
      change: "-1.24%",
      trend: "down",
      logo: require("../../assets/images/dangotelogo.jpg"),
    },
    {
      name: "DOTVEST",
      price: 341.25,
      change: "+8.70%",
      trend: "up",
      logo: require("../../assets/images/dotvestlogo.jpg"),
    },
    {
      name: "ZENITHBANK",
      price: 45.8,
      change: "+2.15%",
      trend: "up",
      logo: require("../../assets/images/gtbanklogo.jpg"),
    },
    {
      name: "GTCO",
      price: 32.15,
      change: "-0.87%",
      trend: "down",
      logo: require("../../assets/images/gtbanklogo.jpg"),
    },
  ];

  const currentVal = balance; // ✅ already a number
  const formattedBalance =
    currency === "NGN"
      ? `₦${balance.toLocaleString(undefined, { minimumFractionDigits: 2 })}`
      : `$${(balance / 500).toFixed(2)}`;

  useEffect(() => {
    const interval = setInterval(() => {
      const fluctuation = (Math.random() - 0.5) * 1000;
      const newVal = Math.max(0, balance + fluctuation);

      setBalance(parseFloat(newVal.toFixed(2))); // ✅ save as number
    }, 5000);

    return () => clearInterval(interval);
  }, [currency, balance]);

  return (
    <YStack flex={1} bg={theme.background} pb={100}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Banner */}
        <YStack
          m="$3"
          p="$3"
          bg="rgba(212, 175, 55, 0.15)"
          style={{ borderRadius: 8 }}
          borderColor="#D4AF37"
          borderWidth={1}
        >
          <Text fontSize={18} color="#D4AF37" mb="$1">
            Welcome to DotVest Pro Trading!
          </Text>
          <Text fontSize={14} color="#FFF" opacity={0.9}>
            Trade Nigerian stocks with zero fees for 30 days
          </Text>
        </YStack>

        {/* Account Balance */}
        <YStack
          m="$3"
          p="$3"
          bg={theme.card}
          style={{ borderRadius: 8 }}
          borderColor="rgba(212, 175, 55, 0.3)"
          borderWidth={1}
        >
          <Text
            fontSize={16}
            color="#D4AF37"
            style={{ textAlign: "center" }}
            mb="$2"
            fontWeight="600"
          >
            Account Balance
          </Text>

          <XStack justify="center" gap="$2" mb="$2">
            {["NGN", "USD"].map((cur) => (
              <Text
                key={cur}
                fontSize={14}
                px="$2"
                style={{ borderRadius: 4 }}
                bg={currency === cur ? "#D4AF37" : "transparent"}
                color={currency === cur ? "#000" : "#FFF"}
                onPress={() => setCurrency(cur as "NGN" | "USD")}
                pressStyle={{ bg: "rgba(212, 175, 55, 0.2)" }}
              >
                {cur}
              </Text>
            ))}
          </XStack>

          <Text
            style={{ textAlign: "center" }}
            fontSize={32}
            fontWeight="700"
            color="#FFF"
            mb="$2"
          >
            {formattedBalance}
          </Text>

          {/* Actions */}
          <XStack justify="space-around">
            {[
              { label: "Deposit", icon: "➕" },
              { label: "Withdraw", icon: "➖" },
              { label: "Transfer", icon: "↔️" },
            ].map(({ label, icon }) => (
              <YStack
                key={label}
                items="center"
                gap="$1"
                onPress={() => {
                  if (label === "Deposit") router.push("/assets");
                  else if (label === "Withdraw") router.push("/assets");
                  else if (label === "Transfer") router.push("/assets");
                }}
              >
                <YStack
                  width={40}
                  height={40}
                  bg="rgba(212, 175, 55, 0.1)"
                  borderColor="rgba(212, 175, 55, 0.3)"
                  borderWidth={1}
                  justify="center"
                  items="center"
                >
                  <Text fontSize={20} color="#D4AF37">
                    {icon}
                  </Text>
                </YStack>
                <Text fontSize={12} color="#FFF" opacity={0.8}>
                  {label}
                </Text>
              </YStack>
            ))}
          </XStack>
        </YStack>

        {/* Feature Cards */}
        <YStack px="$3" gap="$3">
          {/* ... Feature Cards Loop (unchanged) ... */}
        </YStack>

        {/* Market Section */}
        <YStack px="$3" mt="$4">
          <Text fontSize={16} color="#D4AF37" mb="$2">
            ✦ Nigerian Stock Market
          </Text>
          <YStack
            bg={theme.card}
            style={{ borderRadius: 8 }}
            borderColor="rgba(212, 175, 55, 0.3)"
            borderWidth={1}
          >
            {mockStocks.map((stock, i) => (
              <XStack
                key={i}
                p="$2"
                items="center"
                justify="space-between"
                borderBottomWidth={i === mockStocks.length - 1 ? 0 : 1}
                borderColor="rgba(212, 175, 55, 0.1)"
              >
                <XStack gap="$2" items="center" flex={1}>
                  <Image
                    source={stock.logo}
                    width={24}
                    height={24}
                    style={{
                      borderRadius: 4,
                      maxWidth: 24,
                      maxHeight: 24,
                    }}
                  />

                  <Text fontWeight="700">{stock.name}</Text>
                </XStack>
                <Text fontWeight="700">₦{stock.price.toFixed(2)}</Text>
                <XStack gap="$1" items="center">
                  {stock.trend === "up" ? (
                    <ArrowUpRight size="$1" color="#00C076" />
                  ) : (
                    <ArrowDownRight size="$1" color="#FF6838" />
                  )}
                  <Text
                    fontSize={13}
                    fontWeight="600"
                    color={stock.trend === "up" ? "#00C076" : "#FF6838"}
                  >
                    {stock.change}
                  </Text>
                </XStack>

                <XStack gap="$1" ml={2} items="center">
                  <Text fontSize={12} color="#FFF">
                    {(i * 1.23).toFixed(2)}M
                  </Text>
                  <YStack
                    width={70}
                    height={4}
                    style={{ borderRadius: 2 }}
                    bg="#121212"
                  >
                    <YStack
                      width={`${(i + 1) * 15}%`}
                      height="100%"
                      bg="#D4AF37"
                      style={{ borderRadius: 2 }}
                    />
                  </YStack>
                </XStack>
              </XStack>
            ))}
          </YStack>
        </YStack>
        {/* Trending Investments */}
        <YStack px="$3" mt="$5" b={20} gap="$3">
          <Text fontSize={16} color="#D4AF37">
            🔥 Trending Investments
          </Text>
          <XStack gap="$3" style={{ overflowX: "auto" }}>
            {[
              {
                title: "Gold Staking",
                yield: "15.5%",
                icon: "💰",
                bg: "#2E2E2E",
              },
              {
                title: "Crypto Fund",
                yield: "22.1%",
                icon: "₿",
                bg: "#1C1C1C",
              },
              {
                title: "Real Estate",
                yield: "12.3%",
                icon: "🏠",
                bg: "#1A1A1A",
              },
            ].map((item, i) => (
              <YStack
                key={i}
                width={180}
                p="$3"
                style={{ borderRadius: 12 }}
                bg={item.bg as any}
                borderWidth={1}
                borderColor="rgba(212, 175, 55, 0.2)"
                gap="$2"
              >
                <XStack items="center" gap="$2">
                  <Text fontSize={20}>{item.icon}</Text>
                  <Text fontWeight="600" color="#FFF">
                    {item.title}
                  </Text>
                </XStack>
                <Text fontSize={14} color="#D4AF37" fontWeight="700">
                  {item.yield} APY
                </Text>
                <Button
                  bg="#D4AF37"
                  color="#000"
                  size="$2"
                  fontWeight="600"
                  pressStyle={{ bg: "#FFD700" }}
                >
                  Invest
                </Button>
              </YStack>
            ))}
          </XStack>
        </YStack>

        {/* Performance Snapshot */}
        <YStack px="$3" mt="$6" mb="$6">
          <Text fontSize={16} color="#D4AF37" mb="$3">
            📊 Portfolio Performance Snapshot
          </Text>
          <YStack
            bg="rgba(212, 175, 55, 0.08)"
            style={{ borderRadius: 12 }}
            p="$4"
            borderWidth={1}
            borderColor="rgba(212, 175, 55, 0.2)"
          >
            <Text fontSize={14} color="#FFF" mb="$2">
              This Week:
            </Text>
            <XStack justify="space-between" mb="$2">
              <Text fontWeight="600" color="#D4AF37">
                Total Return:
              </Text>
              <Text fontWeight="700" color="#00C076">
                +₦6,830.00
              </Text>
            </XStack>
            <XStack justify="space-between">
              <Text fontWeight="600" color="#D4AF37">
                Top Performer:
              </Text>
              <Text fontWeight="700" color="#D4AF37">
                DOTVEST (+8.7%)
              </Text>
            </XStack>
          </YStack>
        </YStack>
      </ScrollView>
    </YStack>
  );
}
