import { useState, useEffect, useRef, useCallback } from 'react';
import {
  View,
  Text,
  TextInput,
  Pressable,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
} from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import auth from '@react-native-firebase/auth';

const CODE_LENGTH = 6;
const MAX_ATTEMPTS = 3;
const RESEND_COOLDOWN = 30;

export default function OTPScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{
    phoneNumber: string;
    verificationId: string;
    flow: string; // 'signup' | 'login'
  }>();

  const [code, setCode] = useState('');
  const [error, setError] = useState('');
  const [attempts, setAttempts] = useState(0);
  const [locked, setLocked] = useState(false);
  const [loading, setLoading] = useState(false);
  const [verified, setVerified] = useState(false);
  const [resendTimer, setResendTimer] = useState(RESEND_COOLDOWN);
  const [currentVerificationId, setCurrentVerificationId] = useState<string | null>(null);
  const hiddenInputRef = useRef<TextInput>(null);

  useEffect(() => {
    if (params.verificationId) {
      setCurrentVerificationId(params.verificationId);
    }
  }, [params.verificationId]);

  // Resend countdown
  useEffect(() => {
    if (resendTimer <= 0) return;
    const interval = setInterval(() => {
      setResendTimer((prev) => Math.max(0, prev - 1));
    }, 1000);
    return () => clearInterval(interval);
  }, [resendTimer]);

  const handleCodeChange = (text: string) => {
    const digits = text.replace(/\D/g, '');
    if (digits.length <= CODE_LENGTH) {
      setCode(digits);
      setError('');
    }
  };

  const handleVerify = useCallback(async () => {
    if (code.length !== CODE_LENGTH || locked || loading) return;

    setLoading(true);
    setError('');

    try {
      const credential = auth.PhoneAuthProvider.credential(
        currentVerificationId || params.verificationId,
        code
      );
      await auth().signInWithCredential(credential);
      setVerified(true);
    } catch (err: any) {
      const newAttempts = attempts + 1;
      setAttempts(newAttempts);

      if (newAttempts >= MAX_ATTEMPTS) {
        setLocked(true);
        setError('Too many failed attempts. Please try again later.');
      } else {
        setError("That code didn\u2019t match \u2014 try again.");
      }
      setCode('');
    } finally {
      setLoading(false);
    }
  }, [code, locked, loading, currentVerificationId, params.verificationId, attempts]);

  const handleResend = async () => {
    if (resendTimer > 0 || locked) return;

    try {
      const confirmation = await auth().signInWithPhoneNumber(params.phoneNumber);
      setCurrentVerificationId(confirmation.verificationId);
      setResendTimer(RESEND_COOLDOWN);
      setCode('');
      setError('');
      setAttempts(0);
      setLocked(false);
    } catch {
      setError('Could not resend code. Please try again.');
    }
  };

  const handleContinueAfterVerify = () => {
    if (params.flow === 'signup') {
      router.replace('/(auth)/profile-setup');
    } else {
      // Login flow — go to home
      router.replace('/(tabs)');
    }
  };

  const remainingAttempts = MAX_ATTEMPTS - attempts;
  const displayPhone = params.phoneNumber || '';

  // Verified state — matches screen43 design
  if (verified) {
    return (
      <SafeAreaView className="flex-1 bg-white">
        <View className="flex-1">
          {/* Map placeholder area */}
          <View className="h-[45%] bg-gray-100 items-center justify-center overflow-hidden">
            <View className="w-64 h-64 rounded-full bg-gray-200/60 items-center justify-center">
              <View className="w-40 h-40 rounded-full bg-gray-200 items-center justify-center">
                <Text className="text-3xl">📍</Text>
              </View>
            </View>
          </View>

          {/* Content */}
          <View className="flex-1 px-5 pt-8">
            <Text className="font-sans-medium text-xs text-focker-green tracking-widest uppercase mb-2">
              Verified
            </Text>
            <Text className="font-sans-bold text-3xl text-dark leading-tight mb-3">
              You're in.
            </Text>
            <Text className="font-sans text-base text-gray-500 leading-relaxed">
              Your number is confirmed. Next we'll set your display name and your home block.
            </Text>
          </View>

          {/* Continue CTA */}
          <View className="px-5 pb-8">
            <Pressable
              className="bg-focker-green rounded-full py-4 items-center min-h-[52px] justify-center"
              onPress={handleContinueAfterVerify}
              accessibilityLabel="Continue"
              accessibilityRole="button"
            >
              <Text className="font-sans-bold text-base text-white">Continue</Text>
            </Pressable>
          </View>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-cream">
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        className="flex-1"
      >
        <View className="flex-1 px-5">
          {/* Back */}
          <Pressable
            onPress={() => router.back()}
            className="py-4 min-h-[48px] justify-center"
            accessibilityLabel="Go back"
            accessibilityRole="button"
          >
            <Text className="font-sans text-base text-dark">Back</Text>
          </Pressable>

          {/* Header */}
          <Text className="font-sans-medium text-xs tracking-widest text-focker-green mb-2 uppercase mt-4">
            SMS Code
          </Text>
          <Text className="font-sans-bold text-3xl text-dark mb-3 leading-tight">
            Enter the{'\n'}six-digit code.
          </Text>
          <Text className="font-sans text-base text-gray-500 mb-1">
            We sent it to {displayPhone}. Edit number if this is the wrong phone.
          </Text>

          {/* Edit number link */}
          <Pressable
            onPress={() => router.back()}
            className="mb-6 min-h-[44px] justify-center"
            accessibilityLabel="Edit phone number"
            accessibilityRole="button"
          >
            <Text className="font-sans-bold text-sm text-focker-green">Edit number</Text>
          </Pressable>

          {/* Hidden text input for keyboard */}
          <TextInput
            ref={hiddenInputRef}
            className="absolute opacity-0 h-0 w-0"
            keyboardType="number-pad"
            value={code}
            onChangeText={handleCodeChange}
            maxLength={CODE_LENGTH}
            autoFocus
            editable={!locked}
          />

          {/* Code display boxes */}
          <Pressable
            onPress={() => hiddenInputRef.current?.focus()}
            className="flex-row justify-start gap-3 mb-4"
            accessibilityLabel="OTP code input"
          >
            {Array.from({ length: CODE_LENGTH }).map((_, i) => {
              const isFilled = i < code.length;
              const isActive = i === code.length && !locked;
              const hasError = !!error;

              return (
                <View
                  key={i}
                  className={`w-12 h-14 rounded-xl items-center justify-center ${
                    hasError
                      ? 'bg-red-50 border border-red-200'
                      : isFilled
                      ? 'bg-gray-100 border border-gray-300'
                      : isActive
                      ? 'bg-white border-2 border-dark'
                      : 'bg-gray-100 border border-gray-200'
                  }`}
                >
                  {isFilled ? (
                    <Text className="font-sans-bold text-xl text-dark">{code[i]}</Text>
                  ) : isActive ? (
                    <View className="w-0.5 h-6 bg-dark" />
                  ) : null}
                </View>
              );
            })}
          </Pressable>

          {/* Error + attempts */}
          {error ? (
            <View className="mb-2">
              <Text className="font-sans-bold text-sm text-red-500">{error}</Text>
              {!locked && remainingAttempts > 0 && (
                <Text className="font-sans text-sm text-gray-500 mt-1">
                  {remainingAttempts} attempt{remainingAttempts !== 1 ? 's' : ''} remaining
                </Text>
              )}
            </View>
          ) : null}

          {/* Resend timer */}
          <View className="mb-8">
            {resendTimer > 0 ? (
              <Text className="font-sans text-sm text-gray-500">
                Resend code in {resendTimer}s
              </Text>
            ) : (
              <Pressable
                onPress={handleResend}
                disabled={locked}
                className="min-h-[44px] justify-center"
                accessibilityLabel="Resend verification code"
                accessibilityRole="button"
              >
                <Text
                  className={`font-sans-bold text-sm ${
                    locked ? 'text-gray-400' : 'text-focker-green'
                  }`}
                >
                  Resend code
                </Text>
              </Pressable>
            )}
          </View>

          <View className="flex-1" />

          {/* Continue button — dark bg per design */}
          <Pressable
            onPress={handleVerify}
            disabled={code.length !== CODE_LENGTH || locked || loading}
            className={`h-14 rounded-full items-center justify-center mb-4 ${
              code.length === CODE_LENGTH && !locked && !loading
                ? 'bg-dark'
                : 'bg-dark opacity-40'
            }`}
            accessibilityLabel="Verify code and continue"
            accessibilityRole="button"
          >
            {loading ? (
              <ActivityIndicator color="#ffffff" />
            ) : (
              <Text className="font-sans-bold text-base text-white">Continue</Text>
            )}
          </Pressable>

          <Text className="font-sans text-xs text-gray-400 text-center mb-8">
            Codes auto-fill when available.
          </Text>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
