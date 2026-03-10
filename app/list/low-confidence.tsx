import { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  SafeAreaView,
  Image,
  ScrollView,
} from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { IdentifyItemResponse } from '@/lib/types';

interface SuggestionOption {
  label: string;
  sublabel: string;
  badge: string;
  badgeStyle: string;
}

export default function LowConfidenceScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{
    photoUrl: string;
    localPhotos: string;
    aiResult: string;
  }>();

  const aiResult: IdentifyItemResponse | null = params.aiResult
    ? JSON.parse(params.aiResult)
    : null;

  // Build suggestion options from AI result
  const suggestions: SuggestionOption[] = aiResult
    ? [
        {
          label: aiResult.name,
          sublabel: `Likely match \u00b7 includes ${aiResult.category.toLowerCase()}`,
          badge: 'Best match',
          badgeStyle: 'bg-focker-green-light text-focker-green',
        },
        {
          label: 'Something else',
          sublabel: 'Write the name yourself',
          badge: 'Manual',
          badgeStyle: 'bg-gray-100 text-gray-600',
        },
      ]
    : [
        {
          label: 'Something else',
          sublabel: 'Write the name yourself',
          badge: 'Manual',
          badgeStyle: 'bg-gray-100 text-gray-600',
        },
      ];

  const [selectedIndex, setSelectedIndex] = useState(0);

  const handleUseSelected = () => {
    if (selectedIndex === suggestions.length - 1) {
      // "Something else" — manual entry
      router.replace({
        pathname: '/list/draft',
        params: {
          photoUrl: params.photoUrl,
          localPhotos: params.localPhotos,
          manual: 'true',
        },
      });
    } else {
      // Use the AI suggestion
      router.replace({
        pathname: '/list/draft',
        params: {
          photoUrl: params.photoUrl,
          localPhotos: params.localPhotos,
          aiResult: params.aiResult,
        },
      });
    }
  };

  const handleEditManually = () => {
    router.replace({
      pathname: '/list/draft',
      params: {
        photoUrl: params.photoUrl,
        localPhotos: params.localPhotos,
        manual: 'true',
      },
    });
  };

  return (
    <SafeAreaView className="flex-1 bg-white">
      <ScrollView className="flex-1" bounces={false}>
        {/* Photo preview */}
        <View className="h-48 overflow-hidden">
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

        <View className="px-6 pt-6">
          <Text className="text-focker-green font-sans-bold text-xs uppercase tracking-widest mb-3">
            NEEDS A QUICK CHECK
          </Text>
          <Text className="text-dark font-sans-bold text-3xl leading-tight mb-3">
            We're not fully{'\n'}certain what this{'\n'}is.
          </Text>
          <Text className="text-gray-500 font-sans text-base leading-relaxed mb-6">
            Choose the closest match so the listing starts with the right
            category and safety notes.
          </Text>

          {/* Suggestion options */}
          <View className="gap-3 mb-8">
            {suggestions.map((s, i) => (
              <TouchableOpacity
                key={i}
                className={`flex-row items-center rounded-2xl px-4 py-4 border-2 ${
                  selectedIndex === i
                    ? 'border-focker-green bg-focker-green-light/30'
                    : 'border-gray-200 bg-white'
                }`}
                onPress={() => setSelectedIndex(i)}
                accessibilityLabel={`Select ${s.label}`}
                style={{ minHeight: 64 }}
              >
                <View
                  className={`w-10 h-10 rounded-full items-center justify-center mr-3 ${
                    selectedIndex === i ? 'bg-focker-green' : 'bg-gray-100'
                  }`}
                >
                  <Ionicons
                    name={
                      selectedIndex === i
                        ? 'checkmark'
                        : i === suggestions.length - 1
                          ? 'create-outline'
                          : 'cube-outline'
                    }
                    size={20}
                    color={selectedIndex === i ? 'white' : '#9ca3af'}
                  />
                </View>
                <View className="flex-1">
                  <Text className="text-dark font-sans-medium text-base">
                    {s.label}
                  </Text>
                  <Text className="text-gray-400 font-sans text-xs mt-0.5">
                    {s.sublabel}
                  </Text>
                </View>
                <View className={`rounded-full px-3 py-1 ${s.badgeStyle}`}>
                  <Text
                    className={`font-sans-medium text-xs ${s.badgeStyle}`}
                  >
                    {s.badge}
                  </Text>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </ScrollView>

      {/* Bottom actions */}
      <View className="px-6 pb-6">
        <TouchableOpacity
          className="bg-focker-green rounded-2xl py-4 items-center mb-3"
          onPress={handleUseSelected}
          accessibilityLabel="Use selected match"
          style={{ minHeight: 56 }}
        >
          <Text className="text-white font-sans-bold text-lg">
            Use Selected Match
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          className="items-center py-3"
          onPress={handleEditManually}
          accessibilityLabel="Edit manually"
          style={{ minHeight: 44 }}
        >
          <Text className="text-gray-500 font-sans-medium text-base">
            Edit Manually
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
