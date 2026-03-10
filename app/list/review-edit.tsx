import { useState, useEffect, useCallback, useRef } from 'react';
import {
  View,
  Text,
  TextInput,
  Pressable,
  ScrollView,
  Image,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import firestore from '@react-native-firebase/firestore';
import * as ImagePicker from 'expo-image-picker';
import storage from '@react-native-firebase/storage';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '@/hooks/useAuth';
import { ItemDraft, ItemCategory, ItemCondition, COLLECTIONS } from '@/lib/types';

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

const DEBOUNCE_MS = 1000;

export default function ReviewEditScreen() {
  const router = useRouter();
  const { draftId } = useLocalSearchParams<{ draftId: string }>();
  const { user } = useAuth();

  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState<ItemCategory>('Tools');
  const [condition, setCondition] = useState<ItemCondition>('Good');
  const [photos, setPhotos] = useState<string[]>([]);
  const [pickupNotes, setPickupNotes] = useState('');
  const [available, setAvailable] = useState(true);
  const [publishing, setPublishing] = useState(false);
  const [loading, setLoading] = useState(true);
  const [showCategoryPicker, setShowCategoryPicker] = useState(false);
  const [showConditionPicker, setShowConditionPicker] = useState(false);
  const [validationError, setValidationError] = useState('');

  const debounceTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const hasLoadedRef = useRef(false);

  // Load draft from Firestore
  useEffect(() => {
    if (!draftId || hasLoadedRef.current) return;
    hasLoadedRef.current = true;

    const loadDraft = async () => {
      try {
        const doc = await firestore()
          .collection(COLLECTIONS.items)
          .doc(draftId)
          .get();

        if (doc.exists) {
          const data = doc.data() as Partial<ItemDraft>;
          setName(data.name || '');
          setDescription(data.description || '');
          setCategory(data.category || 'Tools');
          setCondition(data.condition || 'Good');
          setPhotos(data.photos || []);
          setAvailable(data.available ?? true);
        }
      } catch (err) {
        // Draft load failed — user can still fill in fields
      } finally {
        setLoading(false);
      }
    };

    loadDraft();
  }, [draftId]);

  // Debounced auto-save
  const autoSave = useCallback(() => {
    if (!draftId) return;

    if (debounceTimer.current) clearTimeout(debounceTimer.current);

    debounceTimer.current = setTimeout(async () => {
      try {
        await firestore()
          .collection(COLLECTIONS.items)
          .doc(draftId)
          .update({
            name,
            description,
            category,
            condition,
            photos,
            available,
            updatedAt: firestore.FieldValue.serverTimestamp(),
          });
      } catch {
        // Silent fail for auto-save — draft is best-effort
      }
    }, DEBOUNCE_MS);
  }, [draftId, name, description, category, condition, photos, available]);

  // Trigger auto-save on field changes
  useEffect(() => {
    if (loading) return;
    autoSave();
    return () => {
      if (debounceTimer.current) clearTimeout(debounceTimer.current);
    };
  }, [name, description, category, condition, photos, available, autoSave, loading]);

  const handleAddPhoto = async () => {
    if (photos.length >= 5) {
      Alert.alert('Maximum photos', 'You can add up to 5 photos.');
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      quality: 0.8,
    });

    if (result.canceled || !result.assets[0]) return;

    const uri = result.assets[0].uri;
    const filename = `items/${draftId}/${Date.now()}.jpg`;

    try {
      const ref = storage().ref(filename);
      await ref.putFile(uri);
      const url = await ref.getDownloadURL();
      setPhotos((prev) => [...prev, url]);
    } catch {
      Alert.alert('Upload failed', 'Could not upload photo. Please try again.');
    }
  };

  const handleRemovePhoto = (index: number) => {
    if (photos.length <= 1) {
      Alert.alert('Minimum photos', 'At least 1 photo is required.');
      return;
    }
    setPhotos((prev) => prev.filter((_, i) => i !== index));
  };

  const handlePublish = async () => {
    setValidationError('');

    if (!description.trim()) {
      setValidationError('Description required');
      return;
    }

    if (photos.length < 1) {
      setValidationError('At least 1 photo is required');
      return;
    }

    setPublishing(true);

    try {
      // Check if item is already out on loan
      const doc = await firestore()
        .collection(COLLECTIONS.items)
        .doc(draftId)
        .get();

      if (doc.exists) {
        const data = doc.data();
        if (data?.onLoan) {
          Alert.alert(
            'Item on loan',
            'This item is currently out on loan and cannot be published.',
          );
          setPublishing(false);
          return;
        }
      }

      await firestore()
        .collection(COLLECTIONS.items)
        .doc(draftId)
        .update({
          name,
          description,
          category,
          condition,
          photos,
          available,
          published: true,
          updatedAt: firestore.FieldValue.serverTimestamp(),
        });

      router.replace({
        pathname: '/list/publish-success',
        params: { draftId },
      });
    } catch {
      Alert.alert(
        'Publish failed',
        'Could not publish your listing. Your draft is saved — please try again.',
      );
    } finally {
      setPublishing(false);
    }
  };

  const handleSaveDraft = () => {
    // Auto-save already handles persisting — just navigate back
    router.back();
  };

  if (loading) {
    return (
      <SafeAreaView className="flex-1 bg-white items-center justify-center">
        <ActivityIndicator size="large" color="#16a34a" />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-white">
      <ScrollView className="flex-1" keyboardShouldPersistTaps="handled">
        <View className="px-5 pt-5 pb-8 gap-4">
          {/* Header */}
          <View className="gap-2">
            <Text className="font-sans-bold text-[11px] text-focker-green tracking-widest uppercase">
              REVIEW LISTING
            </Text>
            <Text className="font-sans-bold text-[32px] text-dark leading-tight">
              Give neighbors the{'\n'}useful details.
            </Text>
            <Text className="font-sans-medium text-[15px] text-[#5f5b55] leading-relaxed">
              Good listings answer the first{'\n'}three questions: what is it, what
              {'\n'}shape is it in, and how easy is{'\n'}pickup.
            </Text>
          </View>

          {/* Photo */}
          <View className="rounded-2xl overflow-hidden h-[132px]">
            {photos.length > 0 ? (
              <Image
                source={{ uri: photos[0] }}
                className="w-full h-full"
                resizeMode="cover"
                accessibilityLabel={`Photo of ${name}`}
              />
            ) : (
              <View className="w-full h-full bg-gray-bg items-center justify-center">
                <Ionicons name="image-outline" size={40} color="#9ca3af" />
              </View>
            )}
          </View>

          {/* Photo thumbnails row */}
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            className="gap-2"
          >
            <View className="flex-row gap-2">
              {photos.map((uri, index) => (
                <View key={uri} className="relative">
                  <Image
                    source={{ uri }}
                    className="w-16 h-16 rounded-xl"
                    resizeMode="cover"
                    accessibilityLabel={`Photo ${index + 1}`}
                  />
                  <Pressable
                    className="absolute -top-2 -right-2 bg-dark rounded-full w-5 h-5 items-center justify-center"
                    onPress={() => handleRemovePhoto(index)}
                    accessibilityLabel={`Remove photo ${index + 1}`}
                    accessibilityRole="button"
                  >
                    <Ionicons name="close" size={12} color="#ffffff" />
                  </Pressable>
                </View>
              ))}
              {photos.length < 5 && (
                <Pressable
                  className="w-16 h-16 rounded-xl bg-gray-bg border border-dashed border-gray-300 items-center justify-center"
                  onPress={handleAddPhoto}
                  accessibilityLabel="Add photo"
                  accessibilityRole="button"
                >
                  <Ionicons name="add" size={24} color="#9ca3af" />
                </Pressable>
              )}
            </View>
          </ScrollView>

          {/* Fields */}
          <View className="gap-2.5">
            {/* Title field */}
            <View className="gap-2">
              <Text className="font-sans-medium text-[13px] text-gray-500">
                Title
              </Text>
              <TextInput
                className="bg-gray-bg border border-gray-200 rounded-xl px-4 py-3.5 font-sans-medium text-base text-dark"
                value={name}
                onChangeText={setName}
                placeholder="Item name"
                placeholderTextColor="#9ca3af"
                accessibilityLabel="Item title"
              />
            </View>

            {/* Description field */}
            <View className="gap-2">
              <Text className="font-sans-medium text-[13px] text-gray-500">
                Description
              </Text>
              <TextInput
                className="bg-gray-bg border border-gray-200 rounded-xl px-4 py-3.5 font-sans-medium text-base text-dark"
                value={description}
                onChangeText={(text) => {
                  setDescription(text);
                  if (validationError === 'Description required' && text.trim()) {
                    setValidationError('');
                  }
                }}
                placeholder="Describe your item"
                placeholderTextColor="#9ca3af"
                multiline
                numberOfLines={3}
                textAlignVertical="top"
                accessibilityLabel="Item description"
              />
              {validationError === 'Description required' && (
                <Text className="font-sans text-sm text-red-500">
                  Description required
                </Text>
              )}
            </View>

            {/* Category picker */}
            <View className="gap-2">
              <Text className="font-sans-medium text-[13px] text-gray-500">
                Category
              </Text>
              <Pressable
                className="bg-gray-bg border border-gray-200 rounded-xl px-4 py-3.5 flex-row justify-between items-center"
                onPress={() => setShowCategoryPicker(!showCategoryPicker)}
                accessibilityLabel="Select category"
                accessibilityRole="button"
              >
                <Text className="font-sans-medium text-base text-dark">
                  {category}
                </Text>
                <Ionicons
                  name={showCategoryPicker ? 'chevron-up' : 'chevron-down'}
                  size={20}
                  color="#6b7280"
                />
              </Pressable>
              {showCategoryPicker && (
                <View className="bg-gray-bg border border-gray-200 rounded-xl overflow-hidden">
                  {CATEGORIES.map((cat) => (
                    <Pressable
                      key={cat}
                      className={`px-4 py-3 border-b border-gray-100 ${
                        cat === category ? 'bg-focker-green-light' : ''
                      }`}
                      onPress={() => {
                        setCategory(cat);
                        setShowCategoryPicker(false);
                      }}
                      accessibilityLabel={`Category: ${cat}`}
                      accessibilityRole="button"
                    >
                      <Text
                        className={`font-sans-medium text-base ${
                          cat === category ? 'text-focker-green' : 'text-dark'
                        }`}
                      >
                        {cat}
                      </Text>
                    </Pressable>
                  ))}
                </View>
              )}
            </View>

            {/* Condition picker */}
            <View className="gap-2">
              <Text className="font-sans-medium text-[13px] text-gray-500">
                Condition
              </Text>
              <Pressable
                className="bg-gray-bg border border-gray-200 rounded-xl px-4 py-3.5 flex-row justify-between items-center"
                onPress={() => setShowConditionPicker(!showConditionPicker)}
                accessibilityLabel="Select condition"
                accessibilityRole="button"
              >
                <Text className="font-sans-medium text-base text-dark">
                  {condition}
                </Text>
                <Ionicons
                  name={showConditionPicker ? 'chevron-up' : 'chevron-down'}
                  size={20}
                  color="#6b7280"
                />
              </Pressable>
              {showConditionPicker && (
                <View className="bg-gray-bg border border-gray-200 rounded-xl overflow-hidden">
                  {CONDITIONS.map((cond) => (
                    <Pressable
                      key={cond}
                      className={`px-4 py-3 border-b border-gray-100 ${
                        cond === condition ? 'bg-focker-green-light' : ''
                      }`}
                      onPress={() => {
                        setCondition(cond);
                        setShowConditionPicker(false);
                      }}
                      accessibilityLabel={`Condition: ${cond}`}
                      accessibilityRole="button"
                    >
                      <Text
                        className={`font-sans-medium text-base ${
                          cond === condition ? 'text-focker-green' : 'text-dark'
                        }`}
                      >
                        {cond}
                      </Text>
                    </Pressable>
                  ))}
                </View>
              )}
            </View>

            {/* Pickup notes */}
            <View className="gap-2">
              <Text className="font-sans-medium text-[13px] text-gray-500">
                Pickup notes
              </Text>
              <TextInput
                className="bg-gray-bg border border-gray-200 rounded-xl px-4 py-3.5 font-sans-medium text-base text-dark"
                value={pickupNotes}
                onChangeText={setPickupNotes}
                placeholder="e.g. Porch pickup after 6 pm"
                placeholderTextColor="#9ca3af"
                accessibilityLabel="Pickup notes"
              />
            </View>

            {/* Availability toggle */}
            <View className="gap-2">
              <Text className="font-sans-medium text-[13px] text-gray-500">
                Availability
              </Text>
              <View className="flex-row gap-3">
                <Pressable
                  className={`flex-1 rounded-xl py-3 items-center border ${
                    available
                      ? 'bg-focker-green-light border-focker-green'
                      : 'bg-gray-bg border-gray-200'
                  }`}
                  onPress={() => setAvailable(true)}
                  accessibilityLabel="Available now"
                  accessibilityRole="button"
                >
                  <Text
                    className={`font-sans-medium text-sm ${
                      available ? 'text-focker-green' : 'text-gray-500'
                    }`}
                  >
                    Available now
                  </Text>
                </Pressable>
                <Pressable
                  className={`flex-1 rounded-xl py-3 items-center border ${
                    !available
                      ? 'bg-focker-green-light border-focker-green'
                      : 'bg-gray-bg border-gray-200'
                  }`}
                  onPress={() => setAvailable(false)}
                  accessibilityLabel="Not available yet"
                  accessibilityRole="button"
                >
                  <Text
                    className={`font-sans-medium text-sm ${
                      !available ? 'text-focker-green' : 'text-gray-500'
                    }`}
                  >
                    Not available yet
                  </Text>
                </Pressable>
              </View>
            </View>
          </View>

          {/* Validation error for photos */}
          {validationError === 'At least 1 photo is required' && (
            <Text className="font-sans text-sm text-red-500">
              {validationError}
            </Text>
          )}
        </View>
      </ScrollView>

      {/* Bottom CTAs */}
      <View className="px-5 pb-8 pt-4 gap-2.5">
        <Pressable
          className="bg-focker-green rounded-[14px] h-[52px] items-center justify-center"
          onPress={handlePublish}
          disabled={publishing}
          accessibilityLabel="Publish Item"
          accessibilityRole="button"
        >
          {publishing ? (
            <ActivityIndicator color="#ffffff" />
          ) : (
            <Text className="font-sans-bold text-base text-white text-center">
              Publish Item
            </Text>
          )}
        </Pressable>
        <Pressable
          className="bg-white rounded-[14px] h-[52px] items-center justify-center"
          onPress={handleSaveDraft}
          accessibilityLabel="Save Draft"
          accessibilityRole="button"
        >
          <Text className="font-sans-bold text-sm text-gray-500 text-center">
            Save Draft
          </Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}
