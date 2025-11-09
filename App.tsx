import { useFonts, Mulish_400Regular, Mulish_700Bold } from '@expo-google-fonts/mulish';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect } from 'react';
import { View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import Onboarding from './components/Onboarding';

SplashScreen.preventAutoHideAsync();

export default function App() {
  const [fontsLoaded] = useFonts({
    Mulish_400Regular,
    Mulish_700Bold,
  });

  useEffect(() => {
    if (fontsLoaded) {
      SplashScreen.hideAsync();
    }
  }, [fontsLoaded]);

  if (!fontsLoaded) {
    return null; // Don’t render UI until fonts are loaded
  }

  return (
    <SafeAreaProvider>
      <Onboarding />
      <StatusBar style="auto" />
    </SafeAreaProvider>
  );
}
