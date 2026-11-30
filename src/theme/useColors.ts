import { useColorScheme } from 'react-native';

import { useAppData } from '@/state/AppData';

import { type Palette, palettes } from './colors';

export function useIsDark(): boolean {
  const system = useColorScheme();
  const { settings } = useAppData();
  if (settings.theme === 'light') return false;
  if (settings.theme === 'dark') return true;
  return system === 'dark';
}

export function useColors(): Palette {
  return palettes[useIsDark() ? 'dark' : 'light'];
}
