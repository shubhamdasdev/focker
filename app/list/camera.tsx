import { useState, useRef } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  SafeAreaView,
  Alert,
  Image,
  ScrollView,
  ActivityIndicator,
} from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';
import * as ImagePicker from 'expo-image-picker';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import storage from '@react-native-firebase/storage';
import auth from '@react-native-firebase/auth';

const MAX_PHOTOS = 5;

export default function CameraScreen() {
  const router = useRouter();
  const cameraRef = useRef<CameraView>(null);
  const [permission, requestPermission] = useCameraPermissions();
  const [photos, setPhotos] = useState<string[]>([]);
  const [flashEnabled, setFlashEnabled] = useState(false);
  const [uploading, setUploading] = useState(false);

  if (!permission) {
    return (
      <View className="flex-1 bg-dark items-center justify-center">
        <ActivityIndicator color="#16a34a" size="large" />
      </View>
    );
  }

  if (!permission.granted) {
    return (
      <SafeAreaView className="flex-1 bg-dark items-center justify-center px-8">
        <Ionicons name="camera-outline" size={64} color="#9ca3af" />
        <Text className="text-white font-sans-bold text-xl text-center mt-4">
          Camera access needed
        </Text>
        <Text className="text-gray-400 font-sans text-base text-center mt-2 mb-8">
          We need your camera to photograph items for listing.
        </Text>
        <TouchableOpacity
          className="bg-focker-green rounded-xl py-4 px-8"
          onPress={requestPermission}
          accessibilityLabel="Grant camera permission"
          style={{ minHeight: 48 }}
        >
          <Text className="text-white font-sans-bold text-base">
            Grant Permission
          </Text>
        </TouchableOpacity>
      </SafeAreaView>
    );
  }

  const uploadPhoto = async (uri: string): Promise<string> => {
    const user = auth().currentUser;
    if (!user) throw new Error('Not authenticated');
    const filename = `items/${user.uid}/${Date.now()}.jpg`;
    const ref = storage().ref(filename);
    await ref.putFile(uri);
    return ref.getDownloadURL();
  };

  const handleFirstPhoto = async (uri: string) => {
    setUploading(true);
    try {
      const downloadUrl = await uploadPhoto(uri);
      router.push({
        pathname: '/list/ai-identifying',
        params: {
          photoUrl: downloadUrl,
          localPhotos: JSON.stringify([uri]),
        },
      });
    } catch {
      Alert.alert('Upload failed', 'Could not upload photo. Please try again.');
    } finally {
      setUploading(false);
    }
  };

  const capturePhoto = async () => {
    if (!cameraRef.current || photos.length >= MAX_PHOTOS || uploading) return;
    try {
      const photo = await cameraRef.current.takePictureAsync({ quality: 0.8 });
      if (photo?.uri) {
        const updated = [...photos, photo.uri];
        setPhotos(updated);
        if (updated.length === 1) {
          await handleFirstPhoto(photo.uri);
        }
      }
    } catch {
      Alert.alert('Capture failed', 'Please try again.');
    }
  };

  const pickFromLibrary = async () => {
    if (photos.length >= MAX_PHOTOS || uploading) return;
    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ['images'],
        quality: 0.8,
      });
      if (!result.canceled && result.assets[0]) {
        const uri = result.assets[0].uri;
        const updated = [...photos, uri];
        setPhotos(updated);
        if (updated.length === 1) {
          await handleFirstPhoto(uri);
        }
      }
    } catch {
      Alert.alert('Selection failed', 'Please try again.');
    }
  };

  const removePhoto = (index: number) => {
    setPhotos(photos.filter((_, i) => i !== index));
  };

  return (
    <View className="flex-1 bg-dark">
      <CameraView
        ref={cameraRef}
        style={{ flex: 1 }}
        facing="back"
        flash={flashEnabled ? 'on' : 'off'}
      >
        <SafeAreaView className="flex-1">
          {/* Top bar */}
          <View className="flex-row items-center justify-between px-4 pt-2">
            <View className="bg-dark/60 rounded-full px-4 py-2">
              <Text className="text-white font-sans-medium text-sm">
                AI item capture
              </Text>
            </View>
            <TouchableOpacity
              className="bg-dark/60 rounded-full px-4 py-2"
              onPress={() => setFlashEnabled(!flashEnabled)}
              accessibilityLabel={
                flashEnabled ? 'Turn flash off' : 'Turn flash on'
              }
              style={{ minHeight: 44, justifyContent: 'center' }}
            >
              <Text className="text-white font-sans-medium text-sm">
                {flashEnabled ? 'Flash on' : 'Flash off'}
              </Text>
            </TouchableOpacity>
          </View>

          {/* Close button */}
          <TouchableOpacity
            className="absolute top-14 right-4 z-10"
            onPress={() => router.back()}
            accessibilityLabel="Close camera"
            style={{
              width: 44,
              height: 44,
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Ionicons name="close" size={28} color="white" />
          </TouchableOpacity>

          {/* Center guidance */}
          <View className="flex-1 items-center justify-center px-8">
            <Text className="text-white font-sans-bold text-2xl text-center">
              Center the item in{'\n'}frame.
            </Text>
            <Text className="text-gray-300 font-sans text-sm text-center mt-2">
              Include the whole object and any{'\n'}accessories you plan to lend.
            </Text>
          </View>

          {/* Photo strip */}
          {photos.length > 0 && (
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              className="px-4 mb-2"
              contentContainerStyle={{ gap: 8 }}
            >
              {photos.map((uri, i) => (
                <View key={uri} className="relative">
                  <Image
                    source={{ uri }}
                    className="w-16 h-16 rounded-lg"
                  />
                  <TouchableOpacity
                    className="absolute -top-1 -right-1 bg-dark rounded-full"
                    onPress={() => removePhoto(i)}
                    accessibilityLabel={`Remove photo ${i + 1}`}
                    style={{
                      width: 22,
                      height: 22,
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <Ionicons name="close-circle" size={20} color="white" />
                  </TouchableOpacity>
                </View>
              ))}
              <Text className="text-gray-400 font-sans text-xs self-center ml-1">
                {photos.length}/{MAX_PHOTOS}
              </Text>
            </ScrollView>
          )}

          {/* Bottom section */}
          <View className="px-4 pb-4">
            {/* Tips */}
            <View className="flex-row gap-3 mb-4">
              <View className="flex-1 bg-dark/70 rounded-xl px-4 py-3">
                <Text className="text-gray-400 font-sans text-xs mb-1">
                  Tip
                </Text>
                <Text className="text-white font-sans text-sm">
                  Avoid cluttered backgrounds
                </Text>
              </View>
              <View className="flex-1 bg-dark/70 rounded-xl px-4 py-3">
                <Text className="text-gray-400 font-sans text-xs mb-1">
                  Best light
                </Text>
                <Text className="text-white font-sans text-sm">
                  Bright window or daylight
                </Text>
              </View>
            </View>

            {/* Capture button */}
            <TouchableOpacity
              className="bg-focker-green rounded-2xl py-4 items-center"
              onPress={capturePhoto}
              disabled={uploading || photos.length >= MAX_PHOTOS}
              accessibilityLabel="Capture photo"
              style={{
                minHeight: 56,
                opacity: uploading ? 0.6 : 1,
              }}
            >
              {uploading ? (
                <ActivityIndicator color="white" />
              ) : (
                <Text className="text-white font-sans-bold text-lg">
                  Capture Photo
                </Text>
              )}
            </TouchableOpacity>

            {/* Library picker */}
            <TouchableOpacity
              className="mt-3 items-center py-3"
              onPress={pickFromLibrary}
              disabled={uploading || photos.length >= MAX_PHOTOS}
              accessibilityLabel="Choose from photo library"
              style={{ minHeight: 44 }}
            >
              <Text className="text-gray-400 font-sans-medium text-sm">
                Choose from library
              </Text>
            </TouchableOpacity>
          </View>
        </SafeAreaView>
      </CameraView>
    </View>
  );
}
