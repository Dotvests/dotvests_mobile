import { YStack, Text, Button, Image, XStack, ScrollView } from "tamagui";
import { useRouter } from "expo-router";
import { LinearGradient } from "expo-linear-gradient";
import { useEffect, useState } from "react";
import { mockStocks } from "commons/mockStocks";
import { Touchable, TouchableOpacity } from "react-native";

export default function Home() {
  const router = useRouter();
  const [animateCards, setAnimateCards] = useState(false);
  const [chartData, setChartData] = useState(0);

  useEffect(() => {
    setTimeout(() => setAnimateCards(true), 500);
    const interval = setInterval(() => {
      setChartData((prev) => (prev + 1) % 100);
    }, 100);
    return () => clearInterval(interval);
  }, []);

  return (
    <ScrollView bg="#000" showsVerticalScrollIndicator={false}>
      {/* Unauthenticated Header */}
      <YStack
        bg="#000"
        px="$4"
        pt="$8"
        pb="$4"
        borderBottomWidth={1}
        borderColor="rgba(212, 175, 55, 0.2)"
      >
        <XStack items="center" justify="space-between">
          <XStack items="center" gap="$2">
            <Image
              source={require("../assets/images/logotsp.png")}
              width={200}
              height={80}
              borderRadius={4}
            />
          </XStack>

          <Button
            size="$2"
            bg="transparent"
            borderWidth={1}
            borderColor="rgba(212, 175, 55, 0.3)"
            pressStyle={{ bg: "rgba(212, 175, 55, 0.1)" }}
            onPress={() => router.push("/auth/signup")}
          >
            <Text color="#D4AF37" fontSize={13}>
              Get Started
            </Text>
          </Button>
        </XStack>
      </YStack>

      <YStack p="$4" pb="$6">
        {/* Welcome Bonus Banner */}
        <LinearGradient
          colors={["rgba(212, 175, 55, 0.2)", "rgba(255, 215, 0, 0.1)"]}
          start={[0, 0]}
          end={[1, 1]}
          style={{ borderRadius: 16, marginBottom: 24 }}
        >
          <YStack
            p="$4"
            borderWidth={1}
            borderColor="rgba(212, 175, 55, 0.3)"
            style={{ borderRadius: 16 }}
          >
            <XStack items="center" gap="$3" mb="$2">
              <YStack
                width={40}
                height={40}
                bg="rgba(212, 175, 55, 0.2)"
                style={{ borderRadius: 20 }}
                justify="center"
                items="center"
              >
                <Text fontSize={20}>🎉</Text>
              </YStack>
              <YStack flex={1}>
                <Text fontSize={20} fontWeight="700" color="#D4AF37">
                  Welcome Bonus: ₦50,000
                </Text>
                <Text fontSize={14} color="rgba(255, 255, 255, 0.8)">
                  Trade Nigerian stocks with zero fees for 30 days
                </Text>
              </YStack>
            </XStack>
            <Button
              bg="rgba(212, 175, 55, 0.1)"
              borderWidth={1}
              borderColor="#D4AF37"
              pressStyle={{ bg: "rgba(212, 175, 55, 0.2)" }}
              onPress={() => router.push("/auth/signup")}
            >
              <Text color="#D4AF37" fontWeight="600">
                Claim Now
              </Text>
            </Button>
          </YStack>
        </LinearGradient>

        {/* Trading Chart Section */}
        <YStack
          bg="rgba(26, 26, 26, 0.8)"
          style={{ borderRadius: 16 }}
          p="$4"
          mb="$6"
          borderWidth={1}
          borderColor="rgba(212, 175, 55, 0.2)"
        >
          <XStack items="center" justify="space-between" mb="$3">
            <Text fontSize={18} fontWeight="600" color="#D4AF37">
              Market Overview
            </Text>
            <XStack gap="$2">
              <YStack
                width={8}
                height={8}
                bg="#00C076"
                style={{ borderRadius: 4 }}
              />
              <Text fontSize={12} color="rgba(255, 255, 255, 0.6)">
                Live
              </Text>
            </XStack>
          </XStack>

          {/* Mock Chart Area */}
          <YStack
            height={200}
            justify="center"
            items="center"
            bg="rgba(0, 0, 0, 0.3)"
            style={{ borderRadius: 12 }}
            mb="$3"
          >
            <LinearGradient
              colors={["rgba(212, 175, 55, 0.1)", "rgba(212, 175, 55, 0.05)"]}
              start={[0, 0]}
              end={[0, 1]}
              style={{
                width: "100%",
                height: "100%",
                borderRadius: 12,
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <Text color="#D4AF37" fontSize={16} fontWeight="600" mb="$2">
                📈 Live Trading Chart
              </Text>
              <Text color="rgba(255, 255, 255, 0.6)" fontSize={12}>
                Real-time market data visualization
              </Text>
              {/* Animated pulse effect */}
              <YStack
                position="absolute"
                b={20}
                l={20}
                width={60}
                height={2}
                bg="#00C076"
                animation="bouncy"
                enterStyle={{ width: 0 }}
                style={{
                  animationDuration: "2000ms",
                  animationIterationCount: "infinite",
                  width: `${chartData}%`,
                  borderRadius: 1,
                }}
              />
            </LinearGradient>
          </YStack>

          {/* Market Stats */}
          <XStack gap="$3">
            <YStack flex={1} items="center" p="$2">
              <Text fontSize={12} color="rgba(255, 255, 255, 0.6)">
                NGX Index
              </Text>
              <Text fontSize={16} fontWeight="600" color="#00C076">
                71,419.33
              </Text>
              <Text fontSize={10} color="#00C076">
                +2.45%
              </Text>
            </YStack>
            <YStack flex={1} items="center" p="$2">
              <Text fontSize={12} color="rgba(255, 255, 255, 0.6)">
                Volume
              </Text>
              <Text fontSize={16} fontWeight="600" color="#FFF">
                1.2B
              </Text>
              <Text fontSize={10} color="rgba(255, 255, 255, 0.6)">
                shares
              </Text>
            </YStack>
            <YStack flex={1} items="center" p="$2">
              <Text fontSize={12} color="rgba(255, 255, 255, 0.6)">
                Market Cap
              </Text>
              <Text fontSize={16} fontWeight="600" color="#FFF">
                ₦28.7T
              </Text>
              <Text fontSize={10} color="#D4AF37">
                +1.8%
              </Text>
            </YStack>
          </XStack>
        </YStack>

        {/* Stocks List */}
        <YStack>
          <XStack items="center" justify="space-between" mb="$4">
            <Text fontSize={20} fontWeight="600" color="#D4AF37">
              Top Stocks
            </Text>
            <Button
              size="$2"
              bg="transparent"
              borderWidth={1}
              borderColor="rgba(212, 175, 55, 0.3)"
              pressStyle={{ bg: "rgba(212, 175, 55, 0.1)" }}
            >
              <TouchableOpacity onPress={() => router.push("/auth/signup")}>
                <Text color="#D4AF37" fontSize={12}>
                  View All
                </Text>
              </TouchableOpacity>
            </Button>
          </XStack>

          {mockStocks.map((stock, i) => (
            <YStack
              key={i}
              animation={animateCards ? "bouncy" : undefined}
              enterStyle={{ opacity: 0, x: -50 }}
              style={{
                animationDelay: `${i * 150}ms`,
                animationDuration: "600ms",
              }}
            >
              <LinearGradient
                colors={["rgba(26, 26, 26, 0.8)", "rgba(26, 26, 26, 0.4)"]}
                start={[0, 0]}
                end={[1, 1]}
                style={{ borderRadius: 12, marginBottom: 12 }}
              >
                <YStack
                  p="$4"
                  borderWidth={1}
                  borderColor="rgba(212, 175, 55, 0.1)"
                  style={{ borderRadius: 12 }}
                  pressStyle={{ bg: "rgba(212, 175, 55, 0.05)" }}
                >
                  <XStack items="center" gap="$3">
                    <YStack
                      width={48}
                      height={48}
                      bg="rgba(212, 175, 55, 0.1)"
                      style={{ borderRadius: 24 }}
                      justify="center"
                      items="center"
                      borderWidth={1}
                      borderColor="rgba(212, 175, 55, 0.3)"
                    >
                      <Image
                        source={stock.logo}
                        width={32}
                        height={32}
                        borderRadius={16}
                      />
                    </YStack>

                    <YStack flex={1}>
                      <Text fontSize={16} fontWeight="600" color="#FFF">
                        {stock.name}
                      </Text>
                      <Text fontSize={12} color="rgba(255, 255, 255, 0.6)">
                        Vol: {stock.volume} • Cap: {stock.marketCap}
                      </Text>
                    </YStack>

                    <YStack items="flex-end">
                      <Text fontSize={18} fontWeight="700" color="#FFF">
                        ₦{stock.price.toLocaleString()}
                      </Text>
                      <XStack items="center" gap="$1">
                        <Text
                          fontSize={14}
                          color={stock.trend === "up" ? "#00C076" : "#FF6838"}
                          fontWeight="600"
                        >
                          {stock.trend === "up" ? "↗" : "↘"}
                        </Text>
                        <Text
                          fontSize={14}
                          color={stock.trend === "up" ? "#00C076" : "#FF6838"}
                          fontWeight="600"
                        >
                          {stock.change}
                        </Text>
                      </XStack>
                    </YStack>
                  </XStack>
                </YStack>
              </LinearGradient>
            </YStack>
          ))}
        </YStack>

        {/* CTA Button */}
        <LinearGradient
          colors={["#D4AF37", "#FFD700", "#D4AF37"]}
          start={[0, 0]}
          end={[1, 0]}
          style={{ borderRadius: 16, marginTop: 24 }}
        >
          <Button
            bg="transparent"
            height={56}
            pressStyle={{ scale: 0.98 }}
            onPress={() => router.push("/auth/login")}
          >
            <TouchableOpacity onPress={() => router.push("/auth/login")}>
              <XStack items="center" gap="$2">
                <Text color="#000" fontSize={18} fontWeight="700">
                  Start Trading Now
                </Text>
                <Text color="#000" fontSize={18}>
                  🚀
                </Text>
              </XStack>
            </TouchableOpacity>
          </Button>
        </LinearGradient>
      </YStack>
    </ScrollView>
  );
}
