import { YStack, Text } from "tamagui";

export default function TestMarkets() {
  console.log("✅ TEST MARKETS SCREEN DISPLAYING");
  return (
    <YStack flex={1} bg="#000" justify="center" items="center">
      <Text color="#D4AF37" fontSize={32} fontWeight="700">
        MARKETS SCREEN
      </Text>
      <Text color="#FFF" fontSize={16} mt="$4">
        If you see this, navigation works!
      </Text>
    </YStack>
  );
}
