import { YStack, Text, XStack, Image, ScrollView } from "tamagui";
import { useRouter } from "expo-router";
import { useTheme } from "tamagui";
import { LinearGradient } from "expo-linear-gradient";
import { StatusBar } from "expo-status-bar";
import { useState, useEffect } from "react";
import { Slot } from "expo-router";

export default function AuthLayout() {
  
  const [animateElements, setAnimateElements] = useState(false);

  useEffect(() => {
    setTimeout(() => setAnimateElements(true), 300);
  }, []);

  return (
    <YStack flex={1} bg="#000" position="relative">
      <StatusBar style="light" backgroundColor="#000" />

      {/* Animated Background */}
      <YStack position="absolute" t={0} l={0} width="100%" height="100%" z={1}>
        <LinearGradient
          colors={[
            "rgba(212, 175, 55, 0.08)",
            "rgba(0, 0, 0, 0.95)",
            "rgba(212, 175, 55, 0.05)",
            "rgba(0, 0, 0, 1)",
          ]}
          start={[0, 0]}
          end={[1, 1]}
          style={{ flex: 1 }}
        />

        {/* Floating orbs */}
        {/* Floating orbs */}
        <YStack
          position="absolute"
          t="20%"
          l="10%"
          width={120}
          height={120}
          bg="rgba(212, 175, 55, 0.03)"
          animation={animateElements ? "bouncy" : undefined}
          enterStyle={{ opacity: 0, scale: 0.8 }}
          style={{
            animationDuration: "8000ms",
            animationIterationCount: "infinite",
            animationDirection: "alternate",
            borderRadius: 60,
          }}
        />

        <YStack
          position="absolute"
          t="60%"
          r="15%"
          width={80}
          height={80}
          bg="rgba(212, 175, 55, 0.05)"
          animation={animateElements ? "bouncy" : undefined}
          enterStyle={{ opacity: 0, scale: 0.6 }}
          style={{
            animationDuration: "6000ms",
            animationIterationCount: "infinite",
            animationDirection: "alternate-reverse",
            borderRadius: 40,
          }}
        />
      </YStack>

      {/* Header */}
      <YStack
        z={10}
        pt="$8"
        pb="$4"
        px="$4"
        animation={animateElements ? "bouncy" : undefined}
        enterStyle={{ opacity: 0, y: -30 }}
        style={{ animationDuration: "800ms" }}
      >
        <LinearGradient
          colors={["rgba(26, 26, 26, 0.9)", "rgba(26, 26, 26, 0.7)"]}
          start={[0, 0]}
          end={[1, 1]}
          style={{ borderRadius: 16, padding: 20 }}
        >
          <XStack items="center" gap="$3">
            <YStack
              width={50}
              height={50}
              bg="rgba(212, 175, 55, 0.1)"
              style={{ borderRadius: 25 }}
              justify="center"
              items="center"
              borderWidth={2}
              borderColor="#D4AF37"
              shadowColor="#D4AF37"
              shadowOffset={{ width: 0, height: 0 }}
              shadowRadius={15}
              shadowOpacity={0.3}
            >
              <Image
                source={require("../../assets/images/dotvestlogo.jpg")}
                width={32}
                height={32}
                borderRadius={16}
              />
            </YStack>
            <YStack flex={1}>
              <Text
                fontSize={26}
                fontWeight="800"
                color="#D4AF37"
                letterSpacing={1.5}
              >
                DOTVEST
              </Text>
              <Text
                fontSize={13}
                color="rgba(255, 255, 255, 0.7)"
                letterSpacing={0.5}
              >
                Decentralized Nigerian Stock Exchange
              </Text>
            </YStack>
          </XStack>
        </LinearGradient>
      </YStack>

      {/* Scrollable Content */}
      <ScrollView flex={1} z={10} showsVerticalScrollIndicator={false}>
        <Slot />
      </ScrollView>

      {/* Footer */}
      <YStack
        z={10}
        b={10}
        p="$4"
        animation={animateElements ? "bouncy" : undefined}
        enterStyle={{ opacity: 0, y: 30 }}
        style={{
          animationDuration: "800ms",
          animationDelay: "400ms",
        }}
      >
        <Text
          fontSize={12}
          color="rgba(255, 255, 255, 0.5)"
          style={{ textAlign: "center" }}
          letterSpacing={0.5}
        >
          Powered by blockchain technology • Secured by smart contracts
        </Text>
        <XStack justify="center" gap="$2" mt="$2">
          <YStack
            width={4}
            height={4}
            bg="rgba(212, 175, 55, 0.6)"
            style={{ borderRadius: 2 }}
          />
          <YStack
            width={4}
            height={4}
            bg="rgba(212, 175, 55, 0.4)"
            style={{ borderRadius: 2 }}
          />
          <YStack
            width={4}
            height={4}
            bg="rgba(212, 175, 55, 0.6)"
            style={{ borderRadius: 2 }}
          />
        </XStack>
      </YStack>
    </YStack>
  );
}
