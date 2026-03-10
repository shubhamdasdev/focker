import { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Pressable,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
  Image,
} from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import auth from '@react-native-firebase/auth';
import firestore from '@react-native-firebase/firestore';
import { geohashForLocation } from 'geofire-common';
import { UserProfile } from '../../lib/types';

// Radius stops for the slider
const RADIUS_STEPS = [0.25, 0.5, 0.75, 1.0, 1.25, 1.5, 1.75, 2.0];

export default function NeighborhoodSetupScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{ displayName: string; photoURL: string }>();

  const [address, setAddress] = useState('');
  const [radius, setRadius] = useState(0.5);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [geocodeResult, setGeocodeResult] = useState<{ lat: number; lng: number } | null>(null);

  const radiusIndex = RADIUS_STEPS.indexOf(radius);

  const handleGeocodeAddress = async () => {
    if (!address.trim()) {
      setError('Please enter your home address.');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      // Call geocodeAddress Cloud Function
      const geocodeAddress = firestore().app.functions('us-central1').httpsCallable('geocodeAddress');
      const result = await geocodeAddress({ address: address.trim() });
      const data = result.data as { lat: number; lng: number; neighborhood?: string };
      setGeocodeResult({ lat: data.lat, lng: data.lng });
    } catch {
      // Fallback: allow user to proceed with a placeholder geocode
      // In production the Cloud Function must be deployed
      setError("We couldn't find that address \u2014 try adding a city or zip code.");
    } finally {
      setLoading(false);
    }
  };

  const handleConfirm = async () => {
    setLoading(true);
    setError(null);

    try {
      const user = auth().currentUser;
      if (!user) {
        setError('Not authenticated. Please restart signup.');
        setLoading(false);
        return;
      }

      let lat: number;
      let lng: number;

      if (geocodeResult) {
        lat = geocodeResult.lat;
        lng = geocodeResult.lng;
      } else {
        // Try geocoding first
        try {
          const geocodeAddress = firestore().app.functions('us-central1').httpsCallable('geocodeAddress');
          const result = await geocodeAddress({ address: address.trim() });
          const data = result.data as { lat: number; lng: number };
          lat = data.lat;
          lng = data.lng;
        } catch {
          setError("We couldn't find that address \u2014 try adding a city or zip code.");
          setLoading(false);
          return;
        }
      }

      // Generate geohash from centroid — NEVER store exact address
      const geohash = geohashForLocation([lat, lng]);

      const profile: UserProfile = {
        uid: user.uid,
        displayName: params.displayName || user.displayName || '',
        photoURL: params.photoURL || user.photoURL || '',
        phoneNumber: user.phoneNumber || '',
        neighborhoodGeohash: geohash,
        neighborhoodRadius: radius,
        createdAt: new Date(),
      };

      // Write to Firestore
      await firestore().collection('users').doc(user.uid).set(profile);

      // Navigate to home
      router.replace('/(tabs)');
    } catch (err: any) {
      setError('Failed to save neighborhood. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleRadiusDecrease = () => {
    const idx = RADIUS_STEPS.indexOf(radius);
    if (idx > 0) setRadius(RADIUS_STEPS[idx - 1]);
  };

  const handleRadiusIncrease = () => {
    const idx = RADIUS_STEPS.indexOf(radius);
    if (idx < RADIUS_STEPS.length - 1) setRadius(RADIUS_STEPS[idx + 1]);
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
            Location
          </Text>
          <Text className="font-sans-bold text-3xl text-dark leading-tight mb-2">
            Set your home{'\n'}block.
          </Text>
          <Text className="font-sans text-base text-gray-500 leading-relaxed mb-6">
            We use this to keep discovery close and neighborly. Your full address never shows on public screens.
          </Text>

          {/* Address input */}
          <Text className="font-sans text-sm text-gray-500 mb-2">Home address</Text>
          <View className="border border-gray-200 rounded-xl px-4 py-3.5 mb-4">
            <TextInput
              className="font-sans text-base text-dark"
              value={address}
              onChangeText={(text) => {
                setAddress(text);
                setGeocodeResult(null);
                setError(null);
              }}
              placeholder="1143 W Palmer St"
              placeholderTextColor="#9ca3af"
              autoCapitalize="words"
              returnKeyType="search"
              onSubmitEditing={handleGeocodeAddress}
              accessibilityLabel="Home address input"
            />
          </View>

          {/* Map placeholder area */}
          <View className="h-48 bg-gray-100 rounded-2xl items-center justify-center mb-4 overflow-hidden">
            {geocodeResult ? (
              <View className="items-center">
                <Text className="text-3xl mb-1">📍</Text>
                <Text className="font-sans text-xs text-gray-500">Location found</Text>
              </View>
            ) : (
              <Text className="font-sans text-sm text-gray-400">
                Enter address to see your area
              </Text>
            )}
          </View>

          {/* Radius control */}
          <Text className="font-sans-medium text-sm text-focker-green text-center mb-4">
            Your neighborhood radius: about {radius >= 1 ? `${radius} mile${radius !== 1 ? 's' : ''}` : `${radius} miles`}
          </Text>

          <View className="flex-row items-center justify-center gap-6 mb-4">
            <Pressable
              onPress={handleRadiusDecrease}
              disabled={radiusIndex <= 0}
              className="w-11 h-11 rounded-full border border-gray-200 items-center justify-center"
              accessibilityLabel="Decrease radius"
              accessibilityRole="button"
            >
              <Text className={`font-sans-bold text-xl ${radiusIndex <= 0 ? 'text-gray-300' : 'text-dark'}`}>
                -
              </Text>
            </Pressable>

            {/* Radius bar */}
            <View className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
              <View
                className="h-full bg-focker-green rounded-full"
                style={{ width: `${((radiusIndex + 1) / RADIUS_STEPS.length) * 100}%` }}
              />
            </View>

            <Pressable
              onPress={handleRadiusIncrease}
              disabled={radiusIndex >= RADIUS_STEPS.length - 1}
              className="w-11 h-11 rounded-full border border-gray-200 items-center justify-center"
              accessibilityLabel="Increase radius"
              accessibilityRole="button"
            >
              <Text className={`font-sans-bold text-xl ${radiusIndex >= RADIUS_STEPS.length - 1 ? 'text-gray-300' : 'text-dark'}`}>
                +
              </Text>
            </Pressable>
          </View>

          {/* Error */}
          {error && (
            <Text className="font-sans text-sm text-red-500 text-center mb-2">{error}</Text>
          )}

          <View className="flex-1" />

          {/* Confirm */}
          <Pressable
            className={`rounded-full py-4 items-center min-h-[52px] justify-center mb-3 ${
              loading ? 'bg-focker-green/70' : 'bg-focker-green'
            }`}
            onPress={handleConfirm}
            disabled={loading || !address.trim()}
            accessibilityLabel="Confirm Neighborhood"
            accessibilityRole="button"
          >
            {loading ? (
              <ActivityIndicator color="#ffffff" />
            ) : (
              <Text className="font-sans-bold text-base text-white">Confirm Neighborhood</Text>
            )}
          </Pressable>

          {/* Address error help text */}
          {error && (
            <Text className="font-sans text-xs text-gray-400 text-center mb-6">
              We couldn't find that address — try adding a city or zip code.
            </Text>
          )}

          {!error && <View className="mb-6" />}
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
