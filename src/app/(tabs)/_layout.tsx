import Ionicons from '@expo/vector-icons/Ionicons';
import { Tabs } from 'expo-router';

import type { IconName } from '@/components/ui';
import { useColors } from '@/theme/useColors';

const TABS: { name: string; title: string; icon: IconName; iconActive: IconName }[] = [
  { name: 'index', title: 'Today', icon: 'today-outline', iconActive: 'today' },
  { name: 'topics', title: 'Topics', icon: 'library-outline', iconActive: 'library' },
  { name: 'plan', title: 'Plan', icon: 'calendar-outline', iconActive: 'calendar' },
  { name: 'stats', title: 'Stats', icon: 'stats-chart-outline', iconActive: 'stats-chart' },
  { name: 'more', title: 'More', icon: 'ellipsis-horizontal-circle-outline', iconActive: 'ellipsis-horizontal-circle' },
];

export default function TabLayout() {
  const c = useColors();
  return (
    <Tabs
      detachInactiveScreens={false}
      screenOptions={{
        lazy: false,
        tabBarActiveTintColor: c.primary,
        tabBarInactiveTintColor: c.textMuted,
        tabBarStyle: { backgroundColor: c.card, borderTopColor: c.border },
        headerStyle: { backgroundColor: c.card },
        headerTintColor: c.text,
        headerShadowVisible: false,
        sceneStyle: { backgroundColor: c.background },
      }}>
      {TABS.map((t) => (
        <Tabs.Screen
          key={t.name}
          name={t.name}
          options={{
            title: t.title,
            tabBarIcon: ({ color, focused, size }) => (
              <Ionicons
                name={focused ? t.iconActive : t.icon}
                size={size}
                color={typeof color === 'string' ? color : focused ? c.primary : c.textMuted}
              />
            ),
          }}
        />
      ))}
    </Tabs>
  );
}
