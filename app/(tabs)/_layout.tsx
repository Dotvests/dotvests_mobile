import { Tabs, useRouter } from "expo-router";
import { useTheme } from "tamagui";
import { Circle, Text, XStack, YStack, Image, Button } from "tamagui";
import { LinearGradient } from "expo-linear-gradient";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import {
  Home,
  LineChart,
  HandCoins,
  Banknote,
  Wallet,
} from "@tamagui/lucide-icons";

export default function TabLayout() {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const router = useRouter();

  return (
    <Tabs
      screenOptions={{
        header: () => (
          <LinearGradient
            colors={["rgba(26, 26, 26, 0.95)", "rgba(26, 26, 26, 0.85)"]}
            start={[0, 0]}
            end={[1, 1]}
            style={{
              paddingTop: insets.top + 16,
              paddingBottom: 12,
              paddingHorizontal: 20,
              borderBottomWidth: 1,
              borderColor: "rgba(212, 175, 55, 0.2)",
            }}
          >
            <XStack items="center" justify="space-between">
              <XStack items="center" gap="$3">
                <YStack
                  width={40}
                  height={40}
                  style={{ borderRadius: 20 }}
                  bg="rgba(212, 175, 55, 0.1)"
                  justify="center"
                  items="center"
                  borderWidth={1.5}
                  borderColor="#D4AF37"
                >
                  <Image
                    source={require("../../assets/images/dotvestlogo.jpg")}
                    width={24}
                    height={24}
                    borderRadius={12}
                  />
                </YStack>

                <Text fontSize={18} fontWeight="700" color="#D4AF37">
                  Dotvest
                </Text>
              </XStack>

              <YStack
               width={36}
                height={36}
                style={{ borderRadius: 5  }}
                bg="#D4AF37"
                borderColor="#B7950B"
                borderWidth={2}
                justify="center"
                items="center"
                shadowColor="#D4AF37"
                shadowOffset={{ width: 0, height: 0 }}
                shadowRadius={20}
                shadowOpacity={0.3}
                onPress={() => router.push("/profile")}
              >
                <Text fontSize={16} fontWeight="300"  color="#000">
                  A
                </Text>
              </YStack>
            </XStack>
          </LinearGradient>
        ),
        tabBarActiveTintColor: theme.primary?.val,
        tabBarInactiveTintColor: "rgba(255, 255, 255, 0.7)",
        tabBarStyle: {
          backgroundColor: theme.background?.val,
          borderTopWidth: 1,
          borderTopColor: "rgba(212, 175, 55, 0.3)",
          position: "absolute",

          left: 0,
          right: 0,
          elevation: 0,
          paddingBottom: 0,
        },

        tabBarShowLabel: true,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
          tabBarIcon: ({ color }) => (
            <Circle
              size={36}
              bg={
                color === theme.primary?.val
                  ? "rgba(212, 175, 55, 0.1)"
                  : "transparent"
              }
              justify="center"
              items="center"
            >
              <Home size={20} />
            </Circle>
          ),
        }}
      />

      <Tabs.Screen
        name="markets"
        options={{
          title: "Markets",
          tabBarIcon: ({ color }) => (
            <Circle
              size={20}
              bg={
                color === theme.primary?.val
                  ? "rgba(212, 175, 55, 0.1)"
                  : "transparent"
              }
              justify="center"
              items="center"
            >
              <Banknote size={20} />
            </Circle>
          ),
        }}
      />
      <Tabs.Screen
        name="trade"
        options={{
          title: "Trade",
          tabBarIcon: ({ color }) => (
            <Circle
              size={20}
              bg={
                color === theme.primary?.val
                  ? "rgba(212, 175, 55, 0.1)"
                  : "transparent"
              }
              justify="center"
              items="center"
            >
              <LineChart size={20} />
            </Circle>
          ),
        }}
      />
      <Tabs.Screen
        name="earn"
        options={{
          title: "Earn",
          tabBarIcon: ({ color }) => (
            <Circle
              size={20}
              bg={
                color === theme.primary?.val
                  ? "rgba(212, 175, 55, 0.1)"
                  : "transparent"
              }
              justify="center"
              items="center"
            >
              <HandCoins size={20} />
            </Circle>
          ),
        }}
      />
      <Tabs.Screen
        name="assets"
        options={{
          title: "Assets",
          tabBarIcon: ({ color }) => (
            <Circle
              size={20}
              bg={
                color === theme.primary?.val
                  ? "rgba(212, 175, 55, 0.1)"
                  : "transparent"
              }
              justify="center"
              items="center"
            >
              <Wallet size={20} />
            </Circle>
          ),
        }}
      />
    </Tabs>
  );
}
