import {
  YStack,
  Text,
  ScrollView,
  XStack,
  Input,
  Button,
  Image,
} from "tamagui";
import { useRouter } from "expo-router";
import { useTheme } from "tamagui";
import { useState, useEffect } from "react";
import { useBalance } from "app/context/balance-context";
import {
  ArrowUpRight,
  ArrowDownRight,
  TrendingUp,
  TrendingDown,
} from "@tamagui/lucide-icons";
import { useStocks, useStock, usePlaceOrder } from "app/hooks";
import { Stock, StockDetails } from "app/api/services/stockService";
import { useAuthStore } from "app/store/authStore";
import Config from "../constants/Config";
import { Settings } from "@tamagui/lucide-icons";
import { useWindowDimensions } from "react-native";

const formatPrice = (price: number) => {
  return new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(price);
};

export default function Trade() {
  console.log("⚡ [TRADE] Screen mounted/rendered");
  const router = useRouter();
  const theme = useTheme();

  const [quantity, setQuantity] = useState<string>("10");
  const [orderType, setOrderType] = useState<"market" | "limit">("market");
  const [limitPrice, setLimitPrice] = useState<string>("");
  const [transactionSuccess, setTransactionSuccess] = useState<string | null>(
    null
  );
  const [activeTab, setActiveTab] = useState<"buy" | "sell">("buy");
  const [selectedStockTicker, setSelectedStockTicker] = useState<string>("");
  const [priceLockTimer, setPriceLockTimer] = useState<number>(Config.PRICE_LOCK_SECONDS);
  const [isPriceExpired, setIsPriceExpired] = useState<boolean>(false);
  const [showSlippageSettings, setShowSlippageSettings] = useState<boolean>(false);
  
  const { width } = useWindowDimensions();
  const isSmallDevice = width <= 390;

  const { slippageToleranceBps, setSlippageTolerance } = useAuthStore();

  const { balance } = useBalance();

  // Fetch all stocks
  const { data: stocksData, isLoading: stocksLoading } = useStocks();
  const stocks = stocksData?.stocks || [];

  // Initialize selected stock ticker from first stock
  useEffect(() => {
    if (stocks.length > 0 && !selectedStockTicker) {
      setSelectedStockTicker(stocks[0].ticker);
    }
  }, [stocks, selectedStockTicker]);

  // Fetch selected stock details
  const { data: selectedStockData, isLoading: stockDetailsLoading, refetch: refetchStock } =
    useStock(selectedStockTicker);
  const selectedStock = selectedStockData?.stock;

  // Price Lock Timer Logic
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (selectedStock && !isPriceExpired && !stockDetailsLoading) {
      setPriceLockTimer(Config.PRICE_LOCK_SECONDS);
      interval = setInterval(() => {
        setPriceLockTimer((prev) => {
          if (prev <= 1) {
            clearInterval(interval);
            setIsPriceExpired(true);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [selectedStock, isPriceExpired, stockDetailsLoading]);

  const handleRefreshPrice = () => {
    setIsPriceExpired(false);
    refetchStock();
  };

  // Place order mutation
  const { mutate: placeOrder, isPending: isTransacting } = usePlaceOrder();

  const currentPrice =
    orderType === "limit" && limitPrice
      ? parseFloat(limitPrice)
      : selectedStock?.price || 0;
  const quantityNum = parseFloat(quantity) || 0;
  const totalAmount = currentPrice * quantityNum;

  const handleTransaction = (type: "buy" | "sell") => {
    if (!selectedStock) {
      setTransactionSuccess("❌ Please select a stock.");
      setTimeout(() => setTransactionSuccess(null), 3000);
      return;
    }

    if (quantityNum <= 0) {
      setTransactionSuccess("❌ Please enter a valid quantity.");
      setTimeout(() => setTransactionSuccess(null), 3000);
      return;
    }

    if (type === "buy" && totalAmount > balance) {
      setTransactionSuccess("❌ Insufficient balance to buy.");
      setTimeout(() => setTransactionSuccess(null), 3000);
      return;
    }

    setTransactionSuccess(null);

    placeOrder(
      {
        stock_id: selectedStock.id,
        type,
        quantity: quantityNum,
        price: currentPrice,
        observed_price: selectedStock.price,
        slippage_tolerance_bps: slippageToleranceBps,
      },
      {
        onSuccess: (response) => {
          setTransactionSuccess(
            type === "buy"
              ? `✅ Bought ${quantityNum} ${selectedStock.ticker} shares for ${formatPrice(
                  totalAmount
                )}`
              : `✅ Sold ${quantityNum} ${selectedStock.ticker} shares for ${formatPrice(
                  totalAmount
                )}`
          );

          setQuantity("10");
          setLimitPrice("");
          setIsPriceExpired(false); // Reset price lock on success

          setTimeout(() => setTransactionSuccess(null), 4000);
        },
        onError: (error: any) => {
          setTransactionSuccess(
            `❌ Order failed: ${
              error?.response?.data?.message || "Please try again"
            }`
          );
          setTimeout(() => setTransactionSuccess(null), 4000);
        },
      }
    );
  };

  const StockSelector = () => (
    <YStack mb="$4">
      <Text fontSize={16} color="#D4AF37" fontWeight="500" mb="$2">
        Select Stock
      </Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        <XStack gap="$2">
          {stocks.map((stock) => (
            <Button
              key={stock.ticker}
              onPress={() => setSelectedStockTicker(stock.ticker)}
              bg={
                selectedStockTicker === stock.ticker ? "#D4AF37" : theme.card
              }
              borderWidth={1}
              borderColor={
                selectedStockTicker === stock.ticker
                  ? "#D4AF37"
                  : "rgba(212, 175, 55, 0.3)"
              }
              px="$3"
              py="$2"
              style={{ borderRadius: 8 }}
            >
              <YStack items="center" gap="$1" width={80}>
                <Text
                  fontSize={12}
                  fontWeight="600"
                  color={
                    selectedStockTicker === stock.ticker ? "#000" : "#FFF"
                  }
                >
                  {stock.ticker}
                </Text>
                <Text
                  fontSize={10}
                  color={
                    selectedStockTicker === stock.ticker ? "#000" : "#FFF"
                  }
                >
                  {formatPrice(stock.price)}
                </Text>
              </YStack>
            </Button>
          ))}
        </XStack>
      </ScrollView>
    </YStack>
  );

  return (
    <YStack flex={1} bg={theme.background}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <YStack p="$3">
          <XStack justify="space-between" mb="$4">
            <Text fontSize={24} fontWeight="700" color="#D4AF37">
              Stock Trading
            </Text>
            <XStack gap="$3" items="center">
              <Button 
                circular 
                size="$3" 
                icon={Settings} 
                bg={showSlippageSettings ? "#D4AF37" : "transparent"}
                onPress={() => setShowSlippageSettings(!showSlippageSettings)}
              />
              <Text fontSize={20}>{isTransacting ? "⏳" : "📈"}</Text>
            </XStack>
          </XStack>

          {/* Slippage Settings */}
          {showSlippageSettings && (
            <YStack 
              bg="#121212" 
              p="$4" 
              borderRadius="$4" 
              borderWidth={1} 
              borderColor="#D4AF37" 
              mb="$4"
              gap="$3"
            >
              <Text color="#D4AF37" fontWeight="600">Slippage Tolerance</Text>
              <XStack gap="$2">
                {[10, 50, 100, 300].map(bps => (
                  <Button
                    key={bps}
                    flex={1}
                    size="$2"
                    bg={slippageToleranceBps === bps ? "#D4AF37" : "transparent"}
                    color={slippageToleranceBps === bps ? "#000" : "#FFF"}
                    borderWidth={1}
                    borderColor="#D4AF37"
                    onPress={() => setSlippageTolerance(bps)}
                  >
                    {bps / 100}%
                  </Button>
                ))}
              </XStack>
              <Text fontSize={12} color="#888">
                Your order will be cancelled if the price moves more than {slippageToleranceBps / 100}% against you.
              </Text>
            </YStack>
          )}

          {/* Stock Selection */}
          <StockSelector />

          {/* Selected Stock Info */}
          {stockDetailsLoading ? (
            <YStack
              bg={theme.card}
              style={{ borderRadius: 8 }}
              p="$4"
              borderWidth={1}
              borderColor="rgba(212, 175, 55, 0.3)"
              mb="$4"
              justify="center"
            >
              <Text color="#888" textAlign="center">
                Loading stock details...
              </Text>
            </YStack>
          ) : selectedStock ? (
            <YStack
              bg={theme.card}
              style={{ borderRadius: 8 }}
              p="$4"
              borderWidth={1}
              borderColor="rgba(212, 175, 55, 0.3)"
              mb="$4"
            >
              <XStack
                justify="space-between"
                style={{ alignItems: "center" }}
                mb="$3"
              >
                <XStack style={{ alignItems: "center" }} gap="$3">
                  <YStack>
                    <Text fontSize={18} fontWeight="600" color="#FFF">
                      {selectedStock.name}
                    </Text>
                    <Text fontSize={14} color="#888">
                      {selectedStock.ticker}
                      {selectedStock.sector && ` • ${selectedStock.sector}`}
                    </Text>
                  </YStack>
                </XStack>
                <YStack style={{ alignItems: "flex-end" }}>
                  <XStack gap="$2" items="center">
                    {!isPriceExpired && !stockDetailsLoading && (
                      <YStack bg="rgba(212, 175, 55, 0.2)" px="$2" py="$1" borderRadius="$2">
                        <Text fontSize={10} color="#D4AF37" fontWeight="700">{priceLockTimer}s</Text>
                      </YStack>
                    )}
                    <Text fontSize={20} fontWeight="700" color="#D4AF37">
                      {formatPrice(selectedStock.price)}
                    </Text>
                  </XStack>
                  <XStack gap="$2" style={{ alignItems: "center" }}>
                    {(selectedStock.change || 0) >= 0 ? (
                      <ArrowUpRight size="$1" color="#00C076" />
                    ) : (
                      <ArrowDownRight size="$1" color="#FF6838" />
                    )}
                    <Text
                      color={
                        (selectedStock.change || 0) >= 0 ? "#00C076" : "#FF6838"
                      }
                      fontSize={14}
                    >
                      {selectedStock.change?.toFixed(2) || "0.00"}%
                    </Text>
                  </XStack>
                </YStack>
              </XStack>

              {/* Mini Chart Placeholder */}
              <YStack
                height={120}
                bg="#121212"
                style={{ borderRadius: 8, alignItems: "center" }}
                borderWidth={1}
                borderColor="rgba(212, 175, 55, 0.3)"
                justify="center"
                mb="$3"
              >
                {(selectedStock.change || 0) >= 0 ? (
                  <TrendingUp size="$4" color="#00C076" />
                ) : (
                  <TrendingDown size="$4" color="#FF6838" />
                )}
                <Text color="#D4AF37" fontWeight="600" mt="$2">
                  Trading Chart
                </Text>
              </YStack>

              <XStack justify="space-between">
                <YStack>
                  <Text fontSize={12} color="#888">
                    Current Price
                  </Text>
                  <Text fontSize={14} fontWeight="600">
                    {formatPrice(selectedStock.price)}
                  </Text>
                </YStack>
                <YStack>
                  <Text fontSize={12} color="#888">
                    Previous Price
                  </Text>
                  <Text fontSize={14} fontWeight="600">
                    {formatPrice(selectedStock.previous_price || 0)}
                  </Text>
                </YStack>
                <YStack>
                  <Text fontSize={12} color="#888">
                    Change
                  </Text>
                  <Text
                    fontSize={14}
                    fontWeight="600"
                    color={
                      (selectedStock.change || 0) >= 0 ? "#00C076" : "#FF6838"
                    }
                  >
                    {selectedStock.change?.toFixed(2) || "0.00"}%
                  </Text>
                </YStack>
              </XStack>
            </YStack>
          ) : null}

          {/* Order Type Selector */}
          <XStack
            bg="#121212"
            style={{ borderRadius: 8 }}
            borderWidth={1}
            borderColor="rgba(212, 175, 55, 0.3)"
            mb="$4"
          >
            <Button
              flex={1}
              onPress={() => setOrderType("market")}
              bg={orderType === "market" ? theme.card : "transparent"}
              style={{ borderRadius: 0 }}
              borderWidth={0}
            >
              <Text fontWeight="600">Market Order</Text>
            </Button>
            <Button
              flex={1}
              onPress={() => setOrderType("limit")}
              bg={orderType === "limit" ? theme.card : "transparent"}
              style={{ borderRadius: 0 }}
              borderWidth={0}
            >
              <Text fontWeight="600">Limit Order</Text>
            </Button>
          </XStack>

          {/* Buy/Sell Tabs */}
          <XStack
            bg="#121212"
            style={{ borderRadius: 8 }}
            borderWidth={1}
            borderColor="rgba(212, 175, 55, 0.3)"
            mb="$4"
          >
            <Button
              flex={1}
              onPress={() => setActiveTab("buy")}
              bg={activeTab === "buy" ? "#00C076" : "transparent"}
              color={activeTab === "buy" ? "#000" : "#FFF"}
              style={{ borderRadius: 0 }}
              borderWidth={0}
            >
              <Text fontWeight="600">Buy Shares</Text>
            </Button>
            <Button
              flex={1}
              onPress={() => setActiveTab("sell")}
              bg={activeTab === "sell" ? "#FF6838" : "transparent"}
              color={activeTab === "sell" ? "#FFF" : "#FFF"}
              style={{ borderRadius: 0 }}
              borderWidth={0}
            >
              <Text fontWeight="600">Sell Shares</Text>
            </Button>
          </XStack>

          {/* Trading Form */}
          <YStack
            bg={theme.card}
            style={{ borderRadius: 8 }}
            p="$4"
            borderWidth={1}
            borderColor="rgba(212, 175, 55, 0.3)"
          >
            <YStack mb="$4">
              <Text fontSize={16} color="#D4AF37" fontWeight="500" mb="$2">
                Number of Shares
              </Text>
              <Input
                value={quantity}
                onChangeText={setQuantity}
                placeholder="Enter number of shares"
                keyboardType="numeric"
                bg="#121212"
                borderWidth={1}
                borderColor="rgba(212, 175, 55, 0.3)"
                style={{ borderRadius: 8 }}
                p="$3"
                color="#FFF"
                fontSize={16}
              />
            </YStack>

            {orderType === "limit" && (
              <YStack mb="$4">
                <Text fontSize={16} color="#D4AF37" fontWeight="500" mb="$2">
                  Limit Price (₦)
                </Text>
                <Input
                  value={limitPrice}
                  onChangeText={setLimitPrice}
                  placeholder={`Current: ${
                    selectedStock ? formatPrice(selectedStock.price) : "0"
                  }`}
                  keyboardType="numeric"
                  bg="#121212"
                  borderWidth={1}
                  borderColor="rgba(212, 175, 55, 0.3)"
                  style={{ borderRadius: 8 }}
                  p="$3"
                  color="#FFF"
                  fontSize={16}
                />
              </YStack>
            )}

            <YStack mb="$4">
              <Text fontSize={16} color="#D4AF37" fontWeight="500" mb="$2">
                {orderType === "market" ? "Market Price" : "Order Price"}
              </Text>
              <Input
                value={formatPrice(currentPrice)}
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
                Total Amount
              </Text>
              <Input
                value={formatPrice(totalAmount)}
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

            <XStack justify="space-between" mb="$4">
              <Text fontSize={14} color="#888">
                Available Balance
              </Text>
              <Text fontSize={14} fontWeight="600">
                {formatPrice(balance)}
              </Text>
            </XStack>

            <Button
              bg={isPriceExpired ? "#888" : (activeTab === "buy" ? "#00C076" : "#FF6838")}
              color={isPriceExpired ? "#FFF" : (activeTab === "buy" ? "#000" : "#FFF")}
              fontWeight="600"
              style={{ borderRadius: 8 }}
              disabled={
                isTransacting ||
                !selectedStock ||
                (activeTab === "buy" && totalAmount > balance) ||
                quantityNum <= 0
              }
              pressStyle={{
                transform: "translateY(-2px)",
              }}
              onPress={() => isPriceExpired ? handleRefreshPrice() : handleTransaction(activeTab)}
            >
              {isTransacting
                ? "Processing Transaction..."
                : isPriceExpired 
                  ? "Price Expired - Tap to Refresh"
                  : `${activeTab === "buy" ? "Buy" : "Sell"} ${
                    selectedStock?.ticker || ""
                  } Shares`}
            </Button>

            {transactionSuccess && (
              <YStack mt="$4" p="$3" style={{ borderRadius: 8 }} bg="#D4AF37">
                <Text
                  color="#000"
                  fontWeight="600"
                  style={{ textAlign: "center" }}
                  fontSize={14}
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
