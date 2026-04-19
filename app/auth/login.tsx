import {
  YStack,
  Text,
  XStack,
  Input,
  Button,
  Image,
  Checkbox,
  ScrollView,
} from "tamagui";
import { useState, useEffect, JSX } from "react";
import { useRouter } from "expo-router";
import { LinearGradient } from "expo-linear-gradient";
import { StatusBar } from "expo-status-bar";
import { Chrome, Apple, Twitter } from "@tamagui/lucide-icons";
import { authService } from "../api/services/authService";
import { useAuthStore } from "../store";

const socialButtons: {
  icon: JSX.Element;
  label: string;
  color: string;
}[] = [
  {
    icon: <Chrome size={16} color="#fff" />,
    label: "Google",
    color: "#4285F4",
  },
  {
    icon: <Apple size={16} color="#fff" />,
    label: "Apple",
    color: "#000000",
  },
  {
    icon: <Twitter size={16} color="#fff" />,
    label: "Twitter",
    color: "#1DA1F2",
  },
];

export default function Login() {
  const router = useRouter();
  const { setToken, setUser } = useAuthStore();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [animateForm, setAnimateForm] = useState(false);
  const [focusedInput, setFocusedInput] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setTimeout(() => setAnimateForm(true), 500);
  }, []);

  const handleSubmit = async () => {
    if (!email || !password) return;

    setIsLoading(true);
    setError(null);

    try {
      const response = await authService.login({
        email,
        password,
      });

      if (response.token && response.user) {
        setToken(response.token);
        setUser(response.user);
        router.push("/(tabs)");
      }
    } catch (err: any) {
      setError(err?.message || "Login failed. Please try again.");
      setIsLoading(false);
    }
  };

 

  return (
    <YStack flex={1} bg="#000">
      <StatusBar style="light"  />

      <ScrollView showsVerticalScrollIndicator={false}>
        <YStack flex={1} justify="center" items="center" p="$4" pt="$8">
          {/* Main Card */}
          <YStack
            width="100%"
            maxW={400}
            animation={animateForm ? "bouncy" : undefined}
            enterStyle={{ opacity: 0, scale: 0.9, y: 30 }}
            style={{ animationDuration: "800ms" }}
          >
            <LinearGradient
              colors={["rgba(26, 26, 26, 0.95)", "rgba(26, 26, 26, 0.85)"]}
              start={[0, 0]}
              end={[1, 1]}
              style={{ borderRadius: 20, padding: 1 }}
            >
              <YStack
                bg="rgba(0, 0, 0, 0.8)"
                style={{ borderRadius: 19 }}
                p="$6"
                borderWidth={1}
                borderColor="rgba(212, 175, 55, 0.3)"
                shadowColor="rgba(212, 175, 55, 0.2)"
                shadowOffset={{ width: 0, height: 20 }}
                shadowRadius={40}
                shadowOpacity={0.3}
              >
                {/* Header */}
                <YStack items="center" mb="$8">
                  <YStack
                    width={60}
                    height={60}
                    bg="rgba(212, 175, 55, 0.1)"
                    style={{ borderRadius: 30 }}
                    justify="center"
                    items="center"
                    borderWidth={2}
                    borderColor="#D4AF37"
                    shadowColor="#D4AF37"
                    shadowOffset={{ width: 0, height: 0 }}
                    shadowRadius={20}
                    shadowOpacity={0.5}
                    mb="$3"
                  >
                    <Image
                      source={require("../../assets/images/icon.png")}
                      width={60}
                      height={60}
                      borderRadius={18}
                    />
                  </YStack>
                  <Text
                    fontSize={28}
                    fontWeight="800"
                    color="#D4AF37"
                    letterSpacing={1.5}
                  >
                    Welcome Back
                  </Text>
                  <Text
                    fontSize={14}
                    color="rgba(255, 255, 255, 0.6)"
                    style={{ textAlign: "center" }}
                    mt="$1"
                  >
                    Sign in to continue trading
                  </Text>
                </YStack>

                {/* Tab Navigation */}
                <XStack
                  mb="$6"
                  bg="rgba(212, 175, 55, 0.05)"
                  style={{ borderRadius: 12 }}
                  p="$1"
                >
                  <LinearGradient
                    colors={["#D4AF37", "#FFD700"]}
                    start={[0, 0]}
                    end={[1, 0]}
                    style={{ borderRadius: 10, flex: 1 }}
                  >
                    <YStack flex={1} p="$3" items="center" justify="center">
                      <Text fontWeight="700" color="#000" fontSize={16}>
                        Log In
                      </Text>
                    </YStack>
                  </LinearGradient>
                  <Button
                    flex={1}
                    bg="transparent"
                    style={{ borderRadius: 10, flex: 1 }}
                    pressStyle={{ bg: "rgba(212, 175, 55, 0.1)" }}
                    onPress={() => router.push("/auth/signup")}
                  >
                    <Text
                      fontWeight="600"
                      color="rgba(255, 255, 255, 0.7)"
                      fontSize={16}
                    >
                      Sign Up
                    </Text>
                  </Button>
                </XStack>

                {/* Form */}
                <YStack gap="$4">
                  {/* Email Input */}
                  <YStack>
                    <Text
                      fontSize={14}
                      color="rgba(255, 255, 255, 0.8)"
                      mb="$2"
                      fontWeight="600"
                    >
                      Email Address
                    </Text>
                    <YStack
                      borderWidth={2}
                      borderColor={
                        focusedInput === "email"
                          ? "#D4AF37"
                          : "rgba(212, 175, 55, 0.3)"
                      }
                      style={{ borderRadius: 12 }}
                      bg="rgba(26, 26, 26, 0.8)"
                      shadowColor={
                        focusedInput === "email" ? "#D4AF37" : "transparent"
                      }
                      shadowOffset={{ width: 0, height: 0 }}
                      shadowRadius={10}
                      shadowOpacity={0.3}
                      animation="bouncy"
                      enterStyle={{ borderColor: "rgba(212, 175, 55, 0.3)" }}
                    >
                      <Input
                        value={email}
                        onChangeText={setEmail}
                        placeholder="Enter your email"
                        placeholderTextColor="rgba(255, 255, 255, 0.4)"
                        autoCapitalize="none"
                        keyboardType="email-address"
                        bg="transparent"
                        borderWidth={0}
                        p="$2"
                        color="#FFF"
                        fontSize={16}
                        onFocus={() => setFocusedInput("email")}
                        onBlur={() => setFocusedInput(null)}
                      />
                    </YStack>
                  </YStack>

                  {/* Password Input */}
                  <YStack>
                    <Text
                      fontSize={14}
                      color="rgba(255, 255, 255, 0.8)"
                      mb="$2"
                      fontWeight="600"
                    >
                      Password
                    </Text>
                    <YStack
                      borderWidth={2}
                      borderColor={
                        focusedInput === "password"
                          ? "#D4AF37"
                          : "rgba(212, 175, 55, 0.3)"
                      }
                      style={{ borderRadius: 12 }}
                      bg="rgba(26, 26, 26, 0.8)"
                      shadowColor={
                        focusedInput === "password" ? "#D4AF37" : "transparent"
                      }
                      shadowOffset={{ width: 0, height: 0 }}
                      shadowRadius={10}
                      shadowOpacity={0.3}
                      animation="bouncy"
                      enterStyle={{ borderColor: "rgba(212, 175, 55, 0.3)" }}
                    >
                      <XStack items="center">
                        <Input
                          value={password}
                          onChangeText={setPassword}
                          placeholder="Enter your password"
                          placeholderTextColor="rgba(255, 255, 255, 0.4)"
                          secureTextEntry={!showPassword}
                          bg="transparent"
                          borderWidth={0}
                          p="$2"
                          color="#FFF"
                          fontSize={16}
                          flex={1}
                          onFocus={() => setFocusedInput("password")}
                          onBlur={() => setFocusedInput(null)}
                        />
                        <Button
                          bg="transparent"
                          p="$2"
                          mr="$2"
                          onPress={() => setShowPassword(!showPassword)}
                          pressStyle={{ bg: "rgba(212, 175, 55, 0.1)" }}
                        >
                          <Text fontSize={18}>
                            {showPassword ? "🙈" : "👁️"}
                          </Text>
                        </Button>
                      </XStack>
                    </YStack>
                  </YStack>

                  {/* Remember Me & Forgot Password */}
                  <XStack justify="space-between" items="center" mt="$2">
                    <XStack items="center" gap="$3">
                      <Checkbox
                        checked={rememberMe}
                        onCheckedChange={(val) => setRememberMe(val === true)}
                        bg="rgba(26, 26, 26, 0.8)"
                        borderWidth={2}
                        borderColor="rgba(212, 175, 55, 0.3)"
                        size="$4"
                        style={{ borderRadius: 6 }}
                      >
                        <Checkbox.Indicator>
                          <Text color="#D4AF37" fontSize={12}>
                            ✓
                          </Text>
                        </Checkbox.Indicator>
                      </Checkbox>
                      <Text fontSize={14} color="rgba(255, 255, 255, 0.7)">
                        Remember me
                      </Text>
                    </XStack>
                    <Button
                      bg="transparent"
                      p="$2"
                      pressStyle={{ bg: "rgba(212, 175, 55, 0.1)" }}
                    >
                      <Text fontSize={14} color="#D4AF37" fontWeight="600">
                        Forgot password?
                      </Text>
                    </Button>
                  </XStack>

                  {/* Error Message */}
                  {error && (
                    <Text fontSize={12} color="rgba(255, 107, 56, 0.8)" fontWeight="500">
                      {error}
                    </Text>
                  )}

                  {/* Login Button */}
                  <LinearGradient
                    colors={["#D4AF37", "#FFD700", "#D4AF37"]}
                    start={[0, 0]}
                    end={[1, 0]}
                    style={{ borderRadius: 12, marginTop: 16 }}
                  >
                    <Button
                      bg="transparent"
                      height={56}
                      disabled={isLoading || !email || !password}
                      onPress={handleSubmit}
                      pressStyle={{ scale: 0.98 }}
                      opacity={isLoading || !email || !password ? 0.7 : 1}
                    >
                      <XStack items="center" gap="$2">
                        {isLoading ? (
                          <>
                            <Text fontSize={16}>⏳</Text>
                            <Text color="#000" fontSize={16} fontWeight="700">
                              Signing In...
                            </Text>
                          </>
                        ) : (
                          <>
                            <Text color="#000" fontSize={16} fontWeight="700">
                              Sign In
                            </Text>
                            <Text fontSize={16}>🚀</Text>
                          </>
                        )}
                      </XStack>
                    </Button>
                  </LinearGradient>

                  {/* Divider */}
                  {/* <XStack items="center" my="$6">
                    <YStack flex={1} height={1} bg="rgba(212, 175, 55, 0.3)" />
                    <Text
                      mx="$4"
                      color="rgba(255, 255, 255, 0.5)"
                      fontSize={14}
                    >
                      or continue with
                    </Text>
                    <YStack flex={1} height={1} bg="rgba(212, 175, 55, 0.3)" />
                  </XStack> */}

                  {/* Social Login */}
                  {/* <XStack justify="center" gap="$3">
                    {socialButtons.map((social, i) => (
                      <Button
                        key={i}
                        width={60}
                        height={60}
                        bg="rgba(26, 26, 26, 0.8)"
                        borderWidth={2}
                        borderColor="rgba(212, 175, 55, 0.3)"
                        justify="center"
                        items="center"
                        pressStyle={{
                          bg: "rgba(212, 175, 55, 0.1)",
                          scale: 0.95,
                          borderColor: "#D4AF37",
                        }}
                        shadowColor="rgba(212, 175, 55, 0.2)"
                        shadowOffset={{ width: 0, height: 5 }}
                        shadowRadius={15}
                        shadowOpacity={0.3}
                        animation="bouncy"
                        enterStyle={{ opacity: 0, scale: 0.8 }}
                        style={{
                          animationDelay: `${i * 100}ms`,
                          animationDuration: "600ms",
                          borderRadius: 30,
                        }}
                      >
                        <Text fontSize={24}>{social.icon}</Text>
                      </Button>
                    ))}
                  </XStack> */}

                  {/* Footer */}
                  <Text
                    fontSize={14}
                    color="rgba(255, 255, 255, 0.6)"
                    style={{ textAlign: "center" }}
                    mt="$6"
                  >
                    Don't have an account?{" "}
                    <Text
                      color="#D4AF37"
                      fontWeight="600"
                      onPress={() => router.push("/auth/signup")}
                    >
                      Sign up here
                    </Text>
                  </Text>
                </YStack>
              </YStack>
            </LinearGradient>
          </YStack>
        </YStack>
      </ScrollView>
    </YStack>
  );
}
