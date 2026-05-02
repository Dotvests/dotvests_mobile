import { YStack, Text, ScrollView, XStack, Button, Input, Sheet, Spinner } from "tamagui";
import { useTheme } from "tamagui";
import { useRouter } from "expo-router";
import { useBalance } from "app/context/balance-context";
import { useMemo, useState } from "react";
import {
  formatPrice,
} from "commons/mockStocks";
import {
  TrendingUp,
  TrendingDown,
  Eye,
  Plus,
  ArrowUpRight,
  X,
} from "@tamagui/lucide-icons";
import { usePortfolio } from "../hooks/usePortfolio";
import Paystack from 'react-native-paystack-webview';
import { useAuthStore } from "app/store/authStore";
import Config from "../constants/Config";

export default function Overview() {
  console.log("💳 [ASSETS] Screen mounted/rendered");
  const theme = useTheme();
  const router = useRouter();
  const { balance } = useBalance();

  // Deposit/Withdraw state
  const [showDepositModal, setShowDepositModal] = useState(false);
  const [showWithdrawModal, setShowWithdrawModal] = useState(false);
  const [depositAmount, setDepositAmount] = useState("");
  const [showPaystack, setShowPaystack] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<"bank_transfer" | "card" | "ussd">("card");
  const [withdrawAmount, setWithdrawAmount] = useState("");
  const [withdrawAccount, setWithdrawAccount] = useState("");
  const [withdrawName, setWithdrawName] = useState("");
  const [withdrawDestination, setWithdrawDestination] = useState<"bank_account" | "card">("bank_account");

  const { user } = useAuthStore();

  // Fetch real data from API
  const { data: portfolioData, isLoading: portfolioLoading } = usePortfolio();
  const { data: walletData, isLoading: walletLoading } = useWallet();

  const depositMutation = useDeposit();
  const withdrawMutation = useWithdraw();

  // Calculate portfolio values from real API data
  const portfolio = portfolioData?.summary || {
    total_current_value: 0,
    total_invested: 0,
    total_profit_loss: 0,
    total_profit_loss_percent: "0",
    number_of_holdings: 0,
  };

  const holdings = portfolioData?.holdings || [];
  const walletBalance = walletData?.wallet?.balance || balance;

  const portfolioCalculations = useMemo(() => {
    const totalPortfolioValue = portfolio.total_current_value + walletBalance;
    const stocksAllocation = totalPortfolioValue > 0
      ? (portfolio.total_current_value / totalPortfolioValue) * 100
      : 0;
    const cashAllocation = totalPortfolioValue > 0
      ? (walletBalance / totalPortfolioValue) * 100
      : 0;

    return {
      totalPortfolioValue,
      totalCurrentValue: portfolio.total_current_value,
      totalInvested: portfolio.total_invested,
      totalProfitLoss: portfolio.total_profit_loss,
      totalProfitLossPercent: parseFloat(portfolio.total_profit_loss_percent),
      availableCash: walletBalance,
      stocksAllocation,
      cashAllocation,
    };
  }, [portfolio, walletBalance]);

  const handleDeposit = async () => {
    if (!depositAmount) return;
    const amount = parseFloat(depositAmount);
    if (isNaN(amount) || amount <= 0) return;

    setShowPaystack(true);
  };

  const handlePaystackSuccess = (res: any) => {
    setShowPaystack(false);
    setShowDepositModal(false);
    setDepositAmount("");
    
    // Notify backend and poll for balance
    depositMutation.mutate(
      { 
        amount: parseFloat(depositAmount), 
        payment_method: "card",
        reference: res.transactionRef.reference 
      },
      {
        onSuccess: () => {
          // Refetch wallet data
          walletData?.wallet && useWallet(); 
        }
      }
    );
  };

  const handleWithdraw = async () => {
    if (!withdrawAmount || !withdrawAccount || !withdrawName) return;
    const amount = parseFloat(withdrawAmount);
    if (isNaN(amount) || amount <= 0 || amount > balance) return;

    withdrawMutation.mutate(
      {
        amount,
        destination: withdrawDestination,
        account_number: withdrawAccount,
        account_name: withdrawName,
      },
      {
        onSuccess: () => {
          setWithdrawAmount("");
          setWithdrawAccount("");
          setWithdrawName("");
          setShowWithdrawModal(false);
        },
        onError: () => {
          alert("Withdrawal failed. Please try again.");
        },
      }
    );
  };


  // Asset categories with real data
  const assetCategories = [
    {
      icon: "📈",
      name: "Active Stocks",
      amount: portfolioCalculations.totalCurrentValue,
      color: "#00C076",
      allocation: portfolioCalculations.stocksAllocation,
      count: holdings.length,
      change: portfolioCalculations.totalProfitLoss,
      changePercent: portfolioCalculations.totalProfitLossPercent,
    },
    {
      icon: "💰",
      name: "Available Cash",
      amount: portfolioCalculations.availableCash,
      color: "#D4AF37",
      allocation: portfolioCalculations.cashAllocation,
      count: 1,
      change: 0,
      changePercent: 0,
    },
  ];

  const quickActions = [
    {
      title: "Buy Stocks",
      icon: "🛒",
      color: "#00C076",
      onPress: () => router.push("/(tabs)/trade"),
    },
    {
      title: "Sell Holdings",
      icon: "💸",
      color: "#FF6838",
      onPress: () => router.push("/(tabs)/trade"),
    },
    {
      title: "Add Funds",
      icon: "💳",
      color: "#D4AF37",
      onPress: () => setShowDepositModal(true),
    },
    {
      title: "Withdraw",
      icon: "🏦",
      color: "#FF6838",
      onPress: () => setShowWithdrawModal(true),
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
            {portfolioLoading || walletLoading ? (
              <Spinner color="#D4AF37" />
            ) : (
              <>
                <Text
                  fontSize={36}
                  fontWeight="800"
                  color="#FFFFFF"
                  mb="$3"
                  letterSpacing={-1}
                >
                  {formatPrice(portfolioCalculations.totalPortfolioValue)}
                </Text>
                <XStack style={{ alignItems: "center" }} justify="space-between">
                  <XStack style={{ alignItems: "center" }} gap="$2">
                    {portfolioCalculations.totalProfitLoss >= 0 ? (
                      <TrendingUp size="$1.5" color="#00C076" />
                    ) : (
                      <TrendingDown size="$1.5" color="#FF4444" />
                    )}
                    <Text
                      fontSize={16}
                      color={
                        portfolioCalculations.totalProfitLoss >= 0 ? "#00C076" : "#FF4444"
                      }
                      fontWeight="600"
                    >
                      {portfolioCalculations.totalProfitLoss >= 0 ? "+" : ""}
                      {formatPrice(portfolioCalculations.totalProfitLoss)}
                    </Text>
                    <Text
                      fontSize={14}
                      color={
                        portfolioCalculations.totalProfitLoss >= 0 ? "#00C076" : "#FF4444"
                      }
                      opacity={0.8}
                    >
                      ({portfolioCalculations.totalProfitLossPercent >= 0 ? "+" : ""}
                      {portfolioCalculations.totalProfitLossPercent.toFixed(2)}%)
                    </Text>
                  </XStack>
                  <Text fontSize={12} opacity={0.6}>
                    All time
                  </Text>
                </XStack>
              </>
            )}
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

          {/* Holdings Summary */}
          {holdings.length > 0 && (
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
                  Top Holdings
                </Text>
                <Button
                  size="$2"
                  bg="transparent"
                  color="#D4AF37"
                  pressStyle={{ bg: "rgba(212, 175, 55, 0.1)" }}
                  onPress={() => router.push("/(tabs)/earn")}
                >
                  View All
                </Button>
              </XStack>

              <YStack gap="$2">
                {holdings.slice(0, 3).map((holding, index) => (
                  <XStack
                    key={holding.id}
                    justify="space-between"
                    style={{ alignItems: "center" }}
                  >
                    <XStack style={{ alignItems: "center" }} gap="$2">
                      <Text fontSize={14} fontWeight="600">
                        {holding.ticker}
                      </Text>
                      <Text fontSize={12} opacity={0.6}>
                        {holding.quantity} shares
                      </Text>
                    </XStack>
                    <XStack style={{ alignItems: "center" }} gap="$2">
                      <Text fontSize={14} fontWeight="600">
                        {formatPrice(holding.current_value)}
                      </Text>
                      <Text
                        fontSize={12}
                        color={holding.profit_loss >= 0 ? "#00C076" : "#FF4444"}
                      >
                        {holding.profit_loss >= 0 ? "+" : ""}
                        {holding.profit_loss_percent.toFixed(1)}%
                      </Text>
                    </XStack>
                  </XStack>
                ))}
              </YStack>
            </YStack>
          )}
        </YStack>
      </ScrollView>

      {/* Deposit Modal */}
      <Sheet
        open={showDepositModal}
        onOpenChange={setShowDepositModal}
        snapPoints={[80]}
        dismissOnSnapToBottom
      >
        <Sheet.Overlay />
        <Sheet.Frame bg={theme.background} gap="$4" padding="$4">
          <XStack justify="space-between" items="center">
            <Text fontSize={20} fontWeight="700" color="#D4AF37">
              Deposit Funds
            </Text>
            <Button
              size="$2"
              circular
              chromeless
              onPress={() => setShowDepositModal(false)}
            >
              <X size="$1" color="#FFF" />
            </Button>
          </XStack>

          <YStack gap="$3">
            <YStack>
              <Text fontSize={14} fontWeight="600" color="#FFF" mb="$2">
                Amount (₦)
              </Text>
              <Input
                value={depositAmount}
                onChangeText={setDepositAmount}
                placeholder="Enter amount"
                keyboardType="decimal-pad"
                bg="rgba(0, 0, 0, 0.4)"
                borderWidth={1}
                borderColor="rgba(212, 175, 55, 0.3)"
                color="#FFF"
                style={{ borderRadius: 12 }}
                padding="$3"
              />
            </YStack>

            <YStack>
              <Text fontSize={14} fontWeight="600" color="#FFF" mb="$2">
                Payment Method
              </Text>
              <XStack gap="$2">
                {(["bank_transfer", "card", "ussd"] as const).map((method) => (
                  <Button
                    key={method}
                    flex={1}
                    bg={paymentMethod === method ? "#D4AF37" : "rgba(212, 175, 55, 0.1)"}
                    color={paymentMethod === method ? "#000" : "#FFF"}
                    onPress={() => setPaymentMethod(method)}
                    pressStyle={{ scale: 0.95 }}
                  >
                    <Text fontSize={12} fontWeight="600" textTransform="capitalize">
                      {method.replace("_", " ")}
                    </Text>
                  </Button>
                ))}
              </XStack>
            </YStack>

            <Button
              bg="#D4AF37"
              color="#000"
              fontWeight="700"
              disabled={!depositAmount || depositMutation.isPending}
              onPress={handleDeposit}
              style={{ borderRadius: 12 }}
              height="$5"
            >
              {depositMutation.isPending ? (
                <Spinner color="#000" />
              ) : (
                "Initialize Payment"
              )}
            </Button>
            
            {showPaystack && (
              <YStack height={1} width={1} opacity={0}>
                <Paystack
                  paystackKey={process.env.EXPO_PUBLIC_PAYSTACK_PUBLIC_KEY || "pk_test_placeholder"}
                  amount={parseFloat(depositAmount)}
                  billingEmail={user?.email || "customer@example.com"}
                  activityIndicatorColor="#D4AF37"
                  onCancel={(e) => {
                    setShowPaystack(false);
                    console.log("Payment Cancelled", e);
                  }}
                  onSuccess={handlePaystackSuccess}
                  autoStart={true}
                />
              </YStack>
            )}
            {depositMutation.isError && (
              <Text color="#FF6838" fontSize={12}>
                {depositMutation.error?.message || "Deposit failed"}
              </Text>
            )}
          </YStack>
        </Sheet.Frame>
      </Sheet>

      {/* Withdraw Modal */}
      <Sheet
        open={showWithdrawModal}
        onOpenChange={setShowWithdrawModal}
        snapPoints={[90]}
        dismissOnSnapToBottom
      >
        <Sheet.Overlay />
        <Sheet.Frame bg={theme.background} gap="$4" padding="$4">
          <XStack justify="space-between" items="center">
            <Text fontSize={20} fontWeight="700" color="#D4AF37">
              Withdraw Funds
            </Text>
            <Button
              size="$2"
              circular
              chromeless
              onPress={() => setShowWithdrawModal(false)}
            >
              <X size="$1" color="#FFF" />
            </Button>
          </XStack>

          <YStack gap="$3">
            <YStack>
              <Text fontSize={14} fontWeight="600" color="#FFF" mb="$2">
                Destination
              </Text>
              <XStack gap="$2">
                {(["bank_account", "card"] as const).map((dest) => (
                  <Button
                    key={dest}
                    flex={1}
                    bg={withdrawDestination === dest ? "#D4AF37" : "rgba(212, 175, 55, 0.1)"}
                    color={withdrawDestination === dest ? "#000" : "#FFF"}
                    onPress={() => setWithdrawDestination(dest)}
                    pressStyle={{ scale: 0.95 }}
                  >
                    <Text fontSize={12} fontWeight="600" textTransform="capitalize">
                      {dest.replace("_", " ")}
                    </Text>
                  </Button>
                ))}
              </XStack>
            </YStack>

            <YStack>
              <Text fontSize={14} fontWeight="600" color="#FFF" mb="$2">
                Amount (₦)
              </Text>
              <Input
                value={withdrawAmount}
                onChangeText={setWithdrawAmount}
                placeholder="Enter amount"
                keyboardType="decimal-pad"
                bg="rgba(0, 0, 0, 0.4)"
                borderWidth={1}
                borderColor="rgba(212, 175, 55, 0.3)"
                color="#FFF"
                style={{ borderRadius: 12 }}
                padding="$3"
              />
              <Text fontSize={12} color="#FFF" opacity={0.6} mt="$1">
                Available: {formatPrice(balance)}
              </Text>
            </YStack>

            <YStack>
              <Text fontSize={14} fontWeight="600" color="#FFF" mb="$2">
                Account Number
              </Text>
              <Input
                value={withdrawAccount}
                onChangeText={setWithdrawAccount}
                placeholder="Enter account number"
                keyboardType="number-pad"
                bg="rgba(0, 0, 0, 0.4)"
                borderWidth={1}
                borderColor="rgba(212, 175, 55, 0.3)"
                color="#FFF"
                style={{ borderRadius: 12 }}
                padding="$3"
              />
            </YStack>

            <YStack>
              <Text fontSize={14} fontWeight="600" color="#FFF" mb="$2">
                Account Name
              </Text>
              <Input
                value={withdrawName}
                onChangeText={setWithdrawName}
                placeholder="Enter account name"
                bg="rgba(0, 0, 0, 0.4)"
                borderWidth={1}
                borderColor="rgba(212, 175, 55, 0.3)"
                color="#FFF"
                style={{ borderRadius: 12 }}
                padding="$3"
              />
            </YStack>

            <Button
              bg="#FF6838"
              color="#FFF"
              fontWeight="700"
              disabled={!withdrawAmount || !withdrawAccount || !withdrawName || withdrawMutation.isPending}
              onPress={handleWithdraw}
              style={{ borderRadius: 12 }}
              height="$5"
            >
              {withdrawMutation.isPending ? (
                <Spinner color="#FFF" />
              ) : (
                "Confirm Withdrawal"
              )}
            </Button>
            {withdrawMutation.isError && (
              <Text color="#FF6838" fontSize={12}>
                {withdrawMutation.error?.message || "Withdrawal failed"}
              </Text>
            )}
          </YStack>
        </Sheet.Frame>
      </Sheet>
    </YStack>
  );
}
