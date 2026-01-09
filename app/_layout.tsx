import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';

import { useColorScheme } from '@/hooks/use-color-scheme';

import { defaultConfig } from '@tamagui/config/v4';
import { createTamagui } from '@tamagui/core';
import { SafeAreaView } from 'react-native-safe-area-context';
import { TamaguiProvider } from 'tamagui';

export const tamaguiConfig = createTamagui(defaultConfig)


export default function RootLayout() {
  const colorScheme = useColorScheme();

  return (

    <TamaguiProvider config={tamaguiConfig}>
      <StatusBar style="auto" />
      <ThemeProvider value={colorScheme === 'dark' && false ? DarkTheme : DefaultTheme}>
        <SafeAreaView style={{ flex: 1 }}>
          <Stack>
            <Stack.Screen name="index" options={{ headerShown: false }} />
            <Stack.Screen name="Counter" options={{ presentation: 'modal', animation: 'none', headerShown: false }} />
          </Stack>

        </SafeAreaView>
      </ThemeProvider>
    </TamaguiProvider>
  );
}
