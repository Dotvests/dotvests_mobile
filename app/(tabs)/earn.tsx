import {
  YStack,
  XStack,
  Text,
  Button,
  Image,
  ScrollView,
  Circle,
  Card,
  Spinner,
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
  Zap,
} from "@tamagui/lucide-icons";
import { useRouter } from "expo-router";
import { useState, useMemo } from "react";
import {
  formatPrice,
} from "commons/mockStocks";
import { useTrendingStocks } from "../hooks/useStocks";
import { usePortfolioPerformance, usePortfolio } from "../hooks/usePortfolio";
import { useWallet } from "../hooks/useWallet";

export default function Assets() {
  console.log("🎯 [EARN] Screen mounted/rendered");
  const theme = useTheme();
  const router = useRouter();
  const [balanceVisible, setBalanceVisible] = useState(true);

  // Fetch real data from API
  const { data: trendingData, isLoading: trendingLoading } = useTrendingStocks();
  const { data: portfolioData, isLoading: portfolioLoading } = usePortfolio();
  const { data: performanceData, isLoading: performanceLoading } = usePortfolioPerformance();
  const { data: walletData } = useWallet();

  const formatCurrency = (amount) => {
    return balanceVisible ? amount : "****";
  };

  // Get portfolio data from API
  const portfolio = useMemo(() => {
    const perf = performanceData?.performance || {
      wallet_balance: 0,
      portfolio_value: 0,
      total_assets: 0,
      total_trades: 0,
      total_invested: 0,
      total_from_sales: 0,
    };

    const totalProfitLoss = perf.total_invested > 0
      ? perf.portfolio_value - perf.total_invested
      : 0;
    const totalProfitLossPercent = perf.total_invested > 0
      ? (totalProfitLoss / perf.total_invested) * 100
      : 0;

    return {
      totalPortfolio: perf.total_assets,
      totalCurrentValue: perf.portfolio_value,
      totalInvested: perf.total_invested,
      totalProfitLoss,
      totalProfitLossPercent,
      availableCash: perf.wallet_balance,
      cashChange: 0,
      cashChangePercent: 0,
    };
  }, [performanceData]);

  const portfolioStats = [
    {
      title: "Total Portfolio",
      value: formatPrice(portfolio.totalPortfolio),
      change: `${portfolio.totalProfitLoss >= 0 ? "+" : ""}${formatPrice(
        portfolio.totalProfitLoss
      )}`,
      changePercent: `${
        portfolio.totalProfitLossPercent >= 0 ? "+" : ""
      }${portfolio.totalProfitLossPercent.toFixed(2)}%`,
      isPositive: portfolio.totalProfitLoss >= 0,
      subtitle: "All time",
    },
    {
      title: "Available Cash",
      value: formatPrice(portfolio.availableCash),
      change: `${portfolio.cashChange >= 0 ? "+" : ""}${formatPrice(portfolio.cashChange)}`,
      changePercent: `${portfolio.cashChangePercent >= 0 ? "+" : ""}${portfolio.cashChangePercent.toFixed(2)}%`,
      isPositive: portfolio.cashChange >= 0,
      subtitle: "Today",
    },
  ];

  // Transform portfolio holdings from API
  const holdings = useMemo(() => {
    const apiHoldings = portfolioData?.holdings || [];
    const totalValue = portfolio.totalCurrentValue || 1;

    return apiHoldings.map((holding) => {
      const allocation = totalValue > 0
        ? (holding.current_value / totalValue) * 100
        : 0;

      // Assign icon based on ticker
      const getIcon = (ticker: string) => {
        const icons: { [key: string]: string } = {
          DTV: "💎", TEL: "📡", ORB: "🏦", CEM: "🏗️",
        };
        return icons[ticker] || "📈";
      };

      return {
        name: holding.stock_name,
        symbol: holding.ticker,
        value: formatPrice(holding.current_value),
        originalValue: formatPrice(holding.total_invested),
        change: `${holding.profit_loss_percent >= 0 ? "+" : ""}${holding.profit_loss_percent.toFixed(2)}%`,
        changeAmount: `${holding.profit_loss >= 0 ? "+" : ""}${formatPrice(Math.abs(holding.profit_loss))}`,
        isPositive: holding.profit_loss >= 0,
        icon: getIcon(holding.ticker),
        color: holding.profit_loss >= 0 ? "#00C076" : "#FF6838",
        bg: "rgba(0, 192, 118, 0.1)",
        allocation: allocation,
        quantity: holding.quantity,
        averagePrice: formatPrice(holding.average_cost),
        sector: "Investment",
      };
    });
  }, [portfolioData, portfolio.totalCurrentValue]);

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

        {/* Trending Investments */}
        <YStack px="$4" mt="$6" mb="$6">
          <XStack
            justify="space-between"
            style={{ alignItems: "center" }}
            mb="$4"
          >
            <XStack items="center" gap="$2">
              <Text fontSize={22} fontWeight="700" color="#D4AF37">
                Trending Investments
              </Text>
              <Zap size="$1" color="#D4AF37" />
            </XStack>
          </XStack>

          {trendingLoading ? (
            <YStack p="$4" justify="center" items="center" minHeight={200}>
              <Spinner color="#D4AF37" />
              <Text color="#D4AF37" mt="$2" fontSize={12}>
                Loading opportunities...
              </Text>
            </YStack>
          ) : trendingData?.trending && trendingData.trending.length > 0 ? (
            <YStack gap="$3">
              {trendingData.trending.map((investment, index) => {
                const getRiskColor = (risk: string) => {
                  switch (risk?.toLowerCase()) {
                    case "low":
                      return "#00C076";
                    case "medium":
                      return "#F59E0B";
                    case "high":
                      return "#FF6838";
                    default:
                      return "#D4AF37";
                  }
                };

                const riskColor = getRiskColor(investment.risk_level);

                return (
                  <Card
                    key={investment.id}
                    bg="linear-gradient(135deg, rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.2))"
                    borderColor="rgba(212, 175, 55, 0.2)"
                    borderWidth={1}
                    p="$4"
                    style={{ borderRadius: 16 }}
                  >
                    <YStack gap="$3">
                      <XStack justify="space-between" items="flex-start">
                        <YStack flex={1}>
                          <Text fontSize={16} fontWeight="700" color="#FFF" mb="$1">
                            {investment.name}
                          </Text>
                          <Text fontSize={13} color="#FFF" opacity={0.7}>
                            {investment.description}
                          </Text>
                        </YStack>
                        <YStack
                          width={48}
                          height={48}
                          justify="center"
                          items="center"
                          bg="rgba(212, 175, 55, 0.1)"
                          style={{ borderRadius: 12 }}
                        >
                          <Text fontSize={20}>{investment.icon}</Text>
                        </YStack>
                      </XStack>

                      <XStack gap="$4" items="center">
                        <YStack gap="$1" flex={1}>
                          <Text fontSize={12} color="#FFF" opacity={0.6}>
                            Expected APY
                          </Text>
                          <XStack items="center" gap="$1">
                            <TrendingUp size="$0.75" color="#00C076" />
                            <Text fontSize={16} fontWeight="700" color="#00C076">
                              {investment.expected_apy.toFixed(1)}%
                            </Text>
                          </XStack>
                        </YStack>

                        <YStack gap="$1" flex={1}>
                          <Text fontSize={12} color="#FFF" opacity={0.6}>
                            Risk Level
                          </Text>
                          <YStack
                            px="$2"
                            py="$1"
                            bg={`${riskColor}20`}
                            style={{ borderRadius: 6, alignSelf: "flex-start" }}
                            borderWidth={1}
                            borderColor={`${riskColor}40`}
                          >
                            <Text
                              fontSize={12}
                              fontWeight="600"
                              color={riskColor}
                              textTransform="capitalize"
                            >
                              {investment.risk_level}
                            </Text>
                          </YStack>
                        </YStack>

                        <YStack gap="$1" flex={1}>
                          <Text fontSize={12} color="#FFF" opacity={0.6}>
                            Current Price
                          </Text>
                          <Text fontSize={14} fontWeight="700" color="#FFF">
                            ₦{investment.current_price.toFixed(2)}
                          </Text>
                        </YStack>
                      </XStack>

                      <YStack
                        p="$2"
                        bg="rgba(212, 175, 55, 0.05)"
                        style={{ borderRadius: 8 }}
                        borderWidth={1}
                        borderColor="rgba(212, 175, 55, 0.1)"
                      >
                        <XStack justify="space-between" items="center">
                          <Text fontSize={12} color="#FFF" opacity={0.7}>
                            Min. Investment
                          </Text>
                          <Text fontSize={13} fontWeight="600" color="#D4AF37">
                            ₦{investment.min_investment.toLocaleString()}
                          </Text>
                        </XStack>
                      </YStack>

                      <Button
                        bg="#D4AF37"
                        color="#000"
                        fontWeight="700"
                        height="$4"
                        pressStyle={{ bg: "#FFD700" }}
                        style={{ borderRadius: 12 }}
                        onPress={() => router.push("/(tabs)/trade")}
                      >
                        <Zap size="$1" />
                        Invest Now
                      </Button>
                    </YStack>
                  </Card>
                );
              })}
            </YStack>
          ) : (
            <Card
              bg="rgba(212, 175, 55, 0.05)"
              borderColor="rgba(212, 175, 55, 0.2)"
              borderWidth={1}
              p="$4"
              style={{ borderRadius: 16 }}
            >
              <YStack items="center" justify="center" gap="$2" py="$4">
                <Text fontSize={16} color="#D4AF37" fontWeight="600">
                  No trending investments available
                </Text>
                <Text fontSize={12} color="#FFF" opacity={0.6}>
                  Check back later for new opportunities
                </Text>
              </YStack>
            </Card>
          )}
        </YStack>

        {/* Action Buttons */}
        <YStack px="$4" mt="$6" mb="$6">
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
              onPress={() => router.push("/(tabs)/assets")}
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
              onPress={() => router.push("/(tabs)/assets")}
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
            onPress={() => router.push("/(tabs)/markets")}
          >
            <Plus size="$1.5" />
            Explore Markets
          </Button>
        </YStack>
      </ScrollView>
    </YStack>
  );
}
