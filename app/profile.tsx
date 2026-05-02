import {
  YStack,
  Text,
  XStack,
  Image,
  ScrollView,
  Button,
  Switch,
  Sheet,
  Input,
  Spinner,
} from "tamagui";
import { useRouter } from "expo-router";
import { LinearGradient } from "expo-linear-gradient";
import { useState, useEffect, useMemo } from "react";
import {
  formatPrice,
} from "commons/mockStocks";
import { useBalance } from "app/context/balance-context";
import { X } from "@tamagui/lucide-icons";
import { userService } from "app/api/services";
import { useAuthStore } from "app/store";
import { usePortfolio, usePortfolioPerformance } from "app/hooks/usePortfolio";
import { useWallet } from "app/hooks/useWallet";
import { useUser } from "app/hooks/useUser";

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

  // Modal states
  const [showEditModal, setShowEditModal] = useState(false);
  const [showKYCModal, setShowKYCModal] = useState(false);
  const [showPasswordModal, setShowPasswordModal] = useState(false);

  // Fetch user data
  const { data: userData } = useUser();
  const user = userData?.user;

  // Form states
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [bvn, setBvn] = useState("");
  const [nin, setNin] = useState("");
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  // Loading states
  const [editLoading, setEditLoading] = useState(false);
  const [kycLoading, setKycLoading] = useState(false);
  const [passwordLoading, setPasswordLoading] = useState(false);

  const handleEditProfile = async () => {
    if (!fullName || !phone) {
      alert("Please fill in all fields");
      return;
    }

    setEditLoading(true);
    try {
      await userService.updateProfile({
        full_name: fullName,
        phone,
      });
      alert("Profile updated successfully!");
      setShowEditModal(false);
    } catch (error: any) {
      alert(error.response?.data?.message || "Failed to update profile");
    } finally {
      setEditLoading(false);
    }
  };

  const handleSubmitKYC = async () => {
    if (!bvn || !nin) {
      alert("Please fill in all fields");
      return;
    }

    setKycLoading(true);
    try {
      await userService.submitKYC(bvn, nin);
      alert("KYC submitted! Review within 24-48 hours.");
      setShowKYCModal(false);
      setBvn("");
      setNin("");
    } catch (error: any) {
      alert(error.response?.data?.message || "Failed to submit KYC");
    } finally {
      setKycLoading(false);
    }
  };

  const handleChangePassword = async () => {
    if (!currentPassword || !newPassword || !confirmPassword) {
      alert("Please fill in all fields");
      return;
    }

    if (newPassword !== confirmPassword) {
      alert("New passwords do not match");
      return;
    }

    if (newPassword.length < 8) {
      alert("Password must be at least 8 characters");
      return;
    }

    setPasswordLoading(true);
    try {
      await userService.changePassword(currentPassword, newPassword);
      alert("Password changed successfully!");
      setShowPasswordModal(false);
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
    } catch (error: any) {
      alert(error.response?.data?.message || "Failed to change password");
    } finally {
      setPasswordLoading(false);
    }
  };

  // Fetch real data from API
  const { data: portfolioApiData } = usePortfolio();
  const { data: performanceData } = usePortfolioPerformance();
  const { data: walletData } = useWallet();

  useEffect(() => {
    setTimeout(() => setAnimateStats(true), 300);
  }, []);

  // Initialize form with user data
  useEffect(() => {
    if (user) {
      setFullName(user.full_name || "");
      setPhone(user.phone || "");
    }
  }, [user]);

  // Calculate portfolio data from API
  const portfolioData = useMemo(() => {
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

    const apiHoldings = portfolioApiData?.holdings || [];

    return {
      totalPortfolioValue: perf.total_assets,
      totalCurrentValue: perf.portfolio_value,
      totalInvested: perf.total_invested,
      totalProfitLoss,
      totalProfitLossPercent,
      todaysPL: 0,
      todaysPLPercent: 0,
      activePositions: apiHoldings.length,
      totalTransactions: perf.total_trades,
    };
  }, [performanceData, portfolioApiData]);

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
      title: "Change Password",
      subtitle: "Update your security settings",
      badge: "Important",
      badgeColor: "#FF6838",
      onPress: () => setShowPasswordModal(true),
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
                    {user?.full_name?.charAt(0).toUpperCase() || "U"}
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
                  {user?.full_name || "User"}
                </Text>
                <Text fontSize={16} color="rgba(255, 255, 255, 0.8)" mb="$3">
                  {user?.email || "investor@dotvest.com"}
                </Text>
                <XStack gap="$2" items="center" flexWrap="wrap">
                  {user?.kyc_status === "verified" && (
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
                  )}
                  {user?.kyc_status !== "verified" && (
                    <YStack
                      bg="rgba(255, 104, 56, 0.1)"
                      px="$3"
                      py="$1.5"
                      style={{ borderRadius: 20 }}
                      borderWidth={1}
                      borderColor="rgba(255, 104, 56, 0.3)"
                    >
                      <XStack items="center" gap="$1.5">
                        <Text fontSize={12} color="#FF6838">
                          ⚠️
                        </Text>
                        <Text fontSize={12} color="#FF6838" fontWeight="700">
                          KYC Pending
                        </Text>
                      </XStack>
                    </YStack>
                  )}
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
                onPress={() => setShowEditModal(true)}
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
                onPress={() => setShowKYCModal(true)}
                height={48}
                //@ts-ignore
                borderRadius={12}
              >
                <Text color="#FFF" fontWeight="700" fontSize={15}>
                  🛡️ Verify KYC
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

      {/* Edit Profile Modal */}
      <Sheet
        open={showEditModal}
        onOpenChange={setShowEditModal}
        snapPoints={[75]}
        dismissOnSnapToBottom
      >
        <Sheet.Overlay />
        <Sheet.Frame bg="#1A1A1A" gap="$4" padding="$4">
          <XStack justify="space-between" items="center">
            <Text fontSize={20} fontWeight="700" color="#D4AF37">
              Edit Profile
            </Text>
            <Button
              size="$2"
              circular
              chromeless
              onPress={() => setShowEditModal(false)}
            >
              <X size="$1" color="#FFF" />
            </Button>
          </XStack>

          <YStack gap="$3">
            <YStack>
              <Text fontSize={14} fontWeight="600" color="#FFF" mb="$2">
                Full Name
              </Text>
              <Input
                value={fullName}
                onChangeText={setFullName}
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
                Phone Number
              </Text>
              <Input
                value={phone}
                onChangeText={setPhone}
                placeholder="08012345678"
                keyboardType="number-pad"
                bg="rgba(0, 0, 0, 0.4)"
                borderWidth={1}
                borderColor="rgba(212, 175, 55, 0.3)"
                color="#FFF"
                style={{ borderRadius: 12 }}
                padding="$3"
              />
            </YStack>

            <Button
              bg="#D4AF37"
              color="#000"
              fontWeight="700"
              disabled={editLoading}
              onPress={handleEditProfile}
              style={{ borderRadius: 12 }}
              height="$5"
            >
              {editLoading ? <Spinner color="#000" /> : <Text color="#000" fontWeight="700">Save Changes</Text>}
            </Button>
          </YStack>
        </Sheet.Frame>
      </Sheet>

      {/* KYC Modal */}
      <Sheet
        open={showKYCModal}
        onOpenChange={setShowKYCModal}
        snapPoints={[80]}
        dismissOnSnapToBottom
      >
        <Sheet.Overlay />
        <Sheet.Frame bg="#1A1A1A" gap="$4" padding="$4">
          <XStack justify="space-between" items="center">
            <Text fontSize={20} fontWeight="700" color="#D4AF37">
              Verify KYC
            </Text>
            <Button
              size="$2"
              circular
              chromeless
              onPress={() => setShowKYCModal(false)}
            >
              <X size="$1" color="#FFF" />
            </Button>
          </XStack>

          <YStack gap="$3">
            <Text fontSize={13} color="rgba(255, 255, 255, 0.7)">
              Submit your KYC details for verification. Review takes 24-48 hours.
            </Text>

            <YStack>
              <Text fontSize={14} fontWeight="600" color="#FFF" mb="$2">
                BVN (Bank Verification Number)
              </Text>
              <Input
                value={bvn}
                onChangeText={setBvn}
                placeholder="11 digit BVN"
                keyboardType="number-pad"
                maxLength={11}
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
                NIN (National Identification Number)
              </Text>
              <Input
                value={nin}
                onChangeText={setNin}
                placeholder="11 digit NIN"
                keyboardType="number-pad"
                maxLength={11}
                bg="rgba(0, 0, 0, 0.4)"
                borderWidth={1}
                borderColor="rgba(212, 175, 55, 0.3)"
                color="#FFF"
                style={{ borderRadius: 12 }}
                padding="$3"
              />
            </YStack>

            <Button
              bg="#D4AF37"
              color="#000"
              fontWeight="700"
              disabled={kycLoading}
              onPress={handleSubmitKYC}
              style={{ borderRadius: 12 }}
              height="$5"
            >
              {kycLoading ? <Spinner color="#000" /> : <Text color="#000" fontWeight="700">Submit KYC</Text>}
            </Button>
          </YStack>
        </Sheet.Frame>
      </Sheet>

      {/* Change Password Modal */}
      <Sheet
        open={showPasswordModal}
        onOpenChange={setShowPasswordModal}
        snapPoints={[85]}
        dismissOnSnapToBottom
      >
        <Sheet.Overlay />
        <Sheet.Frame bg="#1A1A1A" gap="$4" padding="$4">
          <XStack justify="space-between" items="center">
            <Text fontSize={20} fontWeight="700" color="#D4AF37">
              Change Password
            </Text>
            <Button
              size="$2"
              circular
              chromeless
              onPress={() => setShowPasswordModal(false)}
            >
              <X size="$1" color="#FFF" />
            </Button>
          </XStack>

          <YStack gap="$3">
            <YStack>
              <Text fontSize={14} fontWeight="600" color="#FFF" mb="$2">
                Current Password
              </Text>
              <Input
                value={currentPassword}
                onChangeText={setCurrentPassword}
                secureTextEntry
                placeholder="Enter current password"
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
                New Password
              </Text>
              <Input
                value={newPassword}
                onChangeText={setNewPassword}
                secureTextEntry
                placeholder="Enter new password (min 8 chars)"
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
                Confirm Password
              </Text>
              <Input
                value={confirmPassword}
                onChangeText={setConfirmPassword}
                secureTextEntry
                placeholder="Confirm new password"
                bg="rgba(0, 0, 0, 0.4)"
                borderWidth={1}
                borderColor="rgba(212, 175, 55, 0.3)"
                color="#FFF"
                style={{ borderRadius: 12 }}
                padding="$3"
              />
            </YStack>

            <Button
              bg="#D4AF37"
              color="#000"
              fontWeight="700"
              disabled={passwordLoading}
              onPress={handleChangePassword}
              style={{ borderRadius: 12 }}
              height="$5"
            >
              {passwordLoading ? <Spinner color="#000" /> : <Text color="#000" fontWeight="700">Change Password</Text>}
            </Button>
          </YStack>
        </Sheet.Frame>
      </Sheet>
    </ScrollView>
  );
}
