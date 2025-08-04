import {
  YStack,
  Text,
  XStack,
  Image,
  ScrollView,
  Button,
  Switch,
} from "tamagui";
import { useRouter } from "expo-router";
import { LinearGradient } from "expo-linear-gradient";
import { useState, useEffect, useMemo } from "react";
import {
  mockPortfolio,
  mockTransactions,
  mockStocks,
  formatPrice,
} from "commons/mockStocks";
import { useBalance } from "app/context/balance-context";

type SettingItem = {
  icon: string;
  title: string;
  subtitle: string;
  badge?: string;
  badgeColor?: string;
  hasSwitch?: boolean;
  switchValue?: boolean;
  onSwitchChange?: (value: boolean) => void;
  onPress?: () => void;
};

type DocumentItem = {
  icon: string;
  title: string;
  subtitle: string;
  badge?: string;
  badgeColor?: string;
  onPress?: () => void;
};

type AchievementItem = {
  icon: string;
  title: string;
  description: string;
  progress?: number;
  unlocked: boolean;
  color: string;
};

export default function Profile() {
  const router = useRouter();
  const { balance } = useBalance();
  const [darkMode, setDarkMode] = useState(true);
  const [notifications, setNotifications] = useState(true);
  const [biometricAuth, setBiometricAuth] = useState(true);
  const [animateStats, setAnimateStats] = useState(false);

  useEffect(() => {
    setTimeout(() => setAnimateStats(true), 300);
  }, []);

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
    const totalPortfolioValue = totalCurrentValue + balance;

    // Calculate today's P&L (mock daily change)
    const todaysPL = mockPortfolio.reduce((sum, holding) => {
      const stock = mockStocks.find((s) => s.symbol === holding.stockSymbol);
      const dailyChange = stock
        ? parseFloat(stock.changeValue.replace("+", "").replace("-", "")) *
          holding.quantity
        : 0;
      return sum + dailyChange;
    }, 0);

    const todaysPLPercent = (todaysPL / totalCurrentValue) * 100;

    return {
      totalPortfolioValue,
      totalCurrentValue,
      totalInvested,
      totalProfitLoss,
      totalProfitLossPercent,
      todaysPL,
      todaysPLPercent,
      activePositions: mockPortfolio.length,
      totalTransactions: mockTransactions.length,
    };
  }, [mockPortfolio, balance]);

  const portfolioStats = [
    {
      label: "Total Value",
      value: formatPrice(portfolioData.totalPortfolioValue),
      change: `${
        portfolioData.totalProfitLossPercent >= 0 ? "+" : ""
      }${portfolioData.totalProfitLossPercent.toFixed(1)}%`,
      trend: portfolioData.totalProfitLoss >= 0 ? "up" : "down",
    },
    {
      label: "Today's P&L",
      value: `${portfolioData.todaysPL >= 0 ? "+" : ""}${formatPrice(
        Math.abs(portfolioData.todaysPL)
      )}`,
      change: `${
        portfolioData.todaysPLPercent >= 0 ? "+" : ""
      }${portfolioData.todaysPLPercent.toFixed(1)}%`,
      trend: portfolioData.todaysPL >= 0 ? "up" : "down",
    },
    {
      label: "Active Positions",
      value: portfolioData.activePositions.toString(),
      change: `${portfolioData.totalTransactions} total trades`,
      trend: "neutral",
    },
  ];

  // User achievements based on actual data
  const achievements: AchievementItem[] = [
    {
      icon: "🚀",
      title: "First Investment",
      description: "Made your first stock purchase",
      unlocked: portfolioData.activePositions > 0,
      color: "#00C076",
    },
    {
      icon: "💎",
      title: "Diamond Hands",
      description: "Hold positions for 30+ days",
      progress: 85,
      unlocked: false,
      color: "#8B5CF6",
    },
    {
      icon: "📈",
      title: "Profit Master",
      description: "Achieve 10%+ portfolio return",
      unlocked: portfolioData.totalProfitLossPercent >= 10,
      color: "#D4AF37",
    },
    {
      icon: "🎯",
      title: "Diversified",
      description: "Own 5+ different stocks",
      progress: (portfolioData.activePositions / 5) * 100,
      unlocked: portfolioData.activePositions >= 5,
      color: "#3B82F6",
    },
  ];

  const settingsItems: SettingItem[] = [
    {
      icon: "🔒",
      title: "Security & Login",
      subtitle: "Password, 2FA, biometric",
      badge: "Secured",
      badgeColor: "#00C076",
      // onPress: () => router.push("/security-settings"),
    },
    {
      icon: "🔔",
      title: "Notifications",
      subtitle: "Price alerts and trade updates",
      hasSwitch: true,
      switchValue: notifications,
      onSwitchChange: setNotifications,
    },
    {
      icon: "👆",
      title: "Biometric Auth",
      subtitle: "Fingerprint & Face ID",
      hasSwitch: true,
      switchValue: biometricAuth,
      onSwitchChange: setBiometricAuth,
    },
    {
      icon: "💳",
      title: "Payment Methods",
      subtitle: "Banks, cards, crypto wallets",
      badge: "3 linked",
      badgeColor: "#D4AF37",
      // onPress: () => router.push("/payment-methods"),
    },
    {
      icon: "🛡️",
      title: "Privacy Settings",
      subtitle: "Data sharing and visibility",
      // onPress: () => router.push("/privacy-settings"),
    },
    {
      icon: "🌙",
      title: "Dark Mode",
      subtitle: "Always on for better trading",
      hasSwitch: true,
      switchValue: darkMode,
      onSwitchChange: setDarkMode,
    },
    {
      icon: "📊",
      title: "Trading Preferences",
      subtitle: "Order types and confirmations",
      // onPress: () => router.push("/trading-preferences"),
    },
    {
      icon: "🎯",
      title: "Investment Goals",
      subtitle: "Set and track your targets",
      badge: "2 active",
      badgeColor: "#8B5CF6",
      // onPress: () => router.push("/investment-goals"),
    },
  ];

  const documentItems: DocumentItem[] = [
    {
      icon: "📜",
      title: "Account Statements",
      subtitle: "Monthly trading reports",
      badge: "New",
      badgeColor: "#FF6838",
      // onPress: () => router.push("/statements"),
    },
    {
      icon: "📝",
      title: "Tax Documents",
      subtitle: "Annual tax forms & summaries",
      badge: "2024",
      badgeColor: "#D4AF37",
      // onPress: () => router.push("/tax-documents"),
    },
    {
      icon: "📋",
      title: "Trade History",
      subtitle: `${portfolioData.totalTransactions} completed transactions`,
      // onPress: () => router.push("/trade-history"),
    },
    {
      icon: "🎯",
      title: "Performance Analytics",
      subtitle: "Detailed portfolio insights",
      // onPress: () => router.push("/analytics"),
    },
    {
      icon: "📊",
      title: "Risk Assessment",
      subtitle: "Portfolio risk analysis",
      badge: "Low Risk",
      badgeColor: "#00C076",
      // onPress: () => router.push("/risk-assessment"),
    },
  ];

  return (
    <ScrollView bg="#000" showsVerticalScrollIndicator={false}>
      <YStack pb={100}>
        {/* Profile Header */}
        <LinearGradient
          colors={["rgba(212, 175, 55, 0.15)", "rgba(0, 0, 0, 0.9)"]}
          start={[0, 0]}
          end={[0, 1]}
          style={{ paddingTop: 20 }}
        >
          <YStack p="$4" pb="$6">
            <XStack items="center" gap="$4" mb="$4">
              <LinearGradient
                colors={["#D4AF37", "#FFD700"]}
                start={[0, 0]}
                end={[1, 1]}
                style={{ borderRadius: 50 }}
              >
                <YStack
                  width={100}
                  height={100}
                  style={{ borderRadius: 50 }}
                  justify="center"
                  items="center"
                  borderWidth={4}
                  borderColor="rgba(212, 175, 55, 0.3)"
                  shadowColor="#D4AF37"
                  shadowOffset={{ width: 0, height: 0 }}
                  shadowRadius={25}
                  shadowOpacity={0.4}
                >
                  <Text fontSize={42} fontWeight="900" color="#000">
                    A
                  </Text>
                </YStack>
              </LinearGradient>

              <YStack flex={1}>
                <Text
                  fontSize={28}
                  fontWeight="800"
                  color="#D4AF37"
                  letterSpacing={-0.5}
                >
                  Adeola Johnson
                </Text>
                <Text fontSize={16} color="rgba(255, 255, 255, 0.8)" mb="$3">
                  Premium Investor • Since 2023
                </Text>
                <XStack gap="$2" items="center" flexWrap="wrap">
                  <YStack
                    bg="rgba(0, 192, 118, 0.1)"
                    px="$3"
                    py="$1.5"
                    style={{ borderRadius: 20 }}
                    borderWidth={1}
                    borderColor="rgba(0, 192, 118, 0.3)"
                  >
                    <XStack items="center" gap="$1.5">
                      <Text fontSize={12} color="#00C076">
                        🛡️
                      </Text>
                      <Text fontSize={12} color="#00C076" fontWeight="700">
                        KYC Verified
                      </Text>
                    </XStack>
                  </YStack>
                  <YStack
                    bg="rgba(212, 175, 55, 0.1)"
                    px="$3"
                    py="$1.5"
                    style={{ borderRadius: 20 }}
                    borderWidth={1}
                    borderColor="rgba(212, 175, 55, 0.3)"
                  >
                    <XStack items="center" gap="$1.5">
                      <Text fontSize={12} color="#D4AF37">
                        ⭐
                      </Text>
                      <Text fontSize={12} color="#D4AF37" fontWeight="700">
                        Gold Tier
                      </Text>
                    </XStack>
                  </YStack>
                  {portfolioData.totalProfitLossPercent >= 5 && (
                    <YStack
                      bg="rgba(139, 92, 246, 0.1)"
                      px="$3"
                      py="$1.5"
                      style={{ borderRadius: 20 }}
                      borderWidth={1}
                      borderColor="rgba(139, 92, 246, 0.3)"
                    >
                      <XStack items="center" gap="$1.5">
                        <Text fontSize={12} color="#8B5CF6">
                          🏆
                        </Text>
                        <Text fontSize={12} color="#8B5CF6" fontWeight="700">
                          Top Performer
                        </Text>
                      </XStack>
                    </YStack>
                  )}
                </XStack>
              </YStack>
            </XStack>

            {/* Quick Actions */}
            <XStack gap="$3" mt="$2">
              <Button
                flex={1}
                bg="rgba(212, 175, 55, 0.1)"
                borderWidth={2}
                borderColor="#D4AF37"
                pressStyle={{ bg: "rgba(212, 175, 55, 0.2)" }}
                // onPress={() => router.push("/edit-profile")}
                height={48}
                //@ts-ignore
                borderRadius={12}
              >
                <Text color="#D4AF37" fontWeight="700" fontSize={15}>
                  ✏️ Edit Profile
                </Text>
              </Button>
              <Button
                flex={1}
                bg="rgba(26, 26, 26, 0.8)"
                borderWidth={2}
                borderColor="rgba(255, 255, 255, 0.1)"
                pressStyle={{ bg: "rgba(255, 255, 255, 0.05)" }}
                // onPress={() => router.push("/share-profile")}
                height={48}
                //@ts-ignore
                borderRadius={12}
              >
                <Text color="#FFF" fontWeight="700" fontSize={15}>
                  📤 Share
                </Text>
              </Button>
            </XStack>
          </YStack>
        </LinearGradient>

        {/* Portfolio Statistics */}
        <YStack p="$4" pt="$2">
          <Text fontSize={24} fontWeight="800" color="#D4AF37" mb="$4">
            📊 Portfolio Overview
          </Text>

          <XStack gap="$3" mb="$6">
            {portfolioStats.map((item, i) => (
              <YStack
                key={i}
                flex={1}
                animation={animateStats ? "bouncy" : undefined}
                enterStyle={{ opacity: 0, y: 20 }}
                style={{
                  animationDelay: `${i * 150}ms`,
                  animationDuration: "600ms",
                }}
              >
                <LinearGradient
                  colors={["rgba(26, 26, 26, 0.9)", "rgba(26, 26, 26, 0.6)"]}
                  start={[0, 0]}
                  end={[0, 1]}
                  style={{ borderRadius: 16 }}
                >
                  <YStack
                    p="$4"
                    borderWidth={1}
                    borderColor="rgba(212, 175, 55, 0.2)"
                    style={{ borderRadius: 16 }}
                    minH={110}
                    justify="center"
                  >
                    <Text
                      fontSize={12}
                      color="rgba(255, 255, 255, 0.6)"
                      mb="$2"
                      textTransform="uppercase"
                      letterSpacing={0.5}
                    >
                      {item.label}
                    </Text>
                    <Text
                      fontSize={18}
                      fontWeight="800"
                      color="#FFF"
                      mb="$2"
                      letterSpacing={-0.5}
                    >
                      {item.value}
                    </Text>
                    <XStack items="center" gap="$1">
                      <Text fontSize={16}>
                        {item.trend === "up"
                          ? "📈"
                          : item.trend === "down"
                          ? "📉"
                          : "📊"}
                      </Text>
                      <Text
                        fontSize={12}
                        color={
                          item.trend === "up"
                            ? "#00C076"
                            : item.trend === "down"
                            ? "#FF6838"
                            : "rgba(255, 255, 255, 0.6)"
                        }
                        fontWeight="700"
                      >
                        {item.change}
                      </Text>
                    </XStack>
                  </YStack>
                </LinearGradient>
              </YStack>
            ))}
          </XStack>

          {/* Achievements Section */}
          <Text fontSize={24} fontWeight="800" color="#D4AF37" mb="$4">
            🏆 Achievements
          </Text>

          <ScrollView horizontal showsHorizontalScrollIndicator={false} mb="$6">
            <XStack gap="$3" px="$1">
              {achievements.map((achievement, i) => (
                <YStack
                  key={i}
                  width={160}
                  bg={
                    achievement.unlocked
                      ? "rgba(26, 26, 26, 0.8)"
                      : "rgba(26, 26, 26, 0.4)"
                  }
                  borderRadius={16}
                  p="$3"
                  borderWidth={1}
                  //@ts-ignore
                  borderColor={
                    achievement.unlocked
                      ? `${achievement.color}40`
                      : "rgba(255, 255, 255, 0.1)"
                  }
                  opacity={achievement.unlocked ? 1 : 0.6}
                >
                  <XStack items="center" justify="space-between" mb="$2">
                    <Text fontSize={20}>{achievement.icon}</Text>
                    {achievement.unlocked && (
                      <YStack
                        width={20}
                        height={20}
                        borderRadius={10}
                        //@ts-ignore
                        bg={achievement.color}
                        justifyContent="center"
                        alignItems="center"
                      >
                        <Text fontSize={12} color="#000">
                          ✓
                        </Text>
                      </YStack>
                    )}
                  </XStack>
                  <Text fontSize={14} fontWeight="700" color="#FFF" mb="$1">
                    {achievement.title}
                  </Text>
                  <Text fontSize={11} color="rgba(255, 255, 255, 0.6)" mb="$2">
                    {achievement.description}
                  </Text>
                  {!achievement.unlocked && achievement.progress && (
                    <YStack>
                      <YStack
                        height={4}
                        bg="rgba(255, 255, 255, 0.1)"
                        //@ts-ignore
                        borderRadius={2}
                        overflow="hidden"
                      >
                        <YStack
                          width={`${achievement.progress}%`}
                          height="100%"
                          //@ts-ignore
                          bg={achievement.color}
                          borderRadius={2}
                        />
                      </YStack>
                      <Text
                        fontSize={10}
                        color="rgba(255, 255, 255, 0.5)"
                        mt="$1"
                      >
                        {achievement.progress.toFixed(0)}% complete
                      </Text>
                    </YStack>
                  )}
                </YStack>
              ))}
            </XStack>
          </ScrollView>

          {/* Account Settings */}
          <Text fontSize={24} fontWeight="800" color="#D4AF37" mb="$4">
            ⚙️ Account Settings
          </Text>

          <LinearGradient
            colors={["rgba(26, 26, 26, 0.9)", "rgba(26, 26, 26, 0.6)"]}
            start={[0, 0]}
            end={[0, 1]}
            style={{ borderRadius: 16, marginBottom: 24 }}
          >
            <YStack
              borderWidth={1}
              borderColor="rgba(212, 175, 55, 0.2)"
              style={{ borderRadius: 16, overflow: "hidden" }}
            >
              {settingsItems.map((item, i) => (
                <YStack key={i}>
                  <XStack
                    p="$4"
                    pressStyle={{ bg: "rgba(212, 175, 55, 0.05)" }}
                    borderBottomWidth={i < settingsItems.length - 1 ? 1 : 0}
                    borderColor="rgba(212, 175, 55, 0.1)"
                    onPress={item.onPress}
                    cursor={item.onPress ? "pointer" : "default"}
                  >
                    <XStack gap="$3" items="center" flex={1}>
                      <YStack
                        width={46}
                        height={46}
                        style={{ borderRadius: 12 }}
                        bg="rgba(212, 175, 55, 0.1)"
                        justify="center"
                        items="center"
                        borderWidth={1}
                        borderColor="rgba(212, 175, 55, 0.2)"
                      >
                        <Text fontSize={20} color="#D4AF37">
                          {item.icon}
                        </Text>
                      </YStack>
                      <YStack flex={1}>
                        <XStack items="center" gap="$2" mb="$1">
                          <Text fontSize={16} fontWeight="700" color="#FFF">
                            {item.title}
                          </Text>
                          {item.badge && (
                            <YStack
                              style={{
                                backgroundColor: `${item.badgeColor}20`,
                                borderColor: `${item.badgeColor}40`,
                                borderRadius: 12,
                              }}
                              px="$2"
                              py="$0.5"
                              borderWidth={1}
                            >
                              <Text
                                fontSize={10}
                                style={{ color: item.badgeColor }}
                                fontWeight="700"
                              >
                                {item.badge}
                              </Text>
                            </YStack>
                          )}
                        </XStack>
                        <Text fontSize={13} color="rgba(255, 255, 255, 0.6)">
                          {item.subtitle}
                        </Text>
                      </YStack>
                    </XStack>
                    {item.hasSwitch ? (
                      <Switch
                        checked={item.switchValue}
                        onCheckedChange={(val: boolean) =>
                          item.onSwitchChange?.(val)
                        }
                        size="$3"
                        backgroundColor={
                          item.switchValue
                            ? "#D4AF37"
                            : "rgba(255, 255, 255, 0.2)"
                        }
                      >
                        <Switch.Thumb
                          backgroundColor="#000"
                          animation="bouncy"
                        />
                      </Switch>
                    ) : (
                      <Text fontSize={20} color="rgba(212, 175, 55, 0.6)">
                        ›
                      </Text>
                    )}
                  </XStack>
                </YStack>
              ))}
            </YStack>
          </LinearGradient>

          {/* Documents Section */}
          <Text fontSize={24} fontWeight="800" color="#D4AF37" mb="$4">
            📄 Documents & Reports
          </Text>

          <LinearGradient
            colors={["rgba(26, 26, 26, 0.9)", "rgba(26, 26, 26, 0.6)"]}
            start={[0, 0]}
            end={[0, 1]}
            style={{ borderRadius: 16, marginBottom: 24 }}
          >
            <YStack
              borderWidth={1}
              borderColor="rgba(212, 175, 55, 0.2)"
              style={{ borderRadius: 16, overflow: "hidden" }}
            >
              {documentItems.map((item, i) => (
                <YStack key={i}>
                  <XStack
                    p="$4"
                    pressStyle={{ bg: "rgba(212, 175, 55, 0.05)" }}
                    borderBottomWidth={i < documentItems.length - 1 ? 1 : 0}
                    borderColor="rgba(212, 175, 55, 0.1)"
                    onPress={item.onPress}
                    cursor="pointer"
                  >
                    <XStack gap="$3" items="center" flex={1}>
                      <YStack
                        width={46}
                        height={46}
                        style={{ borderRadius: 12 }}
                        bg="rgba(212, 175, 55, 0.1)"
                        justify="center"
                        items="center"
                        borderWidth={1}
                        borderColor="rgba(212, 175, 55, 0.2)"
                      >
                        <Text fontSize={20} color="#D4AF37">
                          {item.icon}
                        </Text>
                      </YStack>
                      <YStack flex={1}>
                        <XStack items="center" gap="$2" mb="$1">
                          <Text fontSize={16} fontWeight="700" color="#FFF">
                            {item.title}
                          </Text>
                          {item.badge && (
                            <YStack
                              px="$2"
                              py="$0.5"
                              style={{
                                backgroundColor: `${item.badgeColor}20`,
                                borderColor: `${item.badgeColor}40`,
                                borderRadius: 12,
                              }}
                              borderWidth={1}
                            >
                              <Text
                                fontSize={10}
                                style={{ color: item.badgeColor }}
                                fontWeight="700"
                              >
                                {item.badge}
                              </Text>
                            </YStack>
                          )}
                        </XStack>
                        <Text fontSize={13} color="rgba(255, 255, 255, 0.6)">
                          {item.subtitle}
                        </Text>
                      </YStack>
                    </XStack>
                    <Text fontSize={20} color="rgba(212, 175, 55, 0.6)">
                      ›
                    </Text>
                  </XStack>
                </YStack>
              ))}
            </YStack>
          </LinearGradient>

          {/* Support & Logout */}
          <YStack gap="$3">
            <Button
              bg="rgba(59, 130, 246, 0.1)"
              borderWidth={1}
              borderColor="rgba(59, 130, 246, 0.3)"
              pressStyle={{ bg: "rgba(59, 130, 246, 0.2)" }}
              // onPress={() => router.push("/support")}
              height={56}
              //@ts-ignore
              borderRadius={12}
            >
              <XStack items="center" gap="$3">
                <Text color="#3B82F6" fontSize={18}>
                  💬
                </Text>
                <Text color="#3B82F6" fontWeight="700" fontSize={16}>
                  Contact Support
                </Text>
              </XStack>
            </Button>

            <Button
              bg="rgba(255, 104, 56, 0.1)"
              borderWidth={1}
              borderColor="rgba(255, 104, 56, 0.3)"
              pressStyle={{ bg: "rgba(255, 104, 56, 0.2)" }}
              onPress={() => router.push("/auth/login")}
              height={56}
              //@ts-ignore
              borderRadius={12}
            >
              <XStack items="center" gap="$3">
                <Text color="#FF6838" fontSize={18}>
                  🚪
                </Text>
                <Text color="#FF6838" fontWeight="700" fontSize={16}>
                  Sign Out
                </Text>
              </XStack>
            </Button>
          </YStack>
        </YStack>
      </YStack>
    </ScrollView>
  );
}
