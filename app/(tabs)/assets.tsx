import { YStack, Text, ScrollView, XStack, Button } from "tamagui";
import { useTheme } from "tamagui";
import { useRouter } from "expo-router";
import { useBalance } from "app/context/balance-context";
import { useMemo } from "react";
import {
  mockPortfolio,
  mockStocks,
  getStockBySymbol,
  formatPrice,
} from "commons/mockStocks";
import {
  TrendingUp,
  TrendingDown,
  Eye,
  Plus,
  ArrowUpRight,
} from "@tamagui/lucide-icons";

export default function Overview() {
  console.log("💳 [ASSETS] Screen mounted/rendered");
  const theme = useTheme();
  const router = useRouter();
  const { balance } = useBalance();

  // Calculate portfolio data from mock data
  const portfolioData = useMemo(() => {
    const totalInvested = mockPortfolio.reduce(
      (sum, holding) => sum + holding.totalInvested,
      0
    );
    const totalCurrentValue = mockPortfolio.reduce(
      (sum, holding) => sum + holding.currentValue,
      0
    );
    const totalProfitLoss = mockPortfolio.reduce(
      (sum, holding) => sum + holding.profitLoss,
      0
    );
    const totalProfitLossPercent = (totalProfitLoss / totalInvested) * 100;

    // Available cash
    const availableCash = balance;
    const totalPortfolioValue = totalCurrentValue + availableCash;

    return {
      totalPortfolioValue,
      totalCurrentValue,
      totalInvested,
      totalProfitLoss,
      totalProfitLossPercent,
      availableCash,
      stocksAllocation: (totalCurrentValue / totalPortfolioValue) * 100,
      cashAllocation: (availableCash / totalPortfolioValue) * 100,
    };
  }, [mockPortfolio, balance]);

  // Asset categories with real data
  const assetCategories = [
    {
      icon: "📈",
      name: "Active Stocks",
      amount: portfolioData.totalCurrentValue,
      color: "#00C076",
      allocation: portfolioData.stocksAllocation,
      count: mockPortfolio.length,
      change: portfolioData.totalProfitLoss,
      changePercent: portfolioData.totalProfitLossPercent,
      // onPress: () => router.push("/portfolio-details"),
    },
    {
      icon: "💰",
      name: "Available Cash",
      amount: portfolioData.availableCash,
      color: "#D4AF37",
      allocation: portfolioData.cashAllocation,
      count: 1,
      change: 2300, // Mock daily change
      changePercent: 2.87,
      // onPress: () => router.push("/wallet"),
    },
    {
      icon: "📊",
      name: "Watchlist",
      amount: 0,
      color: "#8B5CF6",
      allocation: 0,
      count: mockStocks.length - mockPortfolio.length,
      change: 0,
      changePercent: 0,
      // onPress: () => router.push("/watchlist"),
    },
    {
      icon: "🎯",
      name: "Savings Goals",
      amount: 150000,
      color: "#3B82F6",
      allocation: (150000 / (portfolioData.totalPortfolioValue + 150000)) * 100,
      count: 2,
      change: 5000,
      changePercent: 3.45,
      // onPress: () => router.push("/savings"),
    },
  ];

  const quickActions = [
    {
      title: "Buy Stocks",
      icon: "🛒",
      color: "#00C076",
      onPress: () => router.push("/trade"),
    },
    {
      title: "Sell Holdings",
      icon: "💸",
      color: "#FF6838",
      onPress: () => router.push("/trade"),
    },
    {
      title: "Add Funds",
      icon: "💳",
      color: "#D4AF37",
      // onPress: () => router.push("/"),
    },
    {
      title: "Analytics",
      icon: "📊",
      color: "#8B5CF6",
      // onPress: () => router.push("/analytics"),
    },
  ];

  return (
    <YStack flex={1} bg={theme.background}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <YStack p="$4">
          {/* Header */}
          <XStack
            justify="space-between"
            style={{ alignItems: "center" }}
            mb="$6"
          >
            <YStack>
              <Text
                fontSize={28}
                fontWeight="800"
                color="#D4AF37"
                letterSpacing={-0.5}
              >
                Overview
              </Text>
              <Text fontSize={16} opacity={0.7} mt="$1">
                Your investment summary
              </Text>
            </YStack>
            <Button
              size="$3"
              circular
              bg="rgba(212, 175, 55, 0.1)"
              borderColor="rgba(212, 175, 55, 0.3)"
              borderWidth={1}
              pressStyle={{ bg: "rgba(212, 175, 55, 0.2)" }}
              // onPress={() => router.push("/notifications")}
            >
              <Text fontSize={18}>🔔</Text>
            </Button>
          </XStack>

          {/* Total Portfolio Value */}
          <YStack
            //@ts-ignore
            bg="linear-gradient(135deg, rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.4))"
            borderRadius={20}
            p="$5"
            borderWidth={1}
            borderColor="rgba(212, 175, 55, 0.3)"
            shadowColor="rgba(0, 0, 0, 0.3)"
            shadowOffset={{ width: 0, height: 8 }}
            shadowOpacity={0.3}
            shadowRadius={16}
            elevation={8}
            mb="$6"
          >
            <Text
              fontSize={16}
              opacity={0.8}
              mb="$2"
              textTransform="uppercase"
              letterSpacing={0.5}
            >
              Total Portfolio Value
            </Text>
            <Text
              fontSize={36}
              fontWeight="800"
              color="#FFFFFF"
              mb="$3"
              letterSpacing={-1}
            >
              {formatPrice(portfolioData.totalPortfolioValue)}
            </Text>
            <XStack style={{ alignItems: "center" }} justify="space-between">
              <XStack style={{ alignItems: "center" }} gap="$2">
                {portfolioData.totalProfitLoss >= 0 ? (
                  <TrendingUp size="$1.5" color="#00C076" />
                ) : (
                  <TrendingDown size="$1.5" color="#FF4444" />
                )}
                <Text
                  fontSize={16}
                  color={
                    portfolioData.totalProfitLoss >= 0 ? "#00C076" : "#FF4444"
                  }
                  fontWeight="600"
                >
                  {portfolioData.totalProfitLoss >= 0 ? "+" : ""}
                  {formatPrice(portfolioData.totalProfitLoss)}
                </Text>
                <Text
                  fontSize={14}
                  color={
                    portfolioData.totalProfitLoss >= 0 ? "#00C076" : "#FF4444"
                  }
                  opacity={0.8}
                >
                  ({portfolioData.totalProfitLossPercent >= 0 ? "+" : ""}
                  {portfolioData.totalProfitLossPercent.toFixed(2)}%)
                </Text>
              </XStack>
              <Text fontSize={12} opacity={0.6}>
                All time
              </Text>
            </XStack>
          </YStack>

          {/* Quick Actions */}
          <YStack mb="$6">
            <Text fontSize={20} fontWeight="700" color="#D4AF37" mb="$4">
              Quick Actions
            </Text>
            <XStack gap="$3" flexWrap="wrap">
              {quickActions.map((action, index) => (
                <Button
                  key={index}
                  flex={1}
                  //@ts-ignore
                  minWidth="45%"
                  bg="rgba(0, 0, 0, 0.4)"
                  borderColor="rgba(212, 175, 55, 0.2)"
                  borderWidth={1}
                  borderRadius={16}
                  p="$4"
                  height={80}
                  pressStyle={{ bg: "rgba(0, 0, 0, 0.5)" }}
                  onPress={action.onPress}
                >
                  <YStack style={{ alignItems: "center" }} gap="$2">
                    <Text fontSize={24}>{action.icon}</Text>
                    <Text
                      fontSize={13}
                      fontWeight="600"
                      color="#FFFFFF"
                      style={{ textAlign: "center" }}
                    >
                      {action.title}
                    </Text>
                  </YStack>
                </Button>
              ))}
            </XStack>
          </YStack>

          {/* Asset Breakdown */}
          <YStack mb="$6">
            <Text fontSize={20} fontWeight="700" color="#D4AF37" mb="$4">
              Asset Breakdown
            </Text>

            <YStack gap="$3">
              {assetCategories.map((asset, index) => (
                <XStack
                  key={index}
                  bg="rgba(0, 0, 0, 0.4)"
                  //@ts-ignore
                  borderRadius={16}
                  borderWidth={1}
                  borderColor="rgba(212, 175, 55, 0.2)"
                  p="$4"
                  alignItems="center"
                  justify="space-between"
                  pressStyle={{ bg: "rgba(0, 0, 0, 0.5)" }}
                  cursor="pointer"
                  // onPress={asset.onPress}
                >
                  <XStack style={{ alignItems: "center" }} gap="$3" flex={1}>
                    <YStack
                      width={48}
                      height={48}
                      borderRadius={12}
                      //@ts-ignore
                      bg={`${asset.color}20`}
                      justify="center"
                      alignItems="center"
                    >
                      <Text fontSize={20}>{asset.icon}</Text>
                    </YStack>
                    <YStack flex={1}>
                      <XStack
                        style={{ alignItems: "center" }}
                        justify="space-between"
                        mb="$1"
                      >
                        <Text fontWeight="700" fontSize={16} color="#FFFFFF">
                          {asset.name}
                        </Text>
                        <ArrowUpRight size="$1" opacity={0.5} />
                      </XStack>
                      <XStack style={{ alignItems: "center" }} gap="$2">
                        <Text fontSize={13} opacity={0.6}>
                          {asset.count} {asset.count === 1 ? "item" : "items"}
                        </Text>
                        {asset.allocation > 0 && (
                          <>
                            <Text fontSize={13} opacity={0.4}>
                              •
                            </Text>
                            <Text fontSize={13} opacity={0.6}>
                              {asset.allocation.toFixed(1)}% allocation
                            </Text>
                          </>
                        )}
                      </XStack>
                    </YStack>
                  </XStack>

                  <YStack style={{ alignItems: "flex-end" }}>
                    <Text
                      fontWeight="700"
                      fontSize={18}
                      color="#FFFFFF"
                      mb="$1"
                    >
                      {formatPrice(asset.amount)}
                    </Text>
                    {asset.change !== 0 && (
                      <XStack style={{ alignItems: "center" }} gap="$1">
                        {asset.change >= 0 ? (
                          <TrendingUp size="$0.75" color="#00C076" />
                        ) : (
                          <TrendingDown size="$0.75" color="#FF4444" />
                        )}
                        <Text
                          fontSize={12}
                          color={asset.change >= 0 ? "#00C076" : "#FF4444"}
                          fontWeight="600"
                        >
                          {asset.changePercent >= 0 ? "+" : ""}
                          {asset.changePercent.toFixed(2)}%
                        </Text>
                      </XStack>
                    )}
                  </YStack>
                </XStack>
              ))}
            </YStack>
          </YStack>

          {/* Market Summary */}
          <YStack
            bg="rgba(212, 175, 55, 0.05)"
            //@ts-ignore
            borderRadius={16}
            p="$4"
            borderWidth={1}
            borderColor="rgba(212, 175, 55, 0.2)"
            mb="$4"
          >
            <XStack
              justify="space-between"
              style={{ alignItems: "center" }}
              mb="$3"
            >
              <Text fontSize={18} fontWeight="700" color="#D4AF37">
                Market Summary
              </Text>
              <Button
                size="$2"
                bg="transparent"
                color="#D4AF37"
                pressStyle={{ bg: "rgba(212, 175, 55, 0.1)" }}
                onPress={() => router.push("/markets")}
              >
                View All
              </Button>
            </XStack>

            <YStack gap="$2">
              {mockStocks.slice(0, 3).map((stock, index) => (
                <XStack
                  key={index}
                  justify="space-between"
                  style={{ alignItems: "center" }}
                >
                  <XStack style={{ alignItems: "center" }} gap="$2">
                    <Text fontSize={14} fontWeight="600">
                      {stock.symbol}
                    </Text>
                    <Text fontSize={12} opacity={0.6}>
                      {stock.name}
                    </Text>
                  </XStack>
                  <XStack style={{ alignItems: "center" }} gap="$2">
                    <Text fontSize={14} fontWeight="600">
                      {formatPrice(stock.price)}
                    </Text>
                    <Text
                      fontSize={12}
                      color={stock.trend === "up" ? "#00C076" : "#FF4444"}
                    >
                      {stock.change}
                    </Text>
                  </XStack>
                </XStack>
              ))}
            </YStack>
          </YStack>
        </YStack>
      </ScrollView>
    </YStack>
  );
}
