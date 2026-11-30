import { DarkTheme, DefaultTheme, Stack, ThemeProvider } from 'expo-router';
import { SQLiteProvider } from 'expo-sqlite';
import { StatusBar } from 'expo-status-bar';
import { ActivityIndicator, View } from 'react-native';

import { migrateDbIfNeeded } from '@/db/migrate';
import { AppDataProvider, useAppData } from '@/state/AppData';
import { useColors, useIsDark } from '@/theme/useColors';

export default function RootLayout() {
  return (
    <SQLiteProvider databaseName="dsa-tracker.db" onInit={migrateDbIfNeeded}>
      <AppDataProvider>
        <ThemedStack />
      </AppDataProvider>
    </SQLiteProvider>
  );
}

function ThemedStack() {
  const dark = useIsDark();
  const c = useColors();
  const { ready } = useAppData();

  const base = dark ? DarkTheme : DefaultTheme;
  const navTheme = {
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

  if (!ready) {
    return (
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: c.background }}>
        <ActivityIndicator color={c.primary} />
      </View>
    );
  }

  return (
    <ThemeProvider value={navTheme}>
      <StatusBar style={dark ? 'light' : 'dark'} />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: c.card },
          headerTintColor: c.text,
          contentStyle: { backgroundColor: c.background },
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
  );
}
