import { DarkTheme, DefaultTheme, Stack, ThemeProvider } from 'expo-router';
import { SQLiteProvider } from 'expo-sqlite';
import { StatusBar } from 'expo-status-bar';
import * as SystemUI from 'expo-system-ui';
import { useEffect, useMemo } from 'react';
import { ActivityIndicator, useColorScheme, View } from 'react-native';

import { migrateDbIfNeeded } from '@/db/migrate';
import { AppDataProvider, useAppData } from '@/state/AppData';
import { palettes } from '@/theme/colors';
import { useColors, useIsDark } from '@/theme/useColors';

export default function RootLayout() {
  const systemDark = useColorScheme() === 'dark';
  const bootBg = systemDark ? palettes.dark.background : palettes.light.background;

  return (
    <View style={{ flex: 1, backgroundColor: bootBg }}>
      <SQLiteProvider databaseName="dsa-tracker.db" onInit={migrateDbIfNeeded}>
        <AppDataProvider>
          <ThemedStack />
        </AppDataProvider>
      </SQLiteProvider>
    </View>
  );
}

function ThemedStack() {
  const dark = useIsDark();
  const c = useColors();
  const { ready } = useAppData();

  useEffect(() => {
    // Keep the native root window background matched to the active theme so
    // screen transitions and system bars never flash white.
    SystemUI.setBackgroundColorAsync(c.background).catch(() => {});
  }, [c.background]);

  const navTheme = useMemo(() => {
    const base = dark ? DarkTheme : DefaultTheme;
    return {
      ...base,
      colors: {
        ...base.colors,
        background: c.background,
        card: c.card,
        text: c.text,
        border: c.border,
        primary: c.primary,
      },
    };
  }, [dark, c]);

  return (
    <View style={{ flex: 1, backgroundColor: c.background }}>
      <StatusBar style={dark ? 'light' : 'dark'} />
      {!ready ? (
        <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: c.background }}>
          <ActivityIndicator color={c.primary} />
        </View>
      ) : (
        <ThemeProvider value={navTheme}>
          <Stack
            screenOptions={{
              headerStyle: { backgroundColor: c.card },
              headerTintColor: c.text,
              headerTitleStyle: { color: c.text },
              headerShadowVisible: false,
              contentStyle: { backgroundColor: c.background },
              animation: 'ios_from_right',
              statusBarStyle: dark ? 'light' : 'dark',
              headerBackTitle: 'Back',
            }}>
            <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
            <Stack.Screen name="problem/[slug]" options={{ title: 'Problem' }} />
            <Stack.Screen name="topic/[id]" options={{ title: 'Topic' }} />
            <Stack.Screen name="week/[week]" options={{ title: 'Week' }} />
            <Stack.Screen name="guide/[id]" options={{ title: 'Guide' }} />
            <Stack.Screen name="mocks" options={{ title: 'Mock interviews' }} />
            <Stack.Screen name="contests" options={{ title: 'Contests' }} />
            <Stack.Screen name="checklist" options={{ title: 'Checklists' }} />
            <Stack.Screen name="settings" options={{ title: 'Settings' }} />
            <Stack.Screen name="backup" options={{ title: 'Backup & restore' }} />
          </Stack>
        </ThemeProvider>
      )}
    </View>
  );
}
