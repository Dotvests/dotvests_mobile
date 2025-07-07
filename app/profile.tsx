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
import { useState, useEffect } from "react";

type SettingItem = {
  icon: string;
  title: string;
  subtitle: string;
  badge?: string;
  badgeColor?: string;
  hasSwitch?: boolean;
  switchValue?: boolean;
  onSwitchChange?: (value: boolean) => void;
};

type DocumentItem = {
  icon: string;
  title: string;
  subtitle: string;
  badge?: string;
  badgeColor?: string;
};

export default function Profile() {
  const router = useRouter();
  const [darkMode, setDarkMode] = useState(true);
  const [notifications, setNotifications] = useState(true);
  const [animateStats, setAnimateStats] = useState(false);

  useEffect(() => {
    setTimeout(() => setAnimateStats(true), 300);
  }, []);

  const portfolioData = [
    {
      label: "Total Value",
      value: "₦1,245,680",
      change: "+12.8%",
      trend: "up",
    },
    { label: "Today's P&L", value: "₦24,350", change: "+2.1%", trend: "up" },
    {
      label: "Active Positions",
      value: "8",
      change: "3 stocks • 5 bonds",
      trend: "neutral",
    },
  ];

  const settingsItems: SettingItem[] = [
    {
      icon: "🔒",
      title: "Security & Login",
      subtitle: "Password, 2FA, biometric",
      badge: "Secured",
      badgeColor: "#00C076",
    },
    {
      icon: "🔔",
      title: "Notifications",
      subtitle: "Alerts and price updates",
      hasSwitch: true,
      switchValue: notifications,
      onSwitchChange: setNotifications,
    },
    {
      icon: "💳",
      title: "Payment Methods",
      subtitle: "Banks, cards, crypto wallets",
      badge: "3 linked",
      badgeColor: "#D4AF37",
    },
    {
      icon: "🛡️",
      title: "Privacy Settings",
      subtitle: "Data sharing and visibility",
    },
    {
      icon: "🌙",
      title: "Dark Mode",
      subtitle: "Appearance preferences",
      hasSwitch: true,
      switchValue: darkMode,
      onSwitchChange: setDarkMode,
    },
    {
      icon: "📊",
      title: "Trading Preferences",
      subtitle: "Order types and confirmations",
    },
  ];

  const documentItems: DocumentItem[] = [
    {
      icon: "📜",
      title: "Account Statements",
      subtitle: "Monthly trading reports",
      badge: "New",
      badgeColor: "#FF6838",
    },
    {
      icon: "📝",
      title: "Tax Documents",
      subtitle: "Annual 1099 forms",
      badge: "2024",
      badgeColor: "#D4AF37",
    },
    {
      icon: "📋",
      title: "Trade History",
      subtitle: "Complete transaction log",
    },
    {
      icon: "🎯",
      title: "Performance Analytics",
      subtitle: "Detailed portfolio insights",
    },
  ];

  return (
    <ScrollView bg="#000" showsVerticalScrollIndicator={false}>
      <YStack pb={100}>
        {/* Profile Header */}
        <LinearGradient
          colors={["rgba(212, 175, 55, 0.1)", "rgba(0, 0, 0, 0.8)"]}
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
                  width={90}
                  height={90}
                  style={{ borderRadius: 45 }}
                  justify="center"
                  items="center"
                  borderWidth={3}
                  borderColor="rgba(212, 175, 55, 0.3)"
                  shadowColor="#D4AF37"
                  shadowOffset={{ width: 0, height: 0 }}
                  shadowRadius={20}
                  shadowOpacity={0.3}
                >
                  <Text fontSize={36} fontWeight="800" color="#000">
                    A
                  </Text>
                </YStack>
              </LinearGradient>

              <YStack flex={1}>
                <Text fontSize={26} fontWeight="700" color="#D4AF37">
                  Adeola Johnson
                </Text>
                <Text fontSize={16} color="rgba(255, 255, 255, 0.8)" mb="$2">
                  Premium Investor
                </Text>
                <XStack gap="$2" items="center">
                  <YStack
                    bg="rgba(0, 192, 118, 0.1)"
                    px="$3"
                    py="$1"
                    style={{ borderRadius: 20 }}
                    borderWidth={1}
                    borderColor="rgba(0, 192, 118, 0.3)"
                  >
                    <XStack items="center" gap="$1">
                      <Text fontSize={12} color="#00C076">
                        🛡️
                      </Text>
                      <Text fontSize={12} color="#00C076" fontWeight="600">
                        Verified
                      </Text>
                    </XStack>
                  </YStack>
                  <YStack
                    bg="rgba(212, 175, 55, 0.1)"
                    px="$3"
                    py="$1"
                    style={{ borderRadius: 20 }}
                    borderWidth={1}
                    borderColor="rgba(212, 175, 55, 0.3)"
                  >
                    <XStack items="center" gap="$1">
                      <Text fontSize={12} color="#D4AF37">
                        ⭐
                      </Text>
                      <Text fontSize={12} color="#D4AF37" fontWeight="600">
                        Gold Tier
                      </Text>
                    </XStack>
                  </YStack>
                </XStack>
              </YStack>
            </XStack>

            {/* Quick Actions */}
            <XStack gap="$3" mt="$2">
              <Button
                flex={1}
                bg="rgba(212, 175, 55, 0.1)"
                borderWidth={1}
                borderColor="#D4AF37"
                pressStyle={{ bg: "rgba(212, 175, 55, 0.2)" }}
                // onPress={() => router.push('/edit-profile')}
              >
                <Text color="#D4AF37" fontWeight="600">
                  Edit Profile
                </Text>
              </Button>
              <Button
                flex={1}
                bg="rgba(26, 26, 26, 0.8)"
                borderWidth={1}
                borderColor="rgba(255, 255, 255, 0.1)"
                pressStyle={{ bg: "rgba(255, 255, 255, 0.05)" }}
                // onPress={() => router.push('/share-profile')}
              >
                <Text color="#FFF" fontWeight="600">
                  Share
                </Text>
              </Button>
            </XStack>
          </YStack>
        </LinearGradient>

        {/* Portfolio Statistics */}
        <YStack p="$4" pt="$2">
          <Text fontSize={22} fontWeight="700" color="#D4AF37" mb="$4">
            📊 Portfolio Overview
          </Text>

          <XStack gap="$3" mb="$6">
            {portfolioData.map((item, i) => (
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
                  colors={["rgba(26, 26, 26, 0.8)", "rgba(26, 26, 26, 0.4)"]}
                  start={[0, 0]}
                  end={[0, 1]}
                  style={{ borderRadius: 16 }}
                >
                  <YStack
                    p="$3"
                    borderWidth={1}
                    borderColor="rgba(212, 175, 55, 0.2)"
                    style={{ borderRadius: 16 }}
                    minH={100}
                    justify="center"
                  >
                    <Text
                      fontSize={12}
                      color="rgba(255, 255, 255, 0.6)"
                      mb="$1"
                    >
                      {item.label}
                    </Text>
                    <Text fontSize={18} fontWeight="700" color="#FFF" mb="$1">
                      {item.value}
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
                      fontWeight="600"
                    >
                      {item.trend === "up"
                        ? "↗"
                        : item.trend === "down"
                        ? "↘"
                        : "•"}{" "}
                      {item.change}
                    </Text>
                  </YStack>
                </LinearGradient>
              </YStack>
            ))}
          </XStack>

          {/* Account Settings */}
          <Text fontSize={22} fontWeight="700" color="#D4AF37" mb="$4">
            ⚙️ Account Settings
          </Text>

          <LinearGradient
            colors={["rgba(26, 26, 26, 0.8)", "rgba(26, 26, 26, 0.4)"]}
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
                  >
                    <XStack gap="$3" items="center" flex={1}>
                      <YStack
                        width={42}
                        height={42}
                        style={{ borderRadius: 12 }}
                        bg="rgba(212, 175, 55, 0.1)"
                        justify="center"
                        items="center"
                        borderWidth={1}
                        borderColor="rgba(212, 175, 55, 0.2)"
                      >
                        <Text fontSize={18} color="#D4AF37">
                          {item.icon}
                        </Text>
                      </YStack>
                      <YStack flex={1}>
                        <XStack items="center" gap="$2">
                          <Text fontSize={16} fontWeight="600" color="#FFF">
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
                                fontWeight="600"
                              >
                                {item.badge}
                              </Text>
                            </YStack>
                          )}
                        </XStack>
                        <Text
                          fontSize={13}
                          color="rgba(255, 255, 255, 0.6)"
                          mt="$0.5"
                        >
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
                      <Text fontSize={18} color="rgba(212, 175, 55, 0.6)">
                        ›
                      </Text>
                    )}
                  </XStack>
                </YStack>
              ))}
            </YStack>
          </LinearGradient>

          {/* Documents Section */}
          <Text fontSize={22} fontWeight="700" color="#D4AF37" mb="$4">
            📄 Documents & Reports
          </Text>

          <LinearGradient
            colors={["rgba(26, 26, 26, 0.8)", "rgba(26, 26, 26, 0.4)"]}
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
                  >
                    <XStack gap="$3" items="center" flex={1}>
                      <YStack
                        width={42}
                        height={42}
                        style={{ borderRadius: 12 }}
                        bg="rgba(212, 175, 55, 0.1)"
                        justify="center"
                        items="center"
                        borderWidth={1}
                        borderColor="rgba(212, 175, 55, 0.2)"
                      >
                        <Text fontSize={18} color="#D4AF37">
                          {item.icon}
                        </Text>
                      </YStack>
                      <YStack flex={1}>
                        <XStack items="center" gap="$2">
                          <Text fontSize={16} fontWeight="600" color="#FFF">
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
                                fontWeight="600"
                              >
                                {item.badge}
                              </Text>
                            </YStack>
                          )}
                        </XStack>
                        <Text
                          fontSize={13}
                          color="rgba(255, 255, 255, 0.6)"
                          mt="$0.5"
                        >
                          {item.subtitle}
                        </Text>
                      </YStack>
                    </XStack>
                    <Text fontSize={18} color="rgba(212, 175, 55, 0.6)">
                      ›
                    </Text>
                  </XStack>
                </YStack>
              ))}
            </YStack>
          </LinearGradient>

          {/* Logout Button */}
          <Button
            bg="rgba(255, 104, 56, 0.1)"
            borderWidth={1}
            borderColor="rgba(255, 104, 56, 0.3)"
            pressStyle={{ bg: "rgba(255, 104, 56, 0.2)" }}
            onPress={() => router.push("/auth/login")}
          >
            <XStack items="center" gap="$2">
              <Text color="#FF6838" fontSize={16}>
                🚪
              </Text>
              <Text color="#FF6838" fontWeight="600">
                Sign Out
              </Text>
            </XStack>
          </Button>
        </YStack>
      </YStack>
    </ScrollView>
  );
}
