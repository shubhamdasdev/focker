import { View, Text, Pressable, Image } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function WelcomeScreen() {
  const router = useRouter();

  return (
    <SafeAreaView className="flex-1 bg-cream">
      {/* Hero image */}
      <View className="relative h-[340px] overflow-hidden rounded-b-2xl">
        <Image
          source={require('../../assets/welcome-hero.png')}
          className="w-full h-full"
          resizeMode="cover"
          accessibilityLabel="Neighbors sharing items on a porch"
        />
        <View className="absolute top-4 left-5 bg-white/90 rounded-full px-3 py-1.5">
          <Text className="font-sans text-xs text-dark">Guest browsing</Text>
        </View>
      </View>

      {/* Content */}
      <View className="flex-1 px-5 pt-6">
        <Text className="font-sans-medium text-xs text-focker-green tracking-widest uppercase mb-2">
          Neighborhood Lending
        </Text>
        <Text className="font-sans-bold text-3xl text-dark leading-tight mb-3">
          Useful things are closer than you think.
        </Text>
        <Text className="font-sans text-base text-gray-500 leading-relaxed mb-6">
          Start with the feed. Join when you are ready to ask, lend, or build your trust profile.
        </Text>

        {/* Community stats */}
        <View className="flex-row gap-3 mb-8">
          <View className="flex-1 border border-gray-200 rounded-xl px-4 py-3">
            <Text className="font-sans text-xs text-gray-400 mb-1">Neighbors nearby</Text>
            <Text className="font-sans-bold text-2xl text-dark">148</Text>
          </View>
          <View className="flex-1 border border-gray-200 rounded-xl px-4 py-3">
            <Text className="font-sans text-xs text-gray-400 mb-1">Active loans this week</Text>
            <Text className="font-sans-bold text-2xl text-dark">23</Text>
          </View>
        </View>
      </View>

      {/* CTAs */}
      <View className="px-5 pb-4">
        <Pressable
          className="bg-focker-green rounded-full py-4 items-center min-h-[52px] justify-center"
          onPress={() => router.push('/(auth)/sign-up')}
          accessibilityLabel="Sign Up"
          accessibilityRole="button"
        >
          <Text className="font-sans-bold text-base text-white">Sign Up</Text>
        </Pressable>
        <Pressable
          className="py-4 items-center min-h-[48px] justify-center"
          onPress={() => router.push('/(auth)/log-in')}
          accessibilityLabel="Log In"
          accessibilityRole="button"
        >
          <Text className="font-sans-medium text-base text-dark">Log In</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}
