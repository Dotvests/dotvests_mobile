import {
  YStack,
  XStack,
  Text,
  Button,
  Image,
  ScrollView,
  Circle,
} from "tamagui";
import { useTheme } from "tamagui";
import {
  TrendingUp,
  TrendingDown,
  Eye,
  EyeOff,
  Plus,
  ArrowUpRight,
  ArrowDownLeft,
} from "@tamagui/lucide-icons";
import { useRouter } from "expo-router";
import { useState, useMemo } from "react";
import {
  mockPortfolio,
  mockStocks,
  getStockBySymbol,
  formatPrice,
  getChangeColor,
} from "commons/mockStocks";

export default function Assets() {
  console.log("🎯 [EARN] Screen mounted/rendered");
  const theme = useTheme();
  const router = useRouter();
  const [balanceVisible, setBalanceVisible] = useState(true);

  const formatCurrency = (amount) => {
    return balanceVisible ? amount : "****";
  };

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

    // Mock available cash
    const availableCash = 82450.25;
    const cashChange = 2300;
    const cashChangePercent = (cashChange / availableCash) * 100;

    return {
      totalPortfolio: totalCurrentValue + availableCash,
      totalCurrentValue,
      totalInvested,
      totalProfitLoss,
      totalProfitLossPercent,
      availableCash,
      cashChange,
      cashChangePercent,
    };
  }, [mockPortfolio]);

  const portfolioStats = [
    {
      title: "Total Portfolio",
      value: formatPrice(portfolioData.totalPortfolio),
      change: `${portfolioData.totalProfitLoss >= 0 ? "+" : ""}${formatPrice(
        portfolioData.totalProfitLoss
      )}`,
      changePercent: `${
        portfolioData.totalProfitLossPercent >= 0 ? "+" : ""
      }${portfolioData.totalProfitLossPercent.toFixed(2)}%`,
      isPositive: portfolioData.totalProfitLoss >= 0,
      subtitle: "All time",
    },
    {
      title: "Available Cash",
      value: formatPrice(portfolioData.availableCash),
      change: `+${formatPrice(portfolioData.cashChange)}`,
      changePercent: `+${portfolioData.cashChangePercent.toFixed(2)}%`,
      isPositive: true,
      subtitle: "Today",
    },
  ];

  // Transform portfolio holdings to match UI format
  const holdings = useMemo(() => {
    return mockPortfolio
      .map((portfolioItem) => {
        const stock = getStockBySymbol(portfolioItem.stockSymbol);
        if (!stock) return null;

        const allocation =
          (portfolioItem.currentValue / portfolioData.totalCurrentValue) * 100;

        // Define colors and icons for different sectors/stocks
        const getStockDisplay = (symbol: string) => {
          switch (symbol) {
            case "DTV":
              return {
                icon: "💎",
                color: "#00C076",
                bg: "rgba(0, 192, 118, 0.1)",
              };
            case "TEL":
              return {
                icon: "📡",
                color: "#3B82F6",
                bg: "rgba(59, 130, 246, 0.1)",
              };
            case "ORB":
              return {
                icon: "🏦",
                color: "#8B5CF6",
                bg: "rgba(139, 92, 246, 0.1)",
              };
            case "CEM":
              return {
                icon: "🏗️",
                color: "#F59E0B",
                bg: "rgba(245, 158, 11, 0.1)",
              };
            default:
              return {
                icon: "📈",
                color: "#00C076",
                bg: "rgba(0, 192, 118, 0.1)",
              };
          }
        };

        const display = getStockDisplay(stock.symbol);

        return {
          name: stock.name,
          symbol: stock.symbol,
          value: formatPrice(portfolioItem.currentValue),
          originalValue: formatPrice(portfolioItem.totalInvested),
          change: `${
            portfolioItem.profitLossPercent >= 0 ? "+" : ""
          }${portfolioItem.profitLossPercent.toFixed(2)}%`,
          changeAmount: `${
            portfolioItem.profitLoss >= 0 ? "+" : ""
          }${formatPrice(Math.abs(portfolioItem.profitLoss))}`,
          isPositive: portfolioItem.profitLoss >= 0,
          icon: display.icon,
          color: portfolioItem.profitLoss >= 0 ? display.color : "#FF6838",
          bg: display.bg,
          allocation: allocation,
          quantity: portfolioItem.quantity,
          averagePrice: formatPrice(portfolioItem.averagePrice),
          sector: stock.sector || "Investment",
        };
      })
      .filter(Boolean);
  }, [mockPortfolio, portfolioData.totalCurrentValue]);

  return (
    <YStack flex={1} bg={theme.background}>
      <ScrollView
        contentContainerStyle={{ pb: 20 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <YStack px="$4" pt="$6" pb="$4">
          <XStack
            justify="space-between"
            style={{ alignItems: "center" }}
            mb="$4"
          >
            <YStack>
              <Text
                fontSize={32}
                fontWeight="800"
                color="#D4AF37"
                letterSpacing={-0.5}
              >
                Portfolio
              </Text>
              <Text fontSize={16} opacity={0.7} mt="$1">
                Track your investments
              </Text>
            </YStack>
            <Button
              size="$3"
              circular
              bg="rgba(212, 175, 55, 0.1)"
              borderColor="rgba(212, 175, 55, 0.3)"
              borderWidth={1}
              pressStyle={{ bg: "rgba(212, 175, 55, 0.2)" }}
              onPress={() => setBalanceVisible(!balanceVisible)}
            >
              {balanceVisible ? (
                <Eye size="$1.5" color="#D4AF37" />
              ) : (
                <EyeOff size="$1.5" color="#D4AF37" />
              )}
            </Button>
          </XStack>
        </YStack>

        {/* Portfolio Summary Cards */}
        <ScrollView
          horizontal
          px="$4"
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ gap: 16 }}
        >
          {portfolioStats.map((stat, index) => (
            <YStack
              key={index}
              width={280}
              //@ts-ignore
              bg="linear-gradient(135deg, rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.4))"
              borderRadius={20}
              p="$5"
              borderWidth={1}
              borderColor="rgba(212, 175, 55, 0.2)"
              shadowColor="rgba(0, 0, 0, 0.3)"
              shadowOffset={{ width: 0, height: 8 }}
              shadowOpacity={0.3}
              shadowRadius={16}
              elevation={8}
            >
              <Text
                fontSize={14}
                opacity={0.8}
                mb="$2"
                textTransform="uppercase"
                letterSpacing={0.5}
              >
                {stat.title}
              </Text>
              <Text
                fontSize={28}
                fontWeight="800"
                color="#FFFFFF"
                mb="$3"
                letterSpacing={-0.5}
              >
                {formatCurrency(stat.value)}
              </Text>
              <XStack style={{ alignItems: "center" }} justify="space-between">
                <XStack style={{ alignItems: "center" }} gap="$2">
                  {stat.isPositive ? (
                    <TrendingUp size="$1.5" color="#00C076" />
                  ) : (
                    <TrendingDown size="$1.5" color="#FF4444" />
                  )}
                  <Text
                    fontSize={14}
                    color={stat.isPositive ? "#00C076" : "#FF4444"}
                    fontWeight="600"
                  >
                    {formatCurrency(stat.change)}
                  </Text>
                </XStack>
                <Text fontSize={12} opacity={0.6}>
                  {stat.subtitle}
                </Text>
              </XStack>
            </YStack>
          ))}
        </ScrollView>

        {/* Asset Allocation */}
        <YStack px="$4" mt="$6">
          <YStack
            bg="rgba(212, 175, 55, 0.05)"
            //@ts-ignore
            borderRadius={20}
            p="$5"
            borderWidth={1}
            borderColor="rgba(212, 175, 55, 0.2)"
          >
            <XStack
              justify="space-between"
              style={{ alignItems: "center" }}
              mb="$4"
            >
              <Text fontSize={22} fontWeight="700" color="#D4AF37">
                Asset Allocation
              </Text>
              <Text fontSize={14} opacity={0.6}>
                3 Assets
              </Text>
            </XStack>

            {/* Simple allocation bars */}
            <YStack gap="$3">
              {holdings.map((holding, index) => (
                <XStack key={index} style={{ alignItems: "center" }} gap="$3">
                  <YStack
                    width={32}
                    height={32}
                    borderRadius={8}
                    //@ts-ignore
                    bg={holding?.bg}
                    justify="center"
                    style={{ alignItems: "center" }}
                  >
                    <Text fontSize={14}>{holding?.icon}</Text>
                  </YStack>
                  <YStack flex={1}>
                    <XStack justify="space-between" mb="$1">
                      <Text fontWeight="600" fontSize={14}>
                        {holding?.symbol}
                      </Text>
                      <Text fontSize={14} fontWeight="600">
                        {holding?.allocation}%
                      </Text>
                    </XStack>
                    <YStack
                      height={6}
                      bg="rgba(255, 255, 255, 0.1)"
                      //@ts-ignore
                      borderRadius={3}
                      overflow="hidden"
                    >
                      <YStack
                        width={`${holding?.allocation}%`}
                        height="100%"
                        //@ts-ignore
                        bg={holding?.color}
                        borderRadius={3}
                      />
                    </YStack>
                  </YStack>
                </XStack>
              ))}
            </YStack>
          </YStack>
        </YStack>

        {/* Holdings */}
        <YStack px="$4" mt="$6">
          <XStack
            justify="space-between"
            style={{ alignItems: "center" }}
            mb="$4"
          >
            <Text fontSize={22} fontWeight="700" color="#D4AF37">
              Your Holdings
            </Text>
            <Button
              size="$3"
              circular
              bg="#D4AF37"
              pressStyle={{ bg: "#FFD700" }}
              // onPress={() => router.push("/browse-assets")}
            >
              <Plus size="$1.5" color="#000" />
            </Button>
          </XStack>

          <YStack gap="$3">
            {holdings.map((holding, index) => (
              <YStack
                key={index}
                bg="rgba(0, 0, 0, 0.4)"
                //@ts-ignore
                borderRadius={16}
                p="$4"
                borderWidth={1}
                borderColor="rgba(212, 175, 55, 0.2)"
                pressStyle={{ bg: "rgba(0, 0, 0, 0.5)" }}
                cursor="pointer"
              >
                <XStack
                  style={{ alignItems: "center" }}
                  justify="space-between"
                  mb="$3"
                >
                  <XStack style={{ alignItems: "center" }} gap="$3" flex={1}>
                    <YStack
                      width={48}
                      height={48}
                      borderRadius={12}
                      //@ts-ignore
                      bg={holding?.bg}
                      justify="center"
                      alignItems="center"
                    >
                      <Text fontSize={20}>{holding?.icon}</Text>
                    </YStack>
                    <YStack flex={1}>
                      <Text fontWeight="700" fontSize={16} mb="$1">
                        {holding?.name}
                      </Text>
                      <Text fontSize={13} opacity={0.6}>
                        {holding?.quantity} shares • {holding?.sector}
                      </Text>
                      <Text fontSize={12} opacity={0.5} mt="$0.5">
                        Avg: {formatCurrency(holding?.averagePrice)}
                      </Text>
                    </YStack>
                  </XStack>
                  <YStack style={{ alignItems: "flex-end" }}>
                    <Text
                      fontWeight="700"
                      fontSize={18}
                      color="#FFFFFF"
                      mb="$1"
                    >
                      {formatCurrency(holding?.value)}
                    </Text>
                    <XStack style={{ alignItems: "center" }} gap="$1">
                      {holding?.isPositive ? (
                        <ArrowUpRight size="$1" color="#00C076" />
                      ) : (
                        <ArrowDownLeft size="$1" color="#FF4444" />
                      )}
                      <Text
                        fontSize={13}
                        color={holding?.isPositive ? "#00C076" : "#FF4444"}
                        fontWeight="600"
                      >
                        {holding?.change}
                      </Text>
                    </XStack>
                  </YStack>
                </XStack>

                {/* Progress bar for performance */}
                <YStack>
                  <XStack justify="space-between" mb="$2">
                    <Text fontSize={12} opacity={0.6}>
                      Performance vs Investment
                    </Text>
                    <Text
                      fontSize={12}
                      color={holding?.isPositive ? "#00C076" : "#FF4444"}
                    >
                      {formatCurrency(holding?.changeAmount)} •{" "}
                      {holding?.allocation.toFixed(1)}%
                    </Text>
                  </XStack>
                  <YStack
                    height={4}
                    bg="rgba(255, 255, 255, 0.1)"
                    //@ts-ignore
                    borderRadius={2}
                    overflow="hidden"
                  >
                    <YStack
                      width={`${Math.min(
                        //@ts-ignore
                        Math.abs(parseFloat(holding?.change)) * 5,
                        100
                      )}%`}
                      height="100%"
                      bg={holding?.isPositive ? "#00C076" : "#FF4444"}
                      //@ts-ignore
                      borderRadius={2}
                    />
                  </YStack>
                </YStack>
              </YStack>
            ))}
          </YStack>
        </YStack>

        {/* Action Buttons */}
        <YStack px="$4" mt="$6">
          <Text fontSize={18} fontWeight="600" color="#D4AF37" mb="$4">
            Quick Actions
          </Text>
          <XStack gap="$3">
            <Button
              flex={1}
              bg="#D4AF37"
              color="#000"
              fontWeight="700"
              fontSize={16}
              height={56}
              //@ts-ignore
              borderRadius={16}
              pressStyle={{ bg: "#FFD700" }}
              shadowColor="rgba(212, 175, 55, 0.4)"
              shadowOffset={{ width: 0, height: 4 }}
              shadowOpacity={0.3}
              shadowRadius={8}
              elevation={4}
              // onPress={() => router.push("/deposit")}
            >
              <ArrowDownLeft size="$1.5" />
              Deposit
            </Button>
            <Button
              flex={1}
              bg="rgba(212, 175, 55, 0.1)"
              borderColor="rgba(212, 175, 55, 0.3)"
              borderWidth={2}
              color="#D4AF37"
              fontWeight="700"
              fontSize={16}
              height={56}
              //@ts-ignore
              borderRadius={16}
              pressStyle={{ bg: "rgba(212, 175, 55, 0.2)" }}
              // onPress={() => router.push("/withdraw")}
            >
              <ArrowUpRight size="$1.5" />
              Withdraw
            </Button>
          </XStack>
          <Button
            bg="rgba(0, 192, 118, 0.1)"
            borderColor="rgba(0, 192, 118, 0.3)"
            borderWidth={2}
            color="#00C076"
            fontWeight="700"
            fontSize={16}
            height={56}
            //@ts-ignore
            borderRadius={16}
            mt="$3"
            pressStyle={{ bg: "rgba(0, 192, 118, 0.2)" }}
            // onPress={() => router.push("/browse-assets")}
          >
            <Plus size="$1.5" />
            Explore New Assets
          </Button>
        </YStack>
      </ScrollView>
    </YStack>
  );
}
