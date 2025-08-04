import {
  YStack,
  Text,
  Stack,
  Image,
  XStack,
  Button,
  ScrollView,
  Card,
} from "tamagui";
import { useRouter } from "expo-router";
import { useState, useEffect } from "react";
import { useTheme } from "tamagui";
import { useBalance } from "../context/balance-context"; // ✅ import the balance context
import {
  ArrowUpRight,
  ArrowDownRight,
  TrendingUp,
  Eye,
  EyeOff,
} from "@tamagui/lucide-icons";
import { mockStocks } from "commons/mockStocks";

export default function Home() {
  const router = useRouter();
  const theme = useTheme();
  const { balance, setBalance } = useBalance(); // ✅ use the global balance
  const [currency, setCurrency] = useState<"NGN" | "USD">("NGN");
  const [balanceVisible, setBalanceVisible] = useState(true);



  const trendingInvestments = [
    {
      title: "Bitcoin Fund",
      subtitle: "Diversified crypto portfolio",
      yield: "15.5%",
      icon: "₿",
      bg: "linear-gradient(135deg, #F7931A 0%, #FF8C00 100%)",
      risk: "High",
      minInvestment: "₦50,000",
    },
    {
      title: "Gold Staking",
      subtitle: "Stable precious metals",
      yield: "8.3%",
      icon: "🥇",
      bg: "linear-gradient(135deg, #FFD700 0%, #FFA500 100%)",
      risk: "Low",
      minInvestment: "₦25,000",
    },
    {
      title: "Real Estate REIT",
      subtitle: "Premium property fund",
      yield: "12.7%",
      icon: "🏢",
      bg: "linear-gradient(135deg, #4A90E2 0%, #357ABD 100%)",
      risk: "Medium",
      minInvestment: "₦100,000",
    },
    {
      title: "Tech Stocks",
      subtitle: "Growth technology portfolio",
      yield: "18.9%",
      icon: "📱",
      bg: "linear-gradient(135deg, #8B5CF6 0%, #7C3AED 100%)",
      risk: "High",
      minInvestment: "₦75,000",
    },
  ];

  const currentVal = balance; // ✅ already a number
  const formattedBalance = balanceVisible
    ? currency === "NGN"
      ? `₦${balance.toLocaleString(undefined, { minimumFractionDigits: 2 })}`
      : `$${(balance / 500).toLocaleString(undefined, { minimumFractionDigits: 2 })}`
    : currency === "NGN"
    ? "••••••"
    : "$•••••••"; // ✅ use a placeholder for hidden balance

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
        {/* Header Banner */}
        <YStack
          m="$3"
          p="$4"
          background="linear-gradient(135deg, rgba(212, 175, 55, 0.2) 0%, rgba(212, 175, 55, 0.1) 100%)"
          style={{ borderRadius: 16 }}
          borderColor="rgba(212, 175, 55, 0.3)"
          borderWidth={1}
        >
          <XStack items="center" justify="space-between" mb="$2">
            <XStack items="center" gap="$2">
              <TrendingUp size="$1.5" color="#D4AF37" />
              <Text fontSize={18} color="#D4AF37" fontWeight="700">
                Welcome to DotVests Pro
              </Text>
            </XStack>
            <Text fontSize={12} color="#D4AF37" opacity={0.8}>
              LIVE
            </Text>
          </XStack>
          <Text fontSize={14} color="#FFF" opacity={0.9} lineHeight={20}>
            Trade Nigerian stocks with zero fees for 30 days. Real-time market
            data and professional tools.
          </Text>
        </YStack>

        {/* Enhanced Account Balance Card */}
        <Card
          elevate
          m="$3"
          p="$4"
          background="linear-gradient(135deg, #1A1A1A 0%, #2D2D2D 100%)"
          style={{ borderRadius: 20 }}
          borderColor="rgba(212, 175, 55, 0.3)"
          borderWidth={1}
          shadowColor="rgba(212, 175, 55, 0.1)"
          shadowRadius={10}
          shadowOffset={{ width: 0, height: 4 }}
        >
          <XStack justify="space-between" items="center" mb="$3">
            <Text fontSize={16} color="#D4AF37" fontWeight="600">
              Portfolio Balance
            </Text>
            <XStack items="center" gap="$2">
              <Button
                size="$2"
                chromeless
                onPress={() => setBalanceVisible(!balanceVisible)}
                p="$1"
              >
                {balanceVisible ? (
                  <Eye size="$1" color="#D4AF37" />
                ) : (
                  <EyeOff size="$1" color="#D4AF37" />
                )}
              </Button>
            </XStack>
          </XStack>

          <XStack justify="center" gap="$3" mb="$3">
            {["NGN", "USD"].map((cur) => (
              <Button
                key={cur}
                size="$2"
                px="$3"
                bg={currency === cur ? "#D4AF37" : "transparent"}
                color={currency === cur ? "#000" : "#D4AF37"}
                borderColor={
                  currency === cur ? "#D4AF37" : "rgba(212, 175, 55, 0.3)"
                }
                borderWidth={1}
                onPress={() => setCurrency(cur as "NGN" | "USD")}
                pressStyle={{
                  bg: currency === cur ? "#FFD700" : "rgba(212, 175, 55, 0.1)",
                }}
                fontWeight="600"
              >
                {cur}
              </Button>
            ))}
          </XStack>

          <YStack items="center" mb="$4">
            <Text
              fontSize={36}
              fontWeight="800"
              color="#FFF"
              mb="$1"
              letterSpacing={-1}
            >
              {formattedBalance}
            </Text>
            <XStack items="center" gap="$1">
              <ArrowUpRight size="$1" color="#00C076" />
              <Text fontSize={14} color="#00C076" fontWeight="600">
                +2.34% (+₦12,450.00) today
              </Text>
            </XStack>
          </YStack>

          {/* Enhanced Actions */}
          <XStack justify="space-around" gap="$2">
            {[
              { label: "Deposit", icon: "⬇", color: "#00C076" },
              { label: "Withdraw", icon: "⬆", color: "#FF6838" },
              { label: "Transfer", icon: "↔", color: "#D4AF37" },
              { label: "Trade", icon: "⚡", color: "#8B5CF6" },
            ].map(({ label, icon, color }) => (
              <YStack
                key={label}
                items="center"
                gap="$2"
                flex={1}
                onPress={() => {
                  if (label === "Deposit") router.push("/assets");
                  else if (label === "Withdraw") router.push("/assets");
                  else if (label === "Transfer") router.push("/assets");
                  else if (label === "Trade") router.push("/trade");
                }}
                pressStyle={{ opacity: 0.8 }}
              >
                <YStack
                  width={48}
                  height={48}
                  background={`${color}20`}
                  //@ts-ignore
                  borderColor={`${color}40`}
                  borderWidth={1}
                  justify="center"
                  items="center"
                  style={{ borderRadius: 12 }}
                >
                  <Text fontSize={20}
                    //@ts-ignore
                    color={color}>
                    {icon}
                  </Text>
                </YStack>
                <Text fontSize={12} color="#FFF" fontWeight="500">
                  {label}
                </Text>
              </YStack>
            ))}
          </XStack>
        </Card>

        {/* Enhanced Market Section */}
        <YStack px="$3" mt="$2">
          <XStack justify="space-between" items="center" mb="$3">
            <Text fontSize={18} color="#D4AF37" fontWeight="700">
              📈 Market Movers
            </Text>
            <Button
              size="$2"
              chromeless
              color="#D4AF37"
              fontWeight="600"
              onPress={() => router.push("/markets")}
            >
              View All →
            </Button>
          </XStack>

          <Card
            background="linear-gradient(135deg, #1A1A1A 0%, #2A2A2A 100%)"
            style={{ borderRadius: 16 }}
            borderColor="rgba(212, 175, 55, 0.2)"
            borderWidth={1}
            p="$2"
          >
            {mockStocks.map((stock, i) => (
              <XStack
                key={i}
                p="$3"
                items="center"
                justify="space-between"
                borderBottomWidth={i === mockStocks.length - 1 ? 0 : 1}
                borderColor="rgba(255, 255, 255, 0.05)"
                pressStyle={{ bg: "rgba(212, 175, 55, 0.05)" }}
                // onPress={() => router.push(`/stock/${stock.name}`)}
              >
                <XStack gap="$3" items="center" flex={1}>
                  <Image
                    source={stock.logo}
                    width={32}
                    height={32}
                    style={{
                      borderRadius: 8,
                      maxWidth: 32,
                      maxHeight: 32,
                    }}
                  />
                  <YStack gap="$1">
                    <Text fontWeight="700" color="#FFF" fontSize={14}>
                      {stock.name}
                    </Text>
                   
                  </YStack>
                </XStack>

                <YStack items="flex-end" gap="$1">
                  <Text fontWeight="700" color="#FFF" fontSize={16}>
                    ₦{stock.price.toFixed(2)}
                  </Text>
                  <XStack gap="$1" items="center">
                    {stock.trend === "up" ? (
                      <ArrowUpRight size="$0.75" color="#00C076" />
                    ) : (
                      <ArrowDownRight size="$0.75" color="#FF6838" />
                    )}
                    <Text
                      fontSize={12}
                      fontWeight="600"
                      color={stock.trend === "up" ? "#00C076" : "#FF6838"}
                    >
                      {stock.change}
                    </Text>
                  </XStack>
                </YStack>

                <YStack items="flex-end" gap="$1" ml="$3">
                  <Text fontSize={12} color="#FFF" opacity={0.7}>
                    Vol: {stock.volume}
                  </Text>
                  <YStack
                    width={60}
                    height={3}
                    style={{ borderRadius: 2 }}
                    bg="rgba(255, 255, 255, 0.1)"
                  >
                    <YStack
                      width={`${Math.min(100, (i + 1) * 20)}%`}
                      height="100%"
                      bg={stock.trend === "up" ? "#00C076" : "#FF6838"}
                      style={{ borderRadius: 2 }}
                    />
                  </YStack>
                </YStack>
              </XStack>
            ))}
          </Card>
        </YStack>

        {/* Fixed Trending Investments with Proper Horizontal Scroll */}
        <YStack px="$3" mt="$5">
          <XStack justify="space-between" items="center" mb="$3">
            <Text fontSize={18} color="#D4AF37" fontWeight="700">
              🔥 Trending Investments
            </Text>
            <Text fontSize={12} color="#FFF" opacity={0.7}>
              Swipe to explore →
            </Text>
          </XStack>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{
              pr: 16,
              gap: 16,
            }}
          >
            {trendingInvestments.map((item, i) => (
              <Card
                key={i}
                width={220}
                p="$4"
                style={{ borderRadius: 16 }}
                background="linear-gradient(135deg, #1A1A1A 0%, #2D2D2D 100%)"
                borderWidth={1}
                borderColor="rgba(212, 175, 55, 0.2)"
                shadowColor="rgba(0, 0, 0, 0.3)"
                shadowRadius={8}
                shadowOffset={{ width: 0, height: 4 }}
                pressStyle={{
                  scale: 0.98,
                  shadowRadius: 12,
                }}
                // onPress={() => router.push(`/invest/${item.title}`)}
              >
                <XStack items="center" justify="space-between" mb="$3">
                  <XStack items="center" gap="$2">
                    <Text fontSize={24}>{item.icon}</Text>
                    <YStack>
                      <Text fontWeight="700" color="#FFF" fontSize={14}>
                        {item.title}
                      </Text>
                      <Text fontSize={11} color="#FFF" opacity={0.7}>
                        {item.subtitle}
                      </Text>
                    </YStack>
                  </XStack>
                  <YStack
                    px="$2"
                    py="$1"
                    bg={
                      item.risk === "High"
                        ? "rgba(255, 104, 56, 0.2)"
                        : item.risk === "Medium"
                        ? "rgba(255, 193, 7, 0.2)"
                        : "rgba(0, 192, 118, 0.2)"
                    }
                    style={{ borderRadius: 8 }}
                  >
                    <Text
                      fontSize={10}
                      fontWeight="600"
                      color={
                        item.risk === "High"
                          ? "#FF6838"
                          : item.risk === "Medium"
                          ? "#FFC107"
                          : "#00C076"
                      }
                    >
                      {item.risk}
                    </Text>
                  </YStack>
                </XStack>

                <YStack gap="$2" mb="$3">
                  <XStack justify="space-between" items="center">
                    <Text fontSize={12} color="#D4AF37" fontWeight="600">
                      Expected APY
                    </Text>
                    <Text fontSize={18} color="#D4AF37" fontWeight="800">
                      {item.yield}
                    </Text>
                  </XStack>
                  <XStack justify="space-between" items="center">
                    <Text fontSize={12} color="#FFF" opacity={0.7}>
                      Min. Investment
                    </Text>
                    <Text fontSize={12} color="#FFF" fontWeight="600">
                      {item.minInvestment}
                    </Text>
                  </XStack>
                </YStack>

                <Button
                  bg="#D4AF37"
                  color="#000"
                  size="$3"
                  fontWeight="700"
                  style={{ borderRadius: 12 }}
                  pressStyle={{ bg: "#FFD700", scale: 0.98 }}
                  shadowColor="rgba(212, 175, 55, 0.3)"
                  shadowRadius={4}
                  shadowOffset={{ width: 0, height: 2 }}
                >
                  Invest Now
                </Button>
              </Card>
            ))}
          </ScrollView>
        </YStack>

        {/* Enhanced Performance Snapshot */}
        <YStack px="$3" mt="$6" mb="$6">
          <Text fontSize={18} color="#D4AF37" mb="$3" fontWeight="700">
            📊 Portfolio Performance
          </Text>
          <Card
            background="linear-gradient(135deg, rgba(212, 175, 55, 0.1) 0%, rgba(212, 175, 55, 0.05) 100%)"
            style={{ borderRadius: 16 }}
            p="$4"
            borderWidth={1}
            borderColor="rgba(212, 175, 55, 0.2)"
          >
            <XStack justify="space-between" mb="$3">
              <YStack gap="$1">
                <Text fontSize={12} color="#FFF" opacity={0.8}>
                  This Week
                </Text>
                <Text fontSize={20} fontWeight="800" color="#00C076">
                  +₦6,830.00
                </Text>
                <Text fontSize={12} color="#00C076" fontWeight="600">
                  +2.84%
                </Text>
              </YStack>
              <YStack gap="$1" items="flex-end">
                <Text fontSize={12} color="#FFF" opacity={0.8}>
                  Best Performer
                </Text>
                <Text fontSize={16} fontWeight="700" color="#D4AF37">
                  DOTVEST
                </Text>
                <Text fontSize={12} color="#00C076" fontWeight="600">
                  +8.70%
                </Text>
              </YStack>
            </XStack>

            <YStack gap="$2">
              <XStack justify="space-between">
                <Text fontSize={12} color="#FFF" opacity={0.8}>
                  Total Trades This Month
                </Text>
                <Text fontSize={12} color="#FFF" fontWeight="600">
                  47
                </Text>
              </XStack>
              <XStack justify="space-between">
                <Text fontSize={12} color="#FFF" opacity={0.8}>
                  Success Rate
                </Text>
                <Text fontSize={12} color="#00C076" fontWeight="600">
                  78.3%
                </Text>
              </XStack>
            </YStack>
          </Card>
        </YStack>
      </ScrollView>
    </YStack>
  );
}
