import { useEffect, useRef } from 'react';
import {
  View,
  Text,
  Image,
  SafeAreaView,
  Animated,
  Easing,
  Alert,
} from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { useIdentifyItem } from '@/lib/hooks/useIdentifyItem';

export default function AIIdentifyingScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{
    photoUrl: string;
    localPhotos: string;
  }>();
  const { identify } = useIdentifyItem();
  const progressAnim = useRef(new Animated.Value(0)).current;
  const hasStarted = useRef(false);

  useEffect(() => {
    if (hasStarted.current) return;
    hasStarted.current = true;

    // Animate progress bar to 85% over 4s
    Animated.timing(progressAnim, {
      toValue: 0.85,
      duration: 4000,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: false,
    }).start();

    runIdentification();
  }, []);

  const completeProgress = () => {
    Animated.timing(progressAnim, {
      toValue: 1,
      duration: 300,
      useNativeDriver: false,
    }).start();
  };

  const runIdentification = async () => {
    try {
      const data = await identify(params.photoUrl);
      completeProgress();

      setTimeout(() => {
        if (data.confidence === 'low') {
          router.replace({
            pathname: '/list/low-confidence',
            params: {
              photoUrl: params.photoUrl,
              localPhotos: params.localPhotos,
              aiResult: JSON.stringify(data),
            },
          });
        } else {
          router.replace({
            pathname: '/list/draft',
            params: {
              photoUrl: params.photoUrl,
              localPhotos: params.localPhotos,
              aiResult: JSON.stringify(data),
            },
          });
        }
      }, 400);
    } catch {
      completeProgress();
      Alert.alert(
        'AI identification unavailable',
        "We couldn't identify this item right now. You can enter the details manually.",
        [
          {
            text: 'Enter Manually',
            onPress: () =>
              router.replace({
                pathname: '/list/draft',
                params: {
                  photoUrl: params.photoUrl,
                  localPhotos: params.localPhotos,
                  manual: 'true',
                },
              }),
          },
        ],
      );
    }
  };

  const progressWidth = progressAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0%', '100%'],
  });

  return (
    <SafeAreaView className="flex-1 bg-white">
      {/* Photo preview */}
      <View className="h-[45%] overflow-hidden">
        {params.photoUrl ? (
          <Image
            source={{ uri: params.photoUrl }}
            className="w-full h-full"
            resizeMode="cover"
          />
        ) : (
          <View className="flex-1 bg-gray-100" />
        )}
      </View>

      {/* Content */}
      <View className="flex-1 px-6 pt-6">
        <Text className="text-focker-green font-sans-bold text-xs uppercase tracking-widest mb-3">
          AI ASSIST
        </Text>
        <Text className="text-dark font-sans-bold text-3xl leading-tight mb-3">
          Identifying your{'\n'}item...
        </Text>
        <Text className="text-gray-500 font-sans text-base leading-relaxed mb-8">
          We're pulling category, condition cues, and a first-pass borrowability
          score.
        </Text>

        {/* Progress bar */}
        <View className="h-2 bg-gray-100 rounded-full overflow-hidden">
          <Animated.View
            className="h-full bg-focker-green rounded-full"
            style={{ width: progressWidth }}
          />
        </View>
      </View>
    </SafeAreaView>
  );
}
