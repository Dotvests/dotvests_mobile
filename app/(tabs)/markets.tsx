import {
  YStack,
  Text,
  Input,
  XStack,
  Button,
  Image,
  ScrollView,
  Card,
} from "tamagui";
import { useRouter } from "expo-router";
import { useState } from "react";
import { useTheme } from "tamagui";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import {
  ArrowUpRight,
  ArrowDownRight,
  Search,
  Star,
  Bell,
  TrendingUp,
  TrendingDown,
  Activity,
  Filter,
} from "@tamagui/lucide-icons";
import { mockStocks } from "commons/mockStocks";

export default function Markets() {
  const router = useRouter();
  const theme = useTheme();
  const insets = useSafeAreaInsets();

  console.log("📊 [MARKETS] Screen mounted/rendered");

  const [activeTab, setActiveTab] = useState("Stocks");
  const [activeFilter, setActiveFilter] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [watchlist, setWatchlist] = useState(new Set([0, 2, 4])); // Mock watchlist


  const marketStats = [
    { label: "NGX ASI", value: "104,562.30", change: "+1.23%", trend: "up" },
    { label: "Market Cap", value: "₦56.8T", change: "+0.89%", trend: "up" },
    { label: "Volume", value: "2.4B", change: "-2.45%", trend: "down" },
    { label: "Deals", value: "8,347", change: "+5.67%", trend: "up" },
  ];

  const getFilteredStocks = () => {
    let result = mockStocks.filter(
      (stock) =>
        stock.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        stock.symbol.toLowerCase().includes(searchQuery.toLowerCase())
    );

    if (activeFilter === "Top Gainers") {
      result = result.filter((stock) => stock.trend === "up");
    } else if (activeFilter === "Top Losers") {
      result = result.filter((stock) => stock.trend === "down");
    } else if (activeFilter === "Watchlist") {
      result = result.filter((_, i) => watchlist.has(i));
    }

    return result;
  };

  const filteredStocks = getFilteredStocks();


  const toggleWatchlist = (index: number) => {
    const newWatchlist = new Set(watchlist);
    if (newWatchlist.has(index)) {
      newWatchlist.delete(index);
    } else {
      newWatchlist.add(index);
    }
    setWatchlist(newWatchlist);
  };

  return (
    <YStack flex={1} bg={theme.background}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Enhanced Header */}
        <YStack p="$4" gap="$4">
          <XStack justify="space-between" items="center">
            <YStack gap="$1">
              <Text fontSize={24} fontWeight="800" color="#D4AF37">
                Markets
              </Text>
              <Text fontSize={14} color="#FFF" opacity={0.7}>
                Nigerian Stock Exchange
              </Text>
            </YStack>
            <XStack gap="$3" items="center">
              <Button
                size="$3"
                circular
                bg="rgba(212, 175, 55, 0.1)"
                borderColor="rgba(212, 175, 55, 0.3)"
                borderWidth={1}
                pressStyle={{ bg: "rgba(212, 175, 55, 0.2)" }}
              >
                <Filter size="$1" color="#D4AF37" />
              </Button>
              <Button
                size="$3"
                circular
                bg="rgba(212, 175, 55, 0.1)"
                borderColor="rgba(212, 175, 55, 0.3)"
                borderWidth={1}
                pressStyle={{ bg: "rgba(212, 175, 55, 0.2)" }}
              >
                <Bell size="$1" color="#D4AF37" />
              </Button>
            </XStack>
          </XStack>

          {/* Market Overview Cards */}
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{
              gap: 12,
              pr: 16,
            }}
          >
            {marketStats.map((stat, i) => (
              <Card
                key={i}
                width={140}
                p="$3"
                background="linear-gradient(135deg, #1A1A1A 0%, #2D2D2D 100%)"
                borderColor="rgba(212, 175, 55, 0.2)"
                borderWidth={1}
                style={{ borderRadius: 12 }}
              >
                <Text fontSize={12} color="#FFF" opacity={0.7} mb="$1">
                  {stat.label}
                </Text>
                <Text fontSize={16} fontWeight="700" color="#FFF" mb="$1">
                  {stat.value}
                </Text>
                <XStack items="center" gap="$1">
                  {stat.trend === "up" ? (
                    <ArrowUpRight size="$0.75" color="#00C076" />
                  ) : (
                    <ArrowDownRight size="$0.75" color="#FF6838" />
                  )}
                  <Text
                    fontSize={12}
                    fontWeight="600"
                    color={stat.trend === "up" ? "#00C076" : "#FF6838"}
                  >
                    {stat.change}
                  </Text>
                </XStack>
              </Card>
            ))}
          </ScrollView>

          {/* Enhanced Search */}
          <XStack position="relative">
            <Input
              placeholder="Search stocks, ETFs, bonds..."
              background="linear-gradient(135deg, #1A1A1A 0%, #2D2D2D 100%)"
              borderWidth={1}
              borderColor="rgba(212, 175, 55, 0.3)"
              style={{ borderRadius: 12 }}
              pl="$10"
              pr="$4"
              color="#FFF"
              fontSize={14}
              fontWeight="500"
              value={searchQuery}
              onChangeText={setSearchQuery}
              focusStyle={{
                borderColor: "#D4AF37",
                shadowColor: "rgba(212, 175, 55, 0.3)",
                shadowRadius: 8,
                shadowOffset: { width: 0, height: 4 },
              }}
            />
            <XStack
              position="absolute"
              l="$3"
              t="50%"
              style={{ transform: [{ translateY: -10 }] }}
              items="center"
            >
              <Search size="$1" color="#D4AF37" />
            </XStack>
          </XStack>

          {/* Enhanced Tabs */}
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{
              gap: 8,
              pr: 16,
            }}
          >
            {[
              { name: "Stocks", icon: "📈" },
              { name: "Crypto", icon: "₿" },
              { name: "Forex", icon: "💱" },
              { name: "Commodities", icon: "🥇" },
              { name: "Indices", icon: "📊" },
              { name: "Bonds", icon: "🏛️" },
            ].map((tab) => (
              <Button
                key={tab.name}
                size="$3"
                px="$4"
                bg={
                  activeTab === tab.name ? "#D4AF37" : "rgba(212, 175, 55, 0.1)"
                }
                color={activeTab === tab.name ? "#000" : "#D4AF37"}
                borderColor={
                  activeTab === tab.name ? "#D4AF37" : "rgba(212, 175, 55, 0.3)"
                }
                borderWidth={1}
                style={{ borderRadius: 20 }}
                fontWeight="600"
                pressStyle={{
                  bg:
                    activeTab === tab.name
                      ? "#FFD700"
                      : "rgba(212, 175, 55, 0.2)",
                  scale: 0.98,
                }}
                onPress={() => setActiveTab(tab.name)}
              >
                {tab.icon} {tab.name}
              </Button>
            ))}
          </ScrollView>

          {/* Enhanced Filters */}
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{
              gap: 8,
              pr: 16,
            }}
          >
            {[
              { name: "All", icon: "📋" },
              { name: "Top Gainers", icon: "🚀" },
              { name: "Top Losers", icon: "📉" },
              { name: "Most Active", icon: "🔥" },
              { name: "Watchlist", icon: "⭐" },
              { name: "Banking", icon: "🏦" },
              { name: "Oil & Gas", icon: "⛽" },
            ].map((filter) => (
              <Button
                key={filter.name}
                size="$2"
                px="$3"
                bg={
                  activeFilter === filter.name
                    ? "rgba(212, 175, 55, 0.2)"
                    : "transparent"
                }
                color={activeFilter === filter.name ? "#D4AF37" : "#FFF"}
                borderColor="rgba(212, 175, 55, 0.3)"
                borderWidth={1}
                style={{ borderRadius: 16 }}
                fontWeight={activeFilter === filter.name ? "600" : "400"}
                pressStyle={{
                  bg: "rgba(212, 175, 55, 0.3)",
                  scale: 0.98,
                }}
                onPress={() => setActiveFilter(filter.name)}
              >
                {filter.icon} {filter.name}
              </Button>
            ))}
          </ScrollView>
        </YStack>

        {/* Enhanced Market Table */}
        <YStack mx="$4" mb="$4">
          <Card
            background="linear-gradient(135deg, #1A1A1A 0%, #2A2A2A 100%)"
            style={{ borderRadius: 16 }}
            borderWidth={1}
            borderColor="rgba(212, 175, 55, 0.2)"
            overflow="hidden"
          >
            {/* Table Header */}
            <XStack
              p="$4"
              bg="rgba(212, 175, 55, 0.1)"
              borderBottomWidth={1}
              borderColor="rgba(212, 175, 55, 0.2)"
            >
              <Text
                flex={1}
                fontSize={12}
                color="#D4AF37"
                fontWeight="700"
                textTransform="uppercase"
              >
                Stock
              </Text>
              <Text
                flex={1}
                fontSize={12}
                color="#D4AF37"
                fontWeight="700"
                textTransform="uppercase"
                style={{ textAlign: "center" }}
              >
                Price
              </Text>
              <Text
                flex={1}
                fontSize={12}
                color="#D4AF37"
                fontWeight="700"
                textTransform="uppercase"
                style={{ textAlign: "center" }}
              >
                Change
              </Text>
              <Text
                flex={0.5}
                fontSize={12}
                color="#D4AF37"
                fontWeight="700"
                textTransform="uppercase"
                style={{ textAlign: "right" }}
              >
                Watch
              </Text>
            </XStack>

            {/* Table Rows */}
            {filteredStocks.map((stock, i) => (
              <XStack
                key={stock.symbol}
                p="$4"
                borderBottomWidth={i === filteredStocks.length - 1 ? 0 : 1}
                borderColor="rgba(255, 255, 255, 0.05)"
                pressStyle={{
                  bg: "rgba(212, 175, 55, 0.05)",
                  scale: 0.995,
                }}
                // onPress={() => router.push(`/stock/${stock.symbol}`)}
              >
                {/* Stock Info */}
                <XStack flex={1} gap="$3" items="center">
                  <Image
                    source={stock.logo}
                    width={36}
                    height={36}
                    style={{
                      borderRadius: 8,
                      maxWidth: 36,
                      maxHeight: 36,
                    }}
                  />
                  <YStack gap="$1">
                    <Text fontWeight="700" color="#FFF" fontSize={14}>
                      {stock.symbol}
                    </Text>
                    <Text fontSize={12} color="#FFF" opacity={0.7}>
                      {stock.name}
                    </Text>
                  </YStack>
                </XStack>

                {/* Price */}
                <YStack flex={1} items="flex-end" gap="$1">
                  <Text fontWeight="700" color="#FFF" fontSize={16}>
                    ₦
                    {stock.price.toLocaleString(undefined, {
                      minimumFractionDigits: 2,
                    })}
                  </Text>
                  <Text fontSize={11} color="#FFF" opacity={0.6}>
                    {stock.marketCap}
                  </Text>
                </YStack>

                {/* Change */}
                <YStack flex={1} items="flex-end" gap="$1">
                  <XStack gap="$1" items="center">
                    {stock.trend === "up" ? (
                      <TrendingUp size="$0.75" color="#00C076" />
                    ) : (
                      <TrendingDown size="$0.75" color="#FF6838" />
                    )}
                    <Text
                      fontSize={14}
                      fontWeight="700"
                      color={stock.trend === "up" ? "#00C076" : "#FF6838"}
                    >
                      {stock.change}
                    </Text>
                  </XStack>
                  <Text
                    fontSize={11}
                    fontWeight="600"
                    color={stock.trend === "up" ? "#00C076" : "#FF6838"}
                  >
                    {stock.changeValue}
                  </Text>
                </YStack>

                {/* Watchlist Button */}
                <YStack flex={0.5} items="center">
                  <Button
                    size="$2"
                    circular
                    bg="transparent"
                    borderWidth={0}
                    pressStyle={{
                      bg: "rgba(212, 175, 55, 0.1)",
                      scale: 1.1,
                    }}
                    onPress={() => toggleWatchlist(i)}
                  >
                    <Star
                      size="$1"
                      color={watchlist.has(i) ? "#D4AF37" : "#666"}
                      fill={watchlist.has(i) ? "#D4AF37" : "transparent"}
                    />
                  </Button>
                </YStack>
              </XStack>
            ))}
          </Card>

          {/* Quick Actions */}
          <XStack gap="$3" mt="$4" justify="space-around">
            <Button
              flex={1}
              bg="rgba(0, 192, 118, 0.1)"
              borderColor="rgba(0, 192, 118, 0.3)"
              borderWidth={1}
              color="#00C076"
              fontWeight="600"
              style={{ borderRadius: 12 }}
              pressStyle={{ bg: "rgba(0, 192, 118, 0.2)" }}
              onPress={() => setActiveFilter("Top Gainers")}
            >
              📈 View Gainers
            </Button>
            <Button
              flex={1}
              bg="rgba(255, 104, 56, 0.1)"
              borderColor="rgba(255, 104, 56, 0.3)"
              borderWidth={1}
              color="#FF6838"
              fontWeight="600"
              style={{ borderRadius: 12 }}
              pressStyle={{ bg: "rgba(255, 104, 56, 0.2)" }}
              onPress={() => setActiveFilter("Top Losers")}
            >
              📉 View Losers
            </Button>
          </XStack>

          {/* Market News Section */}
          <YStack mt="$5" gap="$3">
            <Text fontSize={18} color="#D4AF37" fontWeight="700">
              📰 Market News
            </Text>
            <Card
              p="$4"
              background="linear-gradient(135deg, #1A1A1A 0%, #2D2D2D 100%)"
              borderColor="rgba(212, 175, 55, 0.2)"
              borderWidth={1}
              style={{ borderRadius: 12 }}
            >
              <YStack gap="$3">
                <XStack justify="space-between" items="center">
                  <Text fontSize={14} fontWeight="600" color="#FFF">
                    NGX All-Share Index Gains 1.23%
                  </Text>
                  <Text fontSize={12} color="#FFF" opacity={0.6}>
                    2h ago
                  </Text>
                </XStack>
                <Text fontSize={12} color="#FFF" opacity={0.8} lineHeight={18}>
                  The Nigerian Exchange All-Share Index closed higher today,
                  driven by gains in banking and consumer goods stocks...
                </Text>
                <Button
                  size="$2"
                  chromeless
                  color="#D4AF37"
                  fontWeight="600"
                  style={{ alignSelf: "flex-start" }}
                >
                  Read More →
                </Button>
              </YStack>
            </Card>
          </YStack>
        </YStack>
      </ScrollView>
    </YStack>
  );
}
