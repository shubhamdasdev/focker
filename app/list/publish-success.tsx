import { View, Text, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

export default function PublishSuccessScreen() {
  const router = useRouter();

  return (
    <SafeAreaView className="flex-1 bg-white">
      <View className="flex-1 px-5 pt-5 pb-8 justify-between">
        {/* Center content */}
        <View className="flex-1 items-center pt-14">
          {/* Success illustration */}
          <View className="w-full h-[220px] rounded-2xl overflow-hidden bg-focker-green-light items-center justify-center mb-[18px]">
            <Ionicons
              name="checkmark-circle"
              size={80}
              color="#16a34a"
              accessibilityLabel="Item published successfully"
            />
          </View>

          {/* Header block */}
          <View className="gap-2.5 w-full">
            <Text className="font-sans-bold text-[11px] text-focker-green tracking-widest uppercase">
              LIVE NOW
            </Text>
            <Text className="font-sans-bold text-[30px] text-dark leading-tight">
              Your item is ready{'\n'}for the block.
            </Text>
            <Text className="font-sans-medium text-[15px] text-[#5f5b55] leading-relaxed">
              Neighbors can browse it{'\n'}immediately. You'll only get
              {'\n'}interrupted when a real request{'\n'}comes in.
            </Text>
          </View>
        </View>

        {/* Bottom CTAs */}
        <View className="gap-3">
          <Pressable
            className="bg-focker-green rounded-[14px] h-[52px] items-center justify-center"
            onPress={() => router.replace('/(tabs)/my-items')}
            accessibilityLabel="View My Items"
            accessibilityRole="button"
          >
            <Text className="font-sans-bold text-base text-white text-center">
              View My Items
            </Text>
          </Pressable>
          <Text className="font-sans-bold text-sm text-[#15803d] text-center">
            You're all set — the listing is live.
          </Text>
        </View>
      </View>
    </SafeAreaView>
  );
}
