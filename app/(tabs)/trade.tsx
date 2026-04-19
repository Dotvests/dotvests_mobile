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
import {
  mockStocks,
  getStockBySymbol,
  formatPrice,
  getChangeColor,
  parseChangePercent,
  TokenizedStock,
  Transaction,
} from "commons/mockStocks";

export default function Trade() {
  console.log("⚡ [TRADE] Screen mounted/rendered");
  const router = useRouter();
  const theme = useTheme();

  const [selectedStock, setSelectedStock] = useState<TokenizedStock>(
    mockStocks[0]
  );
  const [quantity, setQuantity] = useState<string>("10");
  const [orderType, setOrderType] = useState<"market" | "limit">("market");
  const [limitPrice, setLimitPrice] = useState<string>("");
  const [isTransacting, setIsTransacting] = useState(false);
  const [transactionSuccess, setTransactionSuccess] = useState<string | null>(
    null
  );
  const [activeTab, setActiveTab] = useState<"buy" | "sell">("buy");
  const [stockPrices, setStockPrices] = useState<TokenizedStock[]>(mockStocks);

  const { balance, setBalance } = useBalance();

  // Simulate real-time price updates
  useEffect(() => {
    const interval = setInterval(() => {
      setStockPrices((prevPrices) =>
        prevPrices.map((stock) => {
          const volatility = Math.random() * 0.008 - 0.004; // -0.4% to +0.4% random change
          const newPrice = stock.price * (1 + volatility);
          const priceChange = newPrice - stock.price;
          const currentChangeValue = parseFloat(
            stock.changeValue.replace("+", "").replace("-", "")
          );
          const newChangeValue = currentChangeValue + priceChange;
          const changePercent =
            (newChangeValue / (newPrice - newChangeValue)) * 100;

          return {
            ...stock,
            price: newPrice,
            change: `${changePercent > 0 ? "+" : ""}${changePercent.toFixed(
              2
            )}%`,
            trend: changePercent >= 0 ? ("up" as const) : ("down" as const),
            changeValue: `${
              newChangeValue > 0 ? "+" : ""
            }${newChangeValue.toFixed(2)}`,
          };
        })
      );
    }, 8000);

    return () => clearInterval(interval);
  }, []);

  // Update selected stock when prices change
  useEffect(() => {
    const updatedStock = stockPrices.find(
      (s) => s.symbol === selectedStock.symbol
    );
    if (updatedStock) {
      setSelectedStock(updatedStock);
    }
  }, [stockPrices, selectedStock.symbol]);

  const currentPrice =
    orderType === "limit" && limitPrice
      ? parseFloat(limitPrice)
      : selectedStock.price;
  const quantityNum = parseFloat(quantity) || 0;
  const totalAmount = currentPrice * quantityNum;

  const handleTransaction = (type: "buy" | "sell") => {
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

    const newBalance =
      type === "buy" ? balance - totalAmount : balance + totalAmount;

    setIsTransacting(true);
    setTransactionSuccess(null);

    setTimeout(() => {
      setBalance(newBalance);
      setIsTransacting(false);

      const transaction: Omit<Transaction, "id"> = {
        stockSymbol: selectedStock.symbol,
        type,
        quantity: quantityNum,
        price: currentPrice,
        total: totalAmount,
        timestamp: new Date(),
        status: "completed",
      };

      setTransactionSuccess(
        type === "buy"
          ? `✅ Bought ${quantityNum} ${
              selectedStock.symbol
            } shares for ${formatPrice(totalAmount)}`
          : `✅ Sold ${quantityNum} ${
              selectedStock.symbol
            } shares for ${formatPrice(totalAmount)}`
      );

      setQuantity("10");
      setLimitPrice("");

      setTimeout(() => setTransactionSuccess(null), 4000);
    }, 2000);
  };

  const StockSelector = () => (
    <YStack mb="$4">
      <Text fontSize={16} color="#D4AF37" fontWeight="500" mb="$2">
        Select Stock
      </Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        <XStack gap="$2">
          {stockPrices.map((stock) => (
            <Button
              key={stock.symbol}
              onPress={() => setSelectedStock(stock)}
              bg={
                selectedStock.symbol === stock.symbol ? "#D4AF37" : theme.card
              }
              borderWidth={1}
              borderColor={
                selectedStock.symbol === stock.symbol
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
                    selectedStock.symbol === stock.symbol ? "#000" : "#FFF"
                  }
                >
                  {stock.symbol}
                </Text>
                <Text
                  fontSize={10}
                  //@ts-ignore
                  color={
                    selectedStock.symbol === stock.symbol
                      ? "#000"
                      : getChangeColor(stock.trend)
                  }
                >
                  {stock.change}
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
            <Text fontSize={20}>{isTransacting ? "⏳" : "📈"}</Text>
          </XStack>

          {/* Stock Selection */}
          <StockSelector />

          {/* Selected Stock Info */}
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
                <Image
                  source={selectedStock.logo}
                  width={40}
                  height={40}
                  borderRadius={20}
                  borderWidth={1}
                  borderColor="rgba(212, 175, 55, 0.3)"
                  shadowColor="rgba(212, 175, 55, 0.3)"
                  shadowOffset={{ width: 0, height: 2 }}
                  shadowRadius={4}
                  shadowOpacity={0.5}
                />
                <YStack>
                  <Text fontSize={18} fontWeight="600" color="#FFF">
                    {selectedStock.name}
                  </Text>
                  <Text fontSize={14} color="#888">
                    {selectedStock.symbol} • {selectedStock.sector}
                  </Text>
                </YStack>
              </XStack>
              <YStack style={{ alignItems: "flex-end" }}>
                <Text fontSize={20} fontWeight="700" color="#D4AF37">
                  {formatPrice(selectedStock.price)}
                </Text>
                <XStack gap="$2" style={{ alignItems: "center" }}>
                  {selectedStock.trend === "up" ? (
                    <ArrowUpRight size="$1" color="#00C076" />
                  ) : (
                    <ArrowDownRight size="$1" color="#FF6838" />
                  )}
                  <Text
                    //@ts-ignore
                    color={getChangeColor(selectedStock.trend)}
                    fontSize={14}
                  >
                    {selectedStock.change}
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
              {selectedStock.trend === "up" ? (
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
                  Market Cap
                </Text>
                <Text fontSize={14} fontWeight="600">
                  {selectedStock.marketCap}
                </Text>
              </YStack>
              <YStack>
                <Text fontSize={12} color="#888">
                  Volume
                </Text>
                <Text fontSize={14} fontWeight="600">
                  {selectedStock.volume}
                </Text>
              </YStack>
              <YStack>
                <Text fontSize={12} color="#888">
                  Day Change
                </Text>
                <Text
                  fontSize={14}
                  fontWeight="600"
                  //@ts-ignore
                  color={getChangeColor(selectedStock.trend)}
                >
                  ₦{selectedStock.changeValue}
                </Text>
              </YStack>
            </XStack>
          </YStack>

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
                  placeholder={`Current: ${formatPrice(selectedStock.price)}`}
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
              bg={activeTab === "buy" ? "#00C076" : "#FF6838"}
              color={activeTab === "buy" ? "#000" : "#FFF"}
              fontWeight="600"
              style={{ borderRadius: 8 }}
              disabled={
                isTransacting ||
                (activeTab === "buy" && totalAmount > balance) ||
                quantityNum <= 0
              }
              pressStyle={{
                transform: "translateY(-2px)",
              }}
              onPress={() => handleTransaction(activeTab)}
            >
              {isTransacting
                ? "Processing Transaction..."
                : `${activeTab === "buy" ? "Buy" : "Sell"} ${
                    selectedStock.symbol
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
