import { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Pressable,
  KeyboardAvoidingView,
  Platform,
  Image,
  ActivityIndicator,
} from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import * as ImagePicker from 'expo-image-picker';
import auth from '@react-native-firebase/auth';
import storage from '@react-native-firebase/storage';

export default function ProfileSetupScreen() {
  const router = useRouter();
  const [displayName, setDisplayName] = useState('');
  const [photoUri, setPhotoUri] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const canContinue = displayName.trim().length > 0 && photoUri !== null;

  const handlePickPhoto = async () => {
    const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (!permissionResult.granted) {
      setError('We need photo access to set your profile picture.');
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.7,
    });

    if (!result.canceled && result.assets[0]) {
      setPhotoUri(result.assets[0].uri);
      setError(null);
    }
  };

  const handleContinue = async () => {
    if (!canContinue) return;

    setLoading(true);
    setError(null);

    try {
      const user = auth().currentUser;
      if (!user) {
        setError('Not authenticated. Please go back and verify your number.');
        setLoading(false);
        return;
      }

      // Upload photo to Firebase Storage
      let photoURL = '';
      if (photoUri) {
        const storageRef = storage().ref(`users/${user.uid}/profile.jpg`);
        await storageRef.putFile(photoUri);
        photoURL = await storageRef.getDownloadURL();
      }

      // Update Firebase Auth profile
      await user.updateProfile({
        displayName: displayName.trim(),
        photoURL,
      });

      // Navigate to neighborhood setup, pass photo URL
      router.replace({
        pathname: '/(auth)/neighborhood-setup',
        params: { displayName: displayName.trim(), photoURL },
      });
    } catch (err: any) {
      setError('Failed to save profile. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-white">
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        className="flex-1"
      >
        <View className="flex-1 px-5 pt-4">
          {/* Header */}
          <Text className="font-sans-medium text-xs text-focker-green tracking-widest uppercase mb-2 mt-8">
            Profile Setup
          </Text>
          <Text className="font-sans-bold text-3xl text-dark leading-tight mb-2">
            Make yourself{'\n'}recognizable.
          </Text>
          <Text className="font-sans text-base text-gray-500 leading-relaxed mb-8">
            Neighbors only need your first name and a clear photo to trust a request.
          </Text>

          {/* Photo picker */}
          <View className="items-center mb-8">
            <Pressable
              onPress={handlePickPhoto}
              className="w-24 h-24 rounded-full bg-gray-100 items-center justify-center overflow-hidden"
              accessibilityLabel="Add profile photo"
              accessibilityRole="button"
            >
              {photoUri ? (
                <Image
                  source={{ uri: photoUri }}
                  className="w-full h-full"
                  resizeMode="cover"
                />
              ) : null}
            </Pressable>
            <Pressable
              onPress={handlePickPhoto}
              className="mt-2 min-h-[44px] justify-center"
              accessibilityLabel="Add photo"
              accessibilityRole="button"
            >
              <Text className="font-sans-medium text-sm text-dark">
                {photoUri ? 'Change Photo' : 'Add Photo'}
              </Text>
            </Pressable>
          </View>

          {/* Display name input */}
          <Text className="font-sans text-sm text-gray-500 mb-2">First name</Text>
          <View className="border border-gray-200 rounded-xl px-4 py-3.5 mb-2">
            <TextInput
              className="font-sans text-base text-dark text-center"
              value={displayName}
              onChangeText={setDisplayName}
              placeholder="Maya"
              placeholderTextColor="#9ca3af"
              autoCapitalize="words"
              maxLength={30}
              accessibilityLabel="First name input"
            />
          </View>

          {/* Error */}
          {error && (
            <Text className="font-sans text-sm text-red-500 mt-2">{error}</Text>
          )}

          <View className="flex-1" />

          {/* Continue */}
          <Pressable
            className={`rounded-full py-4 items-center min-h-[52px] justify-center mb-3 ${
              canContinue && !loading ? 'bg-focker-green' : 'bg-focker-green opacity-40'
            }`}
            onPress={handleContinue}
            disabled={!canContinue || loading}
            accessibilityLabel="Continue"
            accessibilityRole="button"
          >
            {loading ? (
              <ActivityIndicator color="#ffffff" />
            ) : (
              <Text className="font-sans-bold text-base text-white">Continue</Text>
            )}
          </Pressable>

          <Text className="font-sans text-xs text-gray-400 text-center mb-8">
            You can change this later from Profile.
          </Text>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
