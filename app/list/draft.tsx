import { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  SafeAreaView,
  Image,
  ScrollView,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import firestore from '@react-native-firebase/firestore';
import auth from '@react-native-firebase/auth';
import { Ionicons } from '@expo/vector-icons';
import {
  ItemCategory,
  ItemCondition,
  IdentifyItemResponse,
} from '@/lib/types';

const CATEGORIES: ItemCategory[] = [
  'Tools',
  'Garden',
  'Kitchen',
  'Sports & Outdoors',
  'Event & Party',
  'Home Improvement',
  'Electronics',
];

const CONDITIONS: ItemCondition[] = ['Good', 'Fair', 'Well-worn'];

const CONDITION_LABELS: Record<ItemCondition, string> = {
  Good: 'Good \u2014 normal wear',
  Fair: 'Fair \u2014 some wear',
  'Well-worn': 'Well-worn \u2014 heavy use',
};

export default function DraftScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{
    photoUrl: string;
    localPhotos: string;
    aiResult?: string;
    manual?: string;
  }>();

  const isManual = params.manual === 'true';
  const aiResult: IdentifyItemResponse | null =
    params.aiResult && !isManual ? JSON.parse(params.aiResult) : null;

  const [name, setName] = useState(aiResult?.name ?? '');
  const [description, setDescription] = useState(aiResult?.description ?? '');
  const [category, setCategory] = useState<ItemCategory>(
    aiResult?.category ?? 'Tools',
  );
  const [condition, setCondition] = useState<ItemCondition>(
    aiResult?.condition ?? 'Good',
  );
  const [showCategoryPicker, setShowCategoryPicker] = useState(false);
  const [showConditionPicker, setShowConditionPicker] = useState(false);
  const [saving, setSaving] = useState(false);

  const handleReviewDetails = async () => {
    const user = auth().currentUser;
    if (!user) {
      Alert.alert('Sign in required', 'Please sign in to list items.');
      return;
    }

    if (!name.trim()) {
      Alert.alert('Name required', 'Please enter a name for your item.');
      return;
    }

    setSaving(true);
    try {
      const draftRef = firestore().collection('items').doc();
      const now = firestore.FieldValue.serverTimestamp();

      await draftRef.set({
        id: draftRef.id,
        ownerId: user.uid,
        name: name.trim(),
        description: description.trim(),
        category,
        condition,
        photos: params.photoUrl ? [params.photoUrl] : [],
        borrowabilityScore: aiResult?.borrowabilityScore ?? 0,
        borrowabilityFactors: aiResult?.borrowabilityFactors ?? [],
        available: false,
        published: false,
        geohash: '',
        createdAt: now,
        updatedAt: now,
      });

      // Navigate to borrowability score screen (next story in flow)
      router.replace({
        pathname: '/list/draft',
        params: { draftId: draftRef.id, saved: 'true' },
      });

      // For now, since the borrowability screen is a different story,
      // show confirmation and go back
      Alert.alert('Draft saved', 'Your item draft has been saved.', [
        { text: 'OK', onPress: () => router.dismissAll() },
      ]);
    } catch {
      Alert.alert('Save failed', 'Could not save draft. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-white">
      <ScrollView className="flex-1" bounces={false}>
        {/* Photo preview */}
        <View className="h-56 overflow-hidden">
          {params.photoUrl ? (
            <Image
              source={{ uri: params.photoUrl }}
              className="w-full h-full"
              resizeMode="cover"
            />
          ) : (
            <View className="flex-1 bg-gray-100 items-center justify-center">
              <Ionicons name="image-outline" size={48} color="#d1d5db" />
            </View>
          )}
        </View>

        <View className="px-6 pt-6">
          {/* Header */}
          <Text className="text-focker-green font-sans-bold text-xs uppercase tracking-widest mb-3">
            {isManual ? 'MANUAL ENTRY' : 'AI DRAFT'}
          </Text>
          <Text className="text-dark font-sans-bold text-3xl leading-tight mb-2">
            {name || 'Your item,'}{'\n'}ready to review.
          </Text>
          <Text className="text-gray-500 font-sans text-base leading-relaxed mb-6">
            {isManual
              ? 'Fill in the details for your item.'
              : 'We filled the basics from the photo. Tune anything that feels off before you publish.'}
          </Text>

          {/* Name field */}
          <View className="mb-4">
            <Text className="text-gray-400 font-sans text-xs mb-1.5">
              Title
            </Text>
            <TextInput
              className="border border-gray-200 rounded-xl px-4 py-3.5 text-dark font-sans text-base"
              value={name}
              onChangeText={setName}
              placeholder="e.g. Power Drill"
              placeholderTextColor="#9ca3af"
              accessibilityLabel="Item title"
            />
          </View>

          {/* Description field */}
          {(isManual || description) && (
            <View className="mb-4">
              <Text className="text-gray-400 font-sans text-xs mb-1.5">
                Description
              </Text>
              <TextInput
                className="border border-gray-200 rounded-xl px-4 py-3.5 text-dark font-sans text-base"
                value={description}
                onChangeText={setDescription}
                placeholder="Describe your item..."
                placeholderTextColor="#9ca3af"
                multiline
                numberOfLines={3}
                style={{ minHeight: 80, textAlignVertical: 'top' }}
                accessibilityLabel="Item description"
              />
            </View>
          )}

          {/* Category picker */}
          <View className="mb-4">
            <Text className="text-gray-400 font-sans text-xs mb-1.5">
              Category
            </Text>
            <TouchableOpacity
              className="border border-gray-200 rounded-xl px-4 py-3.5 flex-row items-center justify-between"
              onPress={() => {
                setShowCategoryPicker(!showCategoryPicker);
                setShowConditionPicker(false);
              }}
              accessibilityLabel="Select category"
              style={{ minHeight: 48 }}
            >
              <Text className="text-dark font-sans text-base">{category}</Text>
              <Ionicons
                name={showCategoryPicker ? 'chevron-up' : 'chevron-down'}
                size={18}
                color="#9ca3af"
              />
            </TouchableOpacity>
            {showCategoryPicker && (
              <View className="border border-gray-200 rounded-xl mt-1 overflow-hidden">
                {CATEGORIES.map((c) => (
                  <TouchableOpacity
                    key={c}
                    className={`px-4 py-3 border-b border-gray-100 ${
                      c === category ? 'bg-focker-green-light' : ''
                    }`}
                    onPress={() => {
                      setCategory(c);
                      setShowCategoryPicker(false);
                    }}
                    accessibilityLabel={`Category: ${c}`}
                    style={{ minHeight: 44 }}
                  >
                    <Text
                      className={`font-sans text-base ${
                        c === category
                          ? 'text-focker-green font-sans-medium'
                          : 'text-dark'
                      }`}
                    >
                      {c}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            )}
          </View>

          {/* Condition picker */}
          <View className="mb-8">
            <Text className="text-gray-400 font-sans text-xs mb-1.5">
              Condition
            </Text>
            <TouchableOpacity
              className="border border-gray-200 rounded-xl px-4 py-3.5 flex-row items-center justify-between"
              onPress={() => {
                setShowConditionPicker(!showConditionPicker);
                setShowCategoryPicker(false);
              }}
              accessibilityLabel="Select condition"
              style={{ minHeight: 48 }}
            >
              <Text className="text-dark font-sans text-base">
                {CONDITION_LABELS[condition]}
              </Text>
              <Ionicons
                name={showConditionPicker ? 'chevron-up' : 'chevron-down'}
                size={18}
                color="#9ca3af"
              />
            </TouchableOpacity>
            {showConditionPicker && (
              <View className="border border-gray-200 rounded-xl mt-1 overflow-hidden">
                {CONDITIONS.map((c) => (
                  <TouchableOpacity
                    key={c}
                    className={`px-4 py-3 border-b border-gray-100 ${
                      c === condition ? 'bg-focker-green-light' : ''
                    }`}
                    onPress={() => {
                      setCondition(c);
                      setShowConditionPicker(false);
                    }}
                    accessibilityLabel={`Condition: ${c}`}
                    style={{ minHeight: 44 }}
                  >
                    <Text
                      className={`font-sans text-base ${
                        c === condition
                          ? 'text-focker-green font-sans-medium'
                          : 'text-dark'
                      }`}
                    >
                      {CONDITION_LABELS[c]}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            )}
          </View>
        </View>
      </ScrollView>

      {/* Bottom CTA */}
      <View className="px-6 pb-6">
        <TouchableOpacity
          className="bg-focker-green rounded-2xl py-4 items-center"
          onPress={handleReviewDetails}
          disabled={saving || !name.trim()}
          accessibilityLabel="Review details"
          style={{
            minHeight: 56,
            opacity: saving || !name.trim() ? 0.6 : 1,
          }}
        >
          {saving ? (
            <ActivityIndicator color="white" />
          ) : (
            <Text className="text-white font-sans-bold text-lg">
              Review Details
            </Text>
          )}
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
