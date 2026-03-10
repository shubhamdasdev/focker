import { Stack } from 'expo-router';
import { useFonts, DMSans_400Regular, DMSans_500Medium, DMSans_700Bold } from '@expo-google-fonts/dm-sans';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect } from 'react';
import '../global.css';

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [fontsLoaded] = useFonts({
    DMSans_400Regular,
    DMSans_500Medium,
    DMSans_700Bold,
  });

  useEffect(() => {
    if (fontsLoaded) SplashScreen.hideAsync();
  }, [fontsLoaded]);

  if (!fontsLoaded) return null;

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="(auth)" />
      <Stack.Screen name="(tabs)" />
      <Stack.Screen name="item/[id]" />
      <Stack.Screen name="list/camera" options={{ presentation: 'fullScreenModal' }} />
      <Stack.Screen name="list/ai-identifying" options={{ presentation: 'fullScreenModal' }} />
      <Stack.Screen name="list/low-confidence" options={{ presentation: 'fullScreenModal' }} />
      <Stack.Screen name="list/draft" options={{ presentation: 'fullScreenModal' }} />
    </Stack>
  );
}
