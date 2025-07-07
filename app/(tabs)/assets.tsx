import { YStack, Text, ScrollView, XStack, Image } from 'tamagui';
import { useTheme } from 'tamagui';
import { useRouter } from 'expo-router';
import { useBalance } from "app/context/balance-context";

export default function Assets() {
  const theme = useTheme();
  const router = useRouter();
  const { balance } = useBalance();

  const holdings = [
    { icon: '🏢', name: 'Stocks', amount: 755000, color: '#D4AF37' },
    { icon: '📡', name: 'Bonds', amount: 250000, color: '#C084FC' },
    { icon: '🌐', name: 'Crypto', amount: 150000, color: '#4ADE80' },
    { icon: '💱', name: 'Forex', amount: 90680.75, color: '#F87171' },
  ];

  return (
 <YStack flex={1} bg={theme.background} pb={100}>
      <ScrollView showsVerticalScrollIndicator={false}>
      <YStack p="$3">
        {/* Header Title */}
        <XStack justify="space-between" mb="$4">
          <Text fontSize={24} fontWeight="700" color="#D4AF37">
            Assets
          </Text>
          <Text fontSize={20} color="#D4AF37" 
          // onPress={() => router.push('/add-asset')}
          >
            ➕
          </Text>
        </XStack>

        {/* Portfolio Summary */}
        <YStack
          bg={theme.card}
          style={{ borderRadius : 12 }}
          p="$4"
          borderWidth={1}
          borderColor="rgba(212, 175, 55, 0.3)"
          mb="$4"
        >
          <Text fontSize={16} color="#999" mb="$2">
            Total Portfolio Value
          </Text>
          <Text fontSize={32} fontWeight="700" color="#FFF">
            ₦{balance.toLocaleString(undefined, { minimumFractionDigits: 2 })}
          </Text>
        </YStack>

        {/* Placeholder for a portfolio chart */}
        <YStack
          height={200}
          bg="#121212"
          style={{ borderRadius : 12 }}
          borderWidth={1}
          borderColor="rgba(212, 175, 55, 0.3)"
          justify="center"
          items="center"
          mb="$4"
        >
          <Text color="#D4AF37" fontWeight="600">
            Portfolio Distribution Chart (Coming Soon)
          </Text>
        </YStack>

        {/* Asset Holdings */}
        <Text fontSize={18} fontWeight="600" color="#FFF" mb="$3">
          My Holdings
        </Text>

        <YStack gap="$3">
          {holdings.map((asset, i) => (
            <XStack
              key={i}
              bg={theme.card}
              style={{ borderRadius : 10 }}
              borderWidth={1}
              borderColor="rgba(212, 175, 55, 0.15)"
              p="$3"
              items="center"
              justify="space-between"
            >
              <XStack gap="$3" items="center">
                <YStack
                  width={40}
                  height={40}
                  style={{ borderRadius : 20, backgroundColor: asset.color }}
                  justify="center"
                  items="center"
                >
                  <Text fontSize={20}>{asset.icon}</Text>
                </YStack>
                <Text fontSize={16} fontWeight="600" color="#FFF">
                  {asset.name}
                </Text>
              </XStack>

              <Text fontSize={16} fontWeight="600" color="#D4AF37">
                ₦{asset.amount.toLocaleString(undefined, { minimumFractionDigits: 2 })}
              </Text>
            </XStack>
          ))}
        </YStack>
      </YStack>
      </ScrollView>
    </YStack>
  );
}
