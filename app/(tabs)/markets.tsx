import {
  YStack,
  Text,
  Input,
  XStack,
  Button,
  Image,
  ScrollView,
} from "tamagui";
import { useRouter } from "expo-router";
import { useState } from "react";
import { useTheme } from "tamagui";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { ArrowUpRight, ArrowDownRight } from "@tamagui/lucide-icons";

export default function Markets() {
  const router = useRouter();
  const theme = useTheme();
  const insets = useSafeAreaInsets();

  const [activeTab, setActiveTab] = useState("Stocks");
  const [activeFilter, setActiveFilter] = useState("All");

  const mockStocks = [
    {
      name: "Airtel Africa",
      symbol: "AIRTELAFRI",
      price: 1869.5,
      change: "+6.38%",
      trend: "up",
    },
    {
      name: "MTN Nigeria",
      symbol: "MTNN",
      price: 315.2,
      change: "+3.59%",
      trend: "up",
    },
    {
      name: "Dangote Cement",
      symbol: "DANGCEM",
      price: 614.28,
      change: "-1.24%",
      trend: "down",
    },
    {
      name: "Zenith Bank",
      symbol: "ZENITHBANK",
      price: 45.8,
      change: "+2.15%",
      trend: "up",
    },
    {
      name: "GTCO Holdings",
      symbol: "GTCO",
      price: 32.15,
      change: "-0.87%",
      trend: "down",
    },
    {
      name: "BUA Cement",
      symbol: "BUACEMENT",
      price: 98.75,
      change: "+4.32%",
      trend: "up",
    },
    {
      name: "Seplat Energy",
      symbol: "SEPLAT",
      price: 2450.0,
      change: "-2.10%",
      trend: "down",
    },
  ];

  return (
    <YStack flex={1} bg={theme.background} pb={100}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Title & Search */}
        <YStack p="$3" gap="$3">
          <XStack justify="space-between" items="center">
            <Text fontSize={20} fontWeight="700" color="#D4AF37">
              Markets
            </Text>
            <Text fontSize={20}>🔔</Text>
          </XStack>

          <XStack position="relative">
            <Input
              placeholder="Search stocks, bonds, ETFs..."
              bg={theme.card}
              borderWidth={1}
              borderColor="rgba(212, 175, 55, 0.3)"
              style={{ borderRadius: 8 }}
              pr="$10"
              color="#FFF"
              fontSize={14}
            />
            <Text
              position="absolute"
              r="$3"
              t="50%"
              style={{ transform: [{ translateY: -8 }] }}
              color="#D4AF37"
            >
              🔍
            </Text>
          </XStack>

          {/* Tabs */}
          <XStack gap="$2" flexWrap="wrap">
            {[
              "Stocks",
              "Crypto",
              "Forex",
              "Commodities",
              "Indices",
              "Bonds",
            ].map((tab) => (
              <Text
                key={tab}
                pr="$2"
                pl="$3"
                style={{ borderRadius: 20 }}
                borderWidth={1}
                fontSize={14}
                bg={activeTab === tab ? "#D4AF37" : "transparent"}
                color={activeTab === tab ? "#000" : "#FFF"}
                borderColor="rgba(212, 175, 55, 0.3)"
                fontWeight={activeTab === tab ? "600" : "normal"}
                pressStyle={{ bg: "#D4AF37" }}
                onPress={() => setActiveTab(tab)}
              >
                {tab}
              </Text>
            ))}
          </XStack>

          {/* Filters */}
          <XStack gap="$2" flexWrap="wrap">
            {[
              "All",
              "Top Gainers",
              "Top Losers",
              "Most Active",
              "Favorites",
              "NGN Market",
            ].map((filter) => (
              <Text
                key={filter}
                pr="$2"
                pl="$3"
                style={{ borderRadius: 20 }}
                borderWidth={1}
                fontSize={14}
                bg={
                  activeFilter === filter
                    ? "rgba(212, 175, 55, 0.2)"
                    : "transparent"
                }
                color={activeFilter === filter ? "#D4AF37" : "#FFF"}
                borderColor="rgba(212, 175, 55, 0.3)"
                pressStyle={{ bg: "rgba(212, 175, 55, 0.3)" }}
                onPress={() => setActiveFilter(filter)}
              >
                {filter}
              </Text>
            ))}
          </XStack>
        </YStack>

        {/* Market Table */}

        <YStack
          mx="$3"
          mb="$3"
          bg={theme.card}
          style={{ borderRadius: 8 }}
          borderWidth={1}
          borderColor="rgba(212, 175, 55, 0.3)"
        >
          <XStack p="$3" bg="rgba(212, 175, 55, 0.1)">
            {["Name", "Price", "24h Change", "Watch"].map((col) => (
              <Text
                key={col}
                flex={1}
                fontSize={14}
                color="#D4AF37"
                fontWeight="500"
                textTransform="uppercase"
                letterSpacing={0.5}
              >
                {col}
              </Text>
            ))}
          </XStack>

          {mockStocks.map((stock, i) => (
            <XStack
              key={stock.symbol}
              p="$3"
              borderBottomWidth={i === mockStocks.length - 1 ? 0 : 1}
              borderColor="rgba(212, 175, 55, 0.1)"
              pressStyle={{ bg: "rgba(212, 175, 55, 0.05)" }}
            >
              <YStack>
                <Text fontWeight="600">{stock.name}</Text>
                <Text fontSize={12} opacity={0.7}>
                  {stock.symbol}
                </Text>
              </YStack>

              <Text flex={1} fontWeight="bold">
                ₦{stock.price.toFixed(2)}
              </Text>

              <XStack flex={1} gap="$1" items="center">
                {stock.trend === "up" ? (
                  <ArrowUpRight size="$1.5" color="#00C076" />
                ) : (
                  <ArrowDownRight size="$1.5" color="#FF6838" />
                )}
                <Text
                  color={stock.trend === "up" ? "#00C076" : "#FF6838"}
                  fontWeight="bold"
                  fontSize={14}
                >
                  {stock.change}
                </Text>
              </XStack>

              <Button
                bg="transparent"
                borderWidth={0}
                color="#D4AF37"
                fontSize={20}
              >
                {i % 2 === 0 ? "★" : "☆"}
              </Button>
            </XStack>
          ))}
        </YStack>
      </ScrollView>
    </YStack>
  );
}
