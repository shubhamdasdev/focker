import { useState } from 'react';
import { View, Text, TextInput, Pressable, KeyboardAvoidingView, Platform } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import auth from '@react-native-firebase/auth';

export default function SignUpScreen() {
  const router = useRouter();
  const [phoneNumber, setPhoneNumber] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const formatPhoneForDisplay = (raw: string) => {
    const digits = raw.replace(/\D/g, '');
    if (digits.length <= 3) return digits;
    if (digits.length <= 6) return `(${digits.slice(0, 3)}) ${digits.slice(3)}`;
    return `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6, 10)}`;
  };

  const handlePhoneChange = (text: string) => {
    const digits = text.replace(/\D/g, '').slice(0, 10);
    setPhoneNumber(digits);
    setError(null);
  };

  const handleSendCode = async () => {
    if (phoneNumber.length < 10) {
      setError('Please enter a valid 10-digit phone number.');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const fullNumber = `+1${phoneNumber}`;
      const confirmation = await auth().signInWithPhoneNumber(fullNumber);
      router.push({
        pathname: '/(auth)/otp',
        params: {
          phoneNumber: fullNumber,
          verificationId: confirmation.verificationId,
          flow: 'signup',
        },
      });
    } catch (err: any) {
      if (err.code === 'auth/invalid-phone-number') {
        setError('Please enter a valid phone number.');
      } else if (err.code === 'auth/too-many-requests') {
        setError('Too many attempts. Please try again later.');
      } else if (err.code === 'auth/account-exists-with-different-credential') {
        setError('This number has an account. Log in instead.');
      } else {
        setError('Something went wrong. Please try again.');
      }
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
        <View className="flex-1 px-5">
          {/* Back */}
          <Pressable
            className="py-4 min-h-[48px] justify-center"
            onPress={() => router.back()}
            accessibilityLabel="Go back"
            accessibilityRole="button"
          >
            <Text className="font-sans text-base text-dark">Back</Text>
          </Pressable>

          {/* Header */}
          <Text className="font-sans-medium text-xs text-focker-green tracking-widest uppercase mt-4 mb-2">
            Create Account
          </Text>
          <Text className="font-sans-bold text-3xl text-dark leading-tight mb-2">
            Start with your{'\n'}phone number.
          </Text>
          <Text className="font-sans text-base text-gray-500 mb-8">
            We'll text a six-digit code. No passwords, no extra setup.
          </Text>

          {/* Phone input */}
          <Text className="font-sans text-sm text-gray-500 mb-2">Phone number</Text>
          <View className="border border-gray-200 rounded-xl px-4 py-3.5 mb-2">
            <TextInput
              className="font-sans text-base text-dark text-center"
              value={formatPhoneForDisplay(phoneNumber)}
              onChangeText={handlePhoneChange}
              placeholder="(555) 219-1028"
              placeholderTextColor="#9ca3af"
              keyboardType="phone-pad"
              autoFocus
              maxLength={14}
              accessibilityLabel="Phone number input"
            />
          </View>

          {/* Error */}
          {error && (
            <Text className="font-sans text-sm text-red-500 mb-2">{error}</Text>
          )}

          {/* Privacy note */}
          <Text className="font-sans text-xs text-gray-400 mb-6">
            We only use your number for verification and request updates.
          </Text>

          {/* Send Code */}
          <Pressable
            className={`rounded-full py-4 items-center min-h-[52px] justify-center ${
              loading ? 'bg-focker-green/70' : 'bg-focker-green'
            }`}
            onPress={handleSendCode}
            disabled={loading}
            accessibilityLabel="Send Code"
            accessibilityRole="button"
          >
            <Text className="font-sans-bold text-base text-white">
              {loading ? 'Sending...' : 'Send Code'}
            </Text>
          </Pressable>

          {/* Log in link */}
          <Pressable
            className="py-4 items-center min-h-[48px] justify-center mt-2"
            onPress={() => router.replace('/(auth)/log-in')}
            accessibilityLabel="Already have an account? Log in instead"
            accessibilityRole="button"
          >
            <Text className="font-sans text-sm text-gray-500">
              Already have an account?{' '}
              <Text className="font-sans-medium text-dark">Log in instead.</Text>
            </Text>
          </Pressable>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
