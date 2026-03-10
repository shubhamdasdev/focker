import { useState, useRef } from 'react';
import {
  View,
  Text,
  TextInput,
  Pressable,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
} from 'react-native';
import { useRouter } from 'expo-router';
import auth from '@react-native-firebase/auth';
import firestore from '@react-native-firebase/firestore';

const USERS_COLLECTION = 'users';

export default function LogInScreen() {
  const router = useRouter();
  const [phoneNumber, setPhoneNumber] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const inputRef = useRef<TextInput>(null);

  const formatPhoneForDisplay = (raw: string): string => {
    const digits = raw.replace(/\D/g, '');
    if (digits.length <= 3) return digits;
    if (digits.length <= 6) return `(${digits.slice(0, 3)}) ${digits.slice(3)}`;
    return `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6, 10)}`;
  };

  const handlePhoneChange = (text: string) => {
    const digits = text.replace(/\D/g, '');
    if (digits.length <= 10) {
      setPhoneNumber(digits);
      setError('');
    }
  };

  const handleSendCode = async () => {
    if (phoneNumber.length !== 10) {
      setError('Please enter a valid 10-digit phone number.');
      return;
    }

    setLoading(true);
    setError('');

    const e164 = `+1${phoneNumber}`;

    try {
      // Check if account exists before sending SMS — DO NOT create account
      const snapshot = await firestore()
        .collection(USERS_COLLECTION)
        .where('phoneNumber', '==', e164)
        .limit(1)
        .get();

      if (snapshot.empty) {
        setError('No account found \u2014 sign up instead');
        setLoading(false);
        return;
      }

      // Account exists — send verification code
      const confirmation = await auth().signInWithPhoneNumber(e164);

      router.push({
        pathname: '/(auth)/otp',
        params: {
          phoneNumber: e164,
          verificationId: confirmation.verificationId,
          flow: 'login',
        },
      });
    } catch (err: any) {
      if (err.code === 'auth/too-many-requests') {
        setError('Too many attempts. Please try again later.');
      } else if (err.code === 'auth/invalid-phone-number') {
        setError('Invalid phone number. Please check and try again.');
      } else {
        setError('Something went wrong. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  const isValid = phoneNumber.length === 10;

  return (
    <KeyboardAvoidingView
      className="flex-1 bg-cream"
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <View className="flex-1 px-5 pt-14">
        {/* Back */}
        <Pressable
          onPress={() => router.back()}
          className="mb-6"
          hitSlop={12}
          accessibilityLabel="Go back"
          accessibilityRole="button"
        >
          <Text className="font-sans text-base text-dark">Back</Text>
        </Pressable>

        {/* Header */}
        <Text className="font-sans-medium text-xs tracking-widest text-focker-green mb-2 uppercase">
          Welcome Back
        </Text>
        <Text className="font-sans-bold text-[28px] text-dark mb-3 leading-tight">
          Pick up where you{'\n'}left off.
        </Text>
        <Text className="font-sans text-base text-gray-500 mb-8 leading-relaxed">
          Use the same number you used{'\n'}before and we'll send a quick{'\n'}code.
        </Text>

        {/* Phone input */}
        <Text className="font-sans-medium text-sm text-dark mb-2">Phone number</Text>
        <View
          className={`bg-white rounded-xl px-4 h-14 justify-center border ${
            error ? 'border-red-400' : 'border-gray-200'
          }`}
        >
          <TextInput
            ref={inputRef}
            className="font-sans text-base text-dark"
            placeholder="(555) 219-1028"
            placeholderTextColor="#9ca3af"
            keyboardType="phone-pad"
            value={formatPhoneForDisplay(phoneNumber)}
            onChangeText={handlePhoneChange}
            maxLength={14}
            accessibilityLabel="Phone number input"
          />
        </View>

        {/* Error or helper text */}
        {error ? (
          <Text className="font-sans text-sm text-red-500 mt-2">{error}</Text>
        ) : (
          <Text className="font-sans text-xs text-gray-400 mt-2">
            We'll send a fresh code to verify this is really you.
          </Text>
        )}

        {/* Send Code */}
        <Pressable
          onPress={handleSendCode}
          disabled={loading || !isValid}
          className={`mt-8 h-14 rounded-full items-center justify-center ${
            isValid && !loading ? 'bg-focker-green' : 'bg-focker-green opacity-50'
          }`}
          accessibilityLabel="Send verification code"
          accessibilityRole="button"
        >
          {loading ? (
            <ActivityIndicator color="#ffffff" />
          ) : (
            <Text className="font-sans-bold text-base text-white">Send Code</Text>
          )}
        </Pressable>

        {/* Sign Up link */}
        <View className="mt-6 items-center">
          <Text className="font-sans text-sm text-gray-500">
            Need a new account? Start with{' '}
            <Text
              className="font-sans-bold text-dark underline"
              onPress={() => router.push('/(auth)/sign-up')}
              accessibilityLabel="Navigate to sign up"
              accessibilityRole="link"
            >
              Sign Up
            </Text>
            .
          </Text>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}
