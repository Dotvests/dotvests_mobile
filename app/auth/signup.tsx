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

export default function Signup() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    confirmPassword: "",
    referralCode: "",
    firstName: "",
    lastName: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [acceptTerms, setAcceptTerms] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [animateForm, setAnimateForm] = useState(false);
  const [focusedInput, setFocusedInput] = useState<string | null>(null);
  const [passwordStrength, setPasswordStrength] = useState(0);

  useEffect(() => {
    setTimeout(() => setAnimateForm(true), 500);
  }, []);

  useEffect(() => {
    // Calculate password strength
    const password = formData.password;
    let strength = 0;
    if (password.length >= 8) strength += 1;
    if (/[A-Z]/.test(password)) strength += 1;
    if (/[a-z]/.test(password)) strength += 1;
    if (/[0-9]/.test(password)) strength += 1;
    if (/[^A-Za-z0-9]/.test(password)) strength += 1;
    setPasswordStrength(strength);
  }, [formData.password]);

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async () => {
    if (
      !formData.email ||
      !formData.password ||
      !formData.confirmPassword ||
      !acceptTerms
    )
      return;
    if (formData.password !== formData.confirmPassword) return;

    setIsLoading(true);

    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      router.push("/(tabs)");
    }, 2000);
  };

  const isFormValid = () => {
    return (
      formData.email &&
      formData.password &&
      formData.confirmPassword &&
      formData.password === formData.confirmPassword &&
      passwordStrength >= 3 &&
      acceptTerms
    );
  };

  const getPasswordStrengthColor = () => {
    if (passwordStrength <= 2) return "#FF6838";
    if (passwordStrength <= 3) return "#FFB800";
    return "#00C076";
  };

  const getPasswordStrengthText = () => {
    if (passwordStrength <= 2) return "Weak";
    if (passwordStrength <= 3) return "Medium";
    return "Strong";
  };

  return (
    <YStack flex={1} bg="#000">
      <StatusBar style="light" backgroundColor="#000" />

      <ScrollView flex={1} showsVerticalScrollIndicator={false}>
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
                <YStack items="center" mb="$6">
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
                    Create Account
                  </Text>
                  <Text
                    fontSize={14}
                    color="rgba(255, 255, 255, 0.6)"
                    style={{ textAlign: "center" }}
                    mt="$1"
                  >
                    Join thousands of traders
                  </Text>
                </YStack>

                {/* Tab Navigation */}
                <XStack
                  mb="$6"
                  bg="rgba(212, 175, 55, 0.05)"
                  style={{ borderRadius: 12 }}
                  p="$1"
                >
                  <Button
                    flex={1}
                    bg="transparent"
                    pressStyle={{ bg: "rgba(212, 175, 55, 0.1)" }}
                    onPress={() => router.push("/auth/login")}
                    style={{ borderRadius: 10 }}
                  >
                    <Text
                      fontWeight="600"
                      color="rgba(255, 255, 255, 0.7)"
                      fontSize={16}
                    >
                      Log In
                    </Text>
                  </Button>
                  <LinearGradient
                    colors={["#D4AF37", "#FFD700"]}
                    start={[0, 0]}
                    end={[1, 0]}
                    style={{ borderRadius: 10, flex: 1 }}
                  >
                    <YStack flex={1} p="$3" items="center" justify="center">
                      <Text fontWeight="700" color="#000" fontSize={16}>
                        Sign Up
                      </Text>
                    </YStack>
                  </LinearGradient>
                </XStack>

                {/* Form */}
                <YStack gap="$4">
                  {/* Name Fields */}
                  <XStack gap="$3">
                    <YStack flex={1}>
                      <Text
                        fontSize={14}
                        color="rgba(255, 255, 255, 0.8)"
                        mb="$2"
                        fontWeight="600"
                      >
                        First Name
                      </Text>
                      <YStack
                        borderWidth={2}
                        borderColor={
                          focusedInput === "firstName"
                            ? "#D4AF37"
                            : "rgba(212, 175, 55, 0.3)"
                        }
                        style={{ borderRadius: 12 }}
                        bg="rgba(26, 26, 26, 0.8)"
                        shadowColor={
                          focusedInput === "firstName"
                            ? "#D4AF37"
                            : "transparent"
                        }
                        shadowOffset={{ width: 0, height: 0 }}
                        shadowRadius={10}
                        shadowOpacity={0.3}
                      >
                        <Input
                          value={formData.firstName}
                          onChangeText={(value) =>
                            handleInputChange("firstName", value)
                          }
                          placeholder="John"
                          placeholderTextColor="rgba(255, 255, 255, 0.4)"
                          bg="transparent"
                          borderWidth={0}
                          p="$2"
                          color="#FFF"
                          fontSize={16}
                          onFocus={() => setFocusedInput("firstName")}
                          onBlur={() => setFocusedInput(null)}
                        />
                      </YStack>
                    </YStack>

                    <YStack flex={1}>
                      <Text
                        fontSize={14}
                        color="rgba(255, 255, 255, 0.8)"
                        mb="$2"
                        fontWeight="600"
                      >
                        Last Name
                      </Text>
                      <YStack
                        borderWidth={2}
                        borderColor={
                          focusedInput === "lastName"
                            ? "#D4AF37"
                            : "rgba(212, 175, 55, 0.3)"
                        }
                        style={{ borderRadius: 12 }}
                        bg="rgba(26, 26, 26, 0.8)"
                        shadowColor={
                          focusedInput === "lastName"
                            ? "#D4AF37"
                            : "transparent"
                        }
                        shadowOffset={{ width: 0, height: 0 }}
                        shadowRadius={10}
                        shadowOpacity={0.3}
                      >
                        <Input
                          value={formData.lastName}
                          onChangeText={(value) =>
                            handleInputChange("lastName", value)
                          }
                          placeholder="Doe"
                          placeholderTextColor="rgba(255, 255, 255, 0.4)"
                          bg="transparent"
                          borderWidth={0}
                          p="$2"
                          color="#FFF"
                          fontSize={16}
                          onFocus={() => setFocusedInput("lastName")}
                          onBlur={() => setFocusedInput(null)}
                        />
                      </YStack>
                    </YStack>
                  </XStack>

                  {/* Email */}
                  <YStack>
                    <Text
                      fontSize={14}
                      color="rgba(255, 255, 255, 0.8)"
                      mb="$2"
                      fontWeight="600"
                    >
                      Email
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
                    >
                      <Input
                        value={formData.email}
                        onChangeText={(value) =>
                          handleInputChange("email", value)
                        }
                        placeholder="you@example.com"
                        placeholderTextColor="rgba(255, 255, 255, 0.4)"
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

                  {/* Password */}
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
                    >
                      <Input
                        value={formData.password}
                        onChangeText={(value) =>
                          handleInputChange("password", value)
                        }
                        placeholder="Enter password"
                        placeholderTextColor="rgba(255, 255, 255, 0.4)"
                        bg="transparent"
                        secureTextEntry={!showPassword}
                        borderWidth={0}
                        p="$2"
                        color="#FFF"
                        fontSize={16}
                        onFocus={() => setFocusedInput("password")}
                        onBlur={() => setFocusedInput(null)}
                      />
                    </YStack>
                    <Text
                      mt="$2"
                      color={getPasswordStrengthColor()}
                      fontSize={13}
                      fontWeight="600"
                    >
                      Password Strength: {getPasswordStrengthText()}
                    </Text>
                  </YStack>

                  {/* Confirm Password */}
                  <YStack>
                    <Text
                      fontSize={14}
                      color="rgba(255, 255, 255, 0.8)"
                      mb="$2"
                      fontWeight="600"
                    >
                      Confirm Password
                    </Text>
                    <YStack
                      borderWidth={2}
                      borderColor={
                        focusedInput === "confirmPassword"
                          ? "#D4AF37"
                          : "rgba(212, 175, 55, 0.3)"
                      }
                      style={{ borderRadius: 12 }}
                      bg="rgba(26, 26, 26, 0.8)"
                    >
                      <Input
                        value={formData.confirmPassword}
                        onChangeText={(value) =>
                          handleInputChange("confirmPassword", value)
                        }
                        placeholder="Repeat password"
                        placeholderTextColor="rgba(255, 255, 255, 0.4)"
                        bg="transparent"
                        secureTextEntry={!showPassword}
                        borderWidth={0}
                        p="$2"
                        color="#FFF"
                        fontSize={16}
                        onFocus={() => setFocusedInput("confirmPassword")}
                        onBlur={() => setFocusedInput(null)}
                      />
                    </YStack>
                  </YStack>

                  {/* Referral Code */}
                  <YStack>
                    <Text
                      fontSize={14}
                      color="rgba(255, 255, 255, 0.8)"
                      mb="$2"
                      fontWeight="600"
                    >
                      Referral Code (optional)
                    </Text>
                    <YStack
                      borderWidth={2}
                      borderColor={
                        focusedInput === "referralCode"
                          ? "#D4AF37"
                          : "rgba(212, 175, 55, 0.3)"
                      }
                      style={{ borderRadius: 12 }}
                      bg="rgba(26, 26, 26, 0.8)"
                    >
                      <Input
                        value={formData.referralCode}
                        onChangeText={(value) =>
                          handleInputChange("referralCode", value)
                        }
                        placeholder="e.g. DOT2025"
                        placeholderTextColor="rgba(255, 255, 255, 0.4)"
                        bg="transparent"
                        borderWidth={0}
                        p="$2"
                        color="#FFF"
                        fontSize={16}
                        onFocus={() => setFocusedInput("referralCode")}
                        onBlur={() => setFocusedInput(null)}
                      />
                    </YStack>
                  </YStack>

                  {/* Accept Terms */}
                  <XStack
                    items="center"
                    gap="$2"
                    onPress={() => setAcceptTerms(!acceptTerms)}
                    paddingVertical="$2"
                    paddingHorizontal="$2"
                    borderRadius={8}
                    bg="rgba(212, 175, 55, 0.05)"
                    hoverStyle={{ bg: "rgba(212, 175, 55, 0.1)" }}
                    pressStyle={{ bg: "rgba(212, 175, 55, 0.15)" }}
                    cursor="pointer"
                  >
                    <Checkbox
                      size="$3"
                      checked={acceptTerms}
                      onCheckedChange={() => setAcceptTerms(!acceptTerms)}
                      disabled={false}
                    />
                    <Text color="rgba(255,255,255,0.7)" fontSize={13} flex={1}>
                      I agree to the Terms & Conditions
                    </Text>
                  </XStack>

                  {/* Validation Feedback */}
                  {!isFormValid() && (
                    <Text fontSize={12} color="rgba(255, 107, 56, 0.8)" fontWeight="500">
                      {!formData.email ? "Email is required • " : ""}
                      {!formData.password ? "Password is required • " : ""}
                      {!formData.confirmPassword ? "Confirm password • " : ""}
                      {formData.password !== formData.confirmPassword && formData.password && formData.confirmPassword ? "Passwords don't match • " : ""}
                      {passwordStrength < 3 ? "Password too weak • " : ""}
                      {!acceptTerms ? "Accept terms" : ""}
                    </Text>
                  )}

                  {/* Submit Button */}
                  <Button
                    onPress={handleSubmit}
                    disabled={!isFormValid() || isLoading}
                    size="$4"
                    width="100%"
                    borderRadius={10}
                    borderWidth={0}
                    opacity={!isFormValid() || isLoading ? 0.5 : 1}
                    bg={!isFormValid() || isLoading ? "rgba(212, 175, 55, 0.5)" : "#D4AF37"}
                    color="#000"
                    fontWeight="700"
                    fontSize={16}
                    pressStyle={{
                      bg: isFormValid() && !isLoading ? "#FFD700" : undefined,
                      scale: isFormValid() && !isLoading ? 0.98 : 1,
                    }}
                  >
                    {isLoading ? "Creating account..." : "Create Account"}
                  </Button>

                  {/* Social Buttons */}
                  {/* <YStack mt="$4" gap="$2">
                    <Text
                      style={{ textAlign: "center" }}
                      color="rgba(255,255,255,0.6)"
                    >
                      Or sign up with
                    </Text>
                    <XStack justify="center" gap="$2">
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
                    </XStack>
                  </YStack> */}
                </YStack>
                <Text
                  fontSize={14}
                  color="rgba(255, 255, 255, 0.6)"
                  style={{ textAlign: "center" }}
                  mt="$6"
                >
                  Have an account?{" "}
                  <Text
                    color="#D4AF37"
                    fontWeight="600"
                    onPress={() => router.push("/auth/signup")}
                  >
                    Sign in here
                  </Text>
                </Text>
              </YStack>
            </LinearGradient>
          </YStack>
        </YStack>
      </ScrollView>
    </YStack>
  );
}
