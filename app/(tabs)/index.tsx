import {
  YStack,
  Text,
  Stack,
  Image,
  XStack,
  Button,
  ScrollView,
  Card,
  Spinner,
} from "tamagui";
import { useRouter } from "expo-router";
import { useState, useEffect } from "react";
import { useTheme } from "tamagui";
import { useBalance } from "../context/balance-context";
import {
  ArrowUpRight,
  ArrowDownRight,
  TrendingUp,
  Eye,
  EyeOff,
} from "@tamagui/lucide-icons";
import { useQuery } from "@tanstack/react-query";
import apiClient from "../api/client";

interface Stock {
  id: number;
  name: string;
  ticker: string;
  price: number;
  previous_price: number;
  sector?: string;
  logo?: any;
}

interface Wallet {
  id: number;
  user_id: number;
  balance: number;
  currency: string;
}

interface PortfolioPerformance {
  wallet_balance: number;
  portfolio_value: number;
  total_assets: number;
  total_trades: number;
  total_invested: number;
}

export default function Home() {
  console.log("🏠 [HOME] Screen mounted/rendered");
  const router = useRouter();
  const theme = useTheme();
  const { balance, setBalance } = useBalance();
  const [currency, setCurrency] = useState<"NGN" | "USD">("NGN");
  const [balanceVisible, setBalanceVisible] = useState(true);

  // Fetch wallet balance
  const { data: walletData, isLoading: walletLoading } = useQuery({
    queryKey: ["wallet"],
    queryFn: async () => {
      console.log("📡 [HOME] Fetching wallet...");
      const response = await apiClient.get<{ success: boolean; wallet: Wallet }>(
        "/api/wallet"
      );
      console.log("✅ [HOME] Wallet loaded:", response.data.wallet);
      return response.data.wallet;
    },
    
    onError: (error: any) => {
      console.error("❌ [HOME] Wallet fetch failed:", error.message);
    },
  });

  // Fetch stocks for market movers
  const { data: stocksData, isLoading: stocksLoading } = useQuery({
    queryKey: ["stocks"],
    queryFn: async () => {
      console.log("📡 [HOME] Fetching stocks...");
      const response = await apiClient.get<{ success: boolean; count: number; stocks: Stock[] }>(
        "/api/stocks"
      );
      console.log("✅ [HOME] Stocks loaded:", response.data.count, "stocks");
      return response.data.stocks || [];
    },
    onError: (error: any) => {
      console.error("❌ [HOME] Stocks fetch failed:", error.message);
    },
  });

  // Fetch portfolio performance
  const { data: portfolioData, isLoading: portfolioLoading, error: portfolioError } = useQuery({
    queryKey: ["portfolio-performance"],
    queryFn: async () => {
      console.log("📡 [HOME] Fetching portfolio performance...");
      const response = await apiClient.get<{
        success: boolean;
        performance: PortfolioPerformance;
      }>("/api/portfolio/summary/performance");
      console.log("✅ [HOME] Portfolio performance loaded:", response.data.performance);
      return response.data.performance;
    },
    onError: (error: any) => {
      console.error("❌ [HOME] Portfolio performance fetch failed:", error.message);
    },
  });

  // Update balance from wallet data
  useEffect(() => {
    if (walletData?.balance) {
      console.log("💰 [HOME] Updating balance context:", walletData.balance);
      setBalance(walletData.balance);
    }
  }, [walletData, setBalance]);

  // Log component mount
  useEffect(() => {
    console.log("🏠 [HOME] Component mounted, starting data fetch...");
    console.log("📊 [HOME] Loading states - wallet:", walletLoading, "stocks:", stocksLoading, "portfolio:", portfolioLoading);
  }, [walletLoading, stocksLoading, portfolioLoading]);



  // TODO: Wire up to /api/investments/trending endpoint once backend is ready
  // const trendingInvestments = [
  //   {
  //     title: "Bitcoin Fund",
  //     subtitle: "Diversified crypto portfolio",
  //     yield: "15.5%",
  //     icon: "₿",
  //     bg: "linear-gradient(135deg, #F7931A 0%, #FF8C00 100%)",
  //     risk: "High",
  //     minInvestment: "₦50,000",
  //   },
  //   {
  //     title: "Gold Staking",
  //     subtitle: "Stable precious metals",
  //     yield: "8.3%",
  //     icon: "🥇",
  //     bg: "linear-gradient(135deg, #FFD700 0%, #FFA500 100%)",
  //     risk: "Low",
  //     minInvestment: "₦25,000",
  //   },
  //   {
  //     title: "Real Estate REIT",
  //     subtitle: "Premium property fund",
  //     yield: "12.7%",
  //     icon: "🏢",
  //     bg: "linear-gradient(135deg, #4A90E2 0%, #357ABD 100%)",
  //     risk: "Medium",
  //     minInvestment: "₦100,000",
  //   },
  //   {
  //     title: "Tech Stocks",
  //     subtitle: "Growth technology portfolio",
  //     yield: "18.9%",
  //     icon: "📱",
  //     bg: "linear-gradient(135deg, #8B5CF6 0%, #7C3AED 100%)",
  //     risk: "High",
  //     minInvestment: "₦75,000",
  //   },
  // ];

  const currentVal = balance; // ✅ already a number
  const formattedBalance = balanceVisible
    ? currency === "NGN"
      ? `₦${balance.toLocaleString(undefined, { minimumFractionDigits: 2 })}`
      : `$${(balance / 500).toLocaleString(undefined, { minimumFractionDigits: 2 })}`
    : currency === "NGN"
    ? "••••••"
    : "$•••••••"; // ✅ use a placeholder for hidden balance


  return (
    <YStack flex={1} bg={theme.background}>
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
                  if (label === "Deposit" || label === "Withdraw" || label === "Transfer") {
                    router.navigate("assets" as any);
                  }
                  else if (label === "Trade") {
                    router.navigate("trade" as any);
                  }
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
              onPress={() => router.navigate("markets" as any)}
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
            {stocksLoading ? (
              <YStack p="$4" justify="center" items="center">
                <Spinner color="#D4AF37" />
                <Text color="#D4AF37" mt="$2" fontSize={12}>Loading stocks...</Text>
              </YStack>
            ) : stocksData && stocksData.length > 0 ? (
              <>
                {console.log("📈 [HOME] Rendering", stocksData.length, "stocks")}
                {stocksData.map((stock, i) => {
                const priceChange = stock.price - stock.previous_price;
                const percentChange = (
                  (priceChange / stock.previous_price) *
                  100
                ).toFixed(2);
                const isUp = priceChange >= 0;

                return (
                  <XStack
                    key={stock.id}
                    p="$3"
                    items="center"
                    justify="space-between"
                    borderBottomWidth={
                      i === (stocksData?.length || 0) - 1 ? 0 : 1
                    }
                    borderColor="rgba(255, 255, 255, 0.05)"
                    pressStyle={{ bg: "rgba(212, 175, 55, 0.05)" }}
                  >
                    <XStack gap="$3" items="center" flex={1}>
                      <YStack
                        width={32}
                        height={32}
                        justify="center"
                        items="center"
                        style={{
                          borderRadius: 8,
                          backgroundColor: "rgba(212, 175, 55, 0.2)",
                        }}
                      >
                        <Text fontSize={16}>{stock.ticker.charAt(0)}</Text>
                      </YStack>
                      <YStack gap="$1">
                        <Text fontWeight="700" color="#FFF" fontSize={14}>
                          {stock.name}
                        </Text>
                        <Text fontSize={11} color="#FFF" opacity={0.6}>
                          {stock.ticker}
                        </Text>
                      </YStack>
                    </XStack>

                    <YStack items="flex-end" gap="$1">
                      <Text fontWeight="700" color="#FFF" fontSize={16}>
                        ₦{stock.price.toFixed(2)}
                      </Text>
                      <XStack gap="$1" items="center">
                        {isUp ? (
                          <ArrowUpRight size="$0.75" color="#00C076" />
                        ) : (
                          <ArrowDownRight size="$0.75" color="#FF6838" />
                        )}
                        <Text
                          fontSize={12}
                          fontWeight="600"
                          color={isUp ? "#00C076" : "#FF6838"}
                        >
                          {isUp ? "+" : ""}
                          {percentChange}%
                        </Text>
                      </XStack>
                    </YStack>
                  </XStack>
                );
              })}
              </>
            ) : (
              <YStack p="$4" justify="center" items="center">
                <Text color="rgba(255, 255, 255, 0.5)">
                  No stocks available
                </Text>
              </YStack>
            )}
          </Card>
        </YStack>

        {/* Trending Investments - Coming Soon */}
        <YStack px="$3" mt="$5" mb="$6">
          <XStack justify="space-between" items="center" mb="$3">
            <Text fontSize={18} color="#D4AF37" fontWeight="700">
              🔥 Trending Investments
            </Text>
          </XStack>

          <Card
            background="linear-gradient(135deg, rgba(212, 175, 55, 0.05) 0%, rgba(212, 175, 55, 0.02) 100%)"
            style={{ borderRadius: 16 }}
            p="$6"
            borderWidth={1}
            borderColor="rgba(212, 175, 55, 0.2)"
            borderStyle="dashed"
          >
            <YStack items="center" justify="center" gap="$3">
              <Text fontSize={32}>🚀</Text>
              <YStack items="center" gap="$1">
                <Text fontSize={16} fontWeight="700" color="#D4AF37">
                  Coming Soon
                </Text>
                <Text
                  fontSize={13}
                  color="rgba(255, 255, 255, 0.6)"
                  textAlign="center"
                  lineHeight={18}
                >
                  Curated investment opportunities will be available soon. Check back soon!
                </Text>
              </YStack>
            </YStack>
          </Card>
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
            {portfolioLoading ? (
              <YStack justify="center" items="center" py="$4">
                <Spinner color="#D4AF37" />
                <Text color="#D4AF37" mt="$2" fontSize={12}>Loading portfolio...</Text>
              </YStack>
            ) : portfolioData ? (
              <>
                {console.log("📊 [HOME] Rendering portfolio performance", portfolioData)}
                <XStack justify="space-between" mb="$3">
                  <YStack gap="$1">
                    <Text fontSize={12} color="#FFF" opacity={0.8}>
                      Total Assets
                    </Text>
                    <Text fontSize={20} fontWeight="800" color="#D4AF37">
                      ₦{portfolioData.total_assets.toLocaleString()}
                    </Text>
                    <Text fontSize={12} color="#FFF" opacity={0.6}>
                      Wallet + Portfolio
                    </Text>
                  </YStack>
                  <YStack gap="$1" items="flex-end">
                    <Text fontSize={12} color="#FFF" opacity={0.8}>
                      Portfolio Value
                    </Text>
                    <Text fontSize={16} fontWeight="700" color="#00C076">
                      ₦{portfolioData.portfolio_value.toLocaleString()}
                    </Text>
                    <Text fontSize={12} color="#FFF" opacity={0.6}>
                      Stocks & Holdings
                    </Text>
                  </YStack>
                </XStack>

                <YStack gap="$2">
                  <XStack justify="space-between">
                    <Text fontSize={12} color="#FFF" opacity={0.8}>
                      Total Trades
                    </Text>
                    <Text fontSize={12} color="#FFF" fontWeight="600">
                      {portfolioData.total_trades}
                    </Text>
                  </XStack>
                  <XStack justify="space-between">
                    <Text fontSize={12} color="#FFF" opacity={0.8}>
                      Total Invested
                    </Text>
                    <Text fontSize={12} color="#D4AF37" fontWeight="600">
                      ₦{portfolioData.total_invested.toLocaleString()}
                    </Text>
                  </XStack>
                  <XStack justify="space-between">
                    <Text fontSize={12} color="#FFF" opacity={0.8}>
                      Wallet Balance
                    </Text>
                    <Text fontSize={12} color="#00C076" fontWeight="600">
                      ₦{portfolioData.wallet_balance.toLocaleString()}
                    </Text>
                  </XStack>
                </YStack>
              </>
            ) : portfolioError ? (
              <YStack justify="center" items="center" py="$4" gap="$2">
                <Text color="rgba(255, 107, 56, 0.8)" fontSize={12}>
                  ⚠️ Error loading portfolio
                </Text>
                <Text color="rgba(255, 255, 255, 0.4)" fontSize={11}>
                  {portfolioError?.message}
                </Text>
              </YStack>
            ) : (
              <YStack justify="center" items="center" py="$4">
                <Text color="rgba(255, 255, 255, 0.5)">
                  Unable to load performance data
                </Text>
              </YStack>
            )}
          </Card>
        </YStack>
      </ScrollView>
    </YStack>
  );
}
