import { YStack, Text, XStack } from 'tamagui';
import { useEffect, useState } from 'react';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';

export default function Splash() {
  const router = useRouter();
  const [progress, setProgress] = useState(0);
  const [showText, setShowText] = useState(false);

  useEffect(() => {
    // Show text after initial delay
    setTimeout(() => setShowText(true), 800);

    const timer = setInterval(() => {
      setProgress((prev) => (prev >= 100 ? 100 : prev + 8));
    }, 250);

    // Navigate to home screen after 4 seconds
    setTimeout(() => {
      router.replace('/home');
    }, 4000);

    return () => clearInterval(timer);
  }, [router]);

  return (
    <LinearGradient 
      colors={['#000', '#1A1A1A', '#000']} 
      start={[0, 0]} 
      end={[0, 1]}
      style={{ flex: 1 }}
    >
      <YStack flex={1} justify="center" items="center" px="$4">
        {/* Animated Logo Letters */}
        <YStack 
          animation="bouncy" 
          enterStyle={{ opacity: 0, y: 50, scale: 0.5 }}
          style={{ marginBottom: 20 }}
        >
          <XStack items="center" gap="$1">
            {['D', 'O', 'T', 'V', 'E', 'S', 'T', 'S'].map((letter, i) => (
              <YStack
                key={i}
                animation="bouncy"
                enterStyle={{ opacity: 0, y: 20, scale: 0.8 }}
                style={{ 
                  animationDelay: `${i * 100}ms`,
                  animationDuration: '600ms',
                  animationFillMode: 'both'
                }}
              >
                <LinearGradient 
                  colors={['#FFD700', '#D4AF37', '#B7950B']} 
                  start={[0, 0]} 
                  end={[0, 1]}
                  style={{ borderRadius: 8, padding: 4 }}
                >
                  <Text 
                    fontSize={52} 
                    fontWeight="800" 
                    color="#000"
                    style={{ 
                      textShadowColor: 'rgba(212, 175, 55, 0.3)',
                      textShadowOffset: { width: 2, height: 2 },
                      textShadowRadius: 4
                    }}
                  >
                    {letter}
                  </Text>
                </LinearGradient>
              </YStack>
            ))}
          </XStack>
        </YStack>

        {/* Glowing Subtitle */}
        {showText && (
          <YStack 
            animation="bouncy" 
            enterStyle={{ opacity: 0, y: 20 }}
            items="center"
            gap="$2"
            style={{ marginBottom: 40 }}
          >
            <Text 
              fontSize={18} 
              color="#D4AF37" 
              fontWeight="600"
              style={{ 
                textShadowColor: 'rgba(212, 175, 55, 0.3)',
                textShadowOffset: { width: 1, height: 1 },
                textShadowRadius: 3,
                textAlign: 'center'
              }}
            >
              Decentralized Blockchain-Powered
            </Text>
            <Text 
              fontSize={16} 
              color="rgba(255, 255, 255, 0.9)" 
              style={{ textAlign: 'center' }}
              fontWeight="500"
            >
              Nigerian Stock Exchange
            </Text>
            
            {/* Pulsing dots */}
            <XStack gap="$1" mt="$2">
              {[0, 1, 2].map((i) => (
                <YStack 
                  key={i}
                  width={6} 
                  height={6} 
                  bg="#D4AF37" 
                  animation="bouncy"
                  enterStyle={{ opacity: 0.3, scale: 0.5 }}
                  style={{ 
                    animationDelay: `${i * 200}ms`,
                    animationDuration: '1000ms',
                    animationIterationCount: 'infinite',
                    animationDirection: 'alternate',borderRadius: 3
                  }}
                />
              ))}
            </XStack>
          </YStack>
        )}

        {/* Enhanced Progress Bar */}
        <YStack 
          width="80%" 
          height={4} 
          bg="rgba(255, 255, 255, 0.1)" 
          style={{ borderRadius: 3, overflow: 'hidden' }}
          borderWidth={1}
          borderColor="rgba(212, 175, 55, 0.3)"
        >
          <LinearGradient 
            colors={['#D4AF37', '#FFD700', '#D4AF37']} 
            start={[0, 0]} 
            end={[1, 0]}
            style={{ 
              height: '100%', 
              width: `${progress}%`,
              borderRadius: 3
            }}
          />
        </YStack>

        {/* Progress Text */}
        <Text 
          fontSize={12} 
          color="rgba(255, 255, 255, 0.6)" 
          mt="$2"
          fontWeight="500"
        >
          Loading {progress}%
        </Text>

        {/* Floating particles effect */}
        <YStack 
          position="absolute" 
          t={100} 
          l={50}
          width={3} 
          height={3} 
          bg="rgba(212, 175, 55, 0.4)" 
          animation="bouncy"
          enterStyle={{ opacity: 0, y: 100 }}
          style={{ 
            animationDuration: '3000ms',
            animationIterationCount: 'infinite',
            animationDirection: 'alternate',
            borderRadius: 2
          }}
        />
        <YStack 
          position="absolute" 
          t={200} 
          r={80}
          width={2} 
          height={2} 
          bg="rgba(255, 215, 0, 0.3)" 
          animation="bouncy"
          enterStyle={{ opacity: 0, y: 50 }}
          style={{ 
            animationDuration: '2500ms',
            animationIterationCount: 'infinite',
            animationDirection: 'alternate',
            animationDelay: '500ms',
            borderRadius: 1
          }}
        />
        <YStack 
          position="absolute" 
          b={150} 
          l={80}
          width={4} 
          height={4} 
          bg="rgba(212, 175, 55, 0.2)" 
          animation="bouncy"
          enterStyle={{ opacity: 0, y: -50 }}
          style={{ 
            animationDuration: '3500ms',
            animationIterationCount: 'infinite',
            animationDirection: 'alternate',
            animationDelay: '1000ms',
            borderRadius: 2
          }}
        />
      </YStack>
    </LinearGradient>
  );
}