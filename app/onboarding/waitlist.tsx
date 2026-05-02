import { YStack, Text, Button, Input, XStack, useTheme } from 'tamagui';
import { useState } from 'react';
import { useRouter } from 'expo-router';
import { Mail, ArrowRight, CheckCircle2 } from '@tamagui/lucide-icons';
import { LinearGradient } from 'expo-linear-gradient';
import Colors from '../constants/Colors';
import Config from '../constants/Config';

export default function Waitlist() {
  const router = useRouter();
  const theme = useTheme();
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [waitlistCount, setWaitlistCount] = useState(342);

  const handleJoin = () => {
    if (email.includes('@')) {
      // Simulate API call
      setIsSubmitted(true);
      // In a real app, this would come from the backend
      setWaitlistCount(prev => prev + 1);
    }
  };

  return (
    <YStack flex={1} bg={Colors.brand.black} justify="center" p="$5">
      <LinearGradient
        colors={['rgba(212, 175, 55, 0.1)', 'transparent']}
        style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '50%' }}
      />
      
      {!isSubmitted ? (
        <YStack gap="$6" items="center">
          <YStack items="center" gap="$2">
            <Text fontSize={42} fontWeight="900" color={Colors.brand.gold} textAlign="center">
              {Config.APP_NAME}
            </Text>
            <Text fontSize={18} color="#888" textAlign="center" maxWidth={280}>
              {Config.TAGLINE}
            </Text>
          </YStack>

          <YStack width="100%" gap="$4">
            <YStack bg={Colors.brand.surface} p="$4" borderRadius="$4" borderWidth={1} borderColor="rgba(212, 175, 55, 0.2)">
              <Text color="#FFF" fontSize={16} fontWeight="600" mb="$3">
                Join the exclusive waitlist
              </Text>
              <XStack gap="$2" items="center">
                <Input
                  flex={1}
                  placeholder="Enter your email"
                  value={email}
                  onChangeText={setEmail}
                  bg="#000"
                  color="#FFF"
                  borderWidth={0}
                  focusStyle={{ borderWidth: 1, borderColor: Colors.brand.gold }}
                />
                <Button 
                  circular 
                  icon={ArrowRight} 
                  bg={Colors.brand.gold} 
                  onPress={handleJoin}
                  disabled={!email.includes('@')}
                />
              </XStack>
            </YStack>

            <Button 
              chromeless 
              onPress={() => router.push('/auth/login')}
            >
              <Text color={Colors.brand.gold} fontWeight="600">
                I already have an invite code
              </Text>
            </Button>
          </YStack>
        </YStack>
      ) : (
        <YStack gap="$6" items="center" animateOnly={['opacity', 'scale']}>
          <CheckCircle2 size={80} color={Colors.brand.gold} />
          
          <YStack items="center" gap="$2">
            <Text fontSize={32} fontWeight="800" color="#FFF" textAlign="center">
              You're in line!
            </Text>
            <XStack items="center" gap="$2" bg={Colors.brand.surface} px="$4" py="$2" borderRadius="$10">
              <Text fontSize={20} color={Colors.brand.gold} fontWeight="800">
                #{waitlistCount}
              </Text>
              <Text color="#888">position</Text>
            </XStack>
          </YStack>

          <Text color="#888" textAlign="center" fontSize={16}>
            We'll notify you at <Text color="#FFF" fontWeight="600">{email}</Text> as soon as your spot is ready.
          </Text>

          <Button 
            width="100%" 
            bg={Colors.brand.gold} 
            color="#000" 
            fontWeight="700"
            onPress={() => setIsSubmitted(false)}
          >
            Share with friends
          </Button>
        </YStack>
      )}
    </YStack>
  );
}
