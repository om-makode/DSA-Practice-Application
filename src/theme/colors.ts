import { Platform } from 'react-native';

import type { Difficulty } from '@/content/types';
import type { Status } from '@/domain/models';

export interface Palette {
  background: string;
  card: string;
  cardAlt: string;
  text: string;
  textMuted: string;
  border: string;
  primary: string;
  onPrimary: string;
  danger: string;
  chip: string;
  code: string;
  heat: [string, string, string, string, string];
}

export const palettes: Record<'light' | 'dark', Palette> = {
  light: {
    background: '#F5F6F8',
    card: '#FFFFFF',
    cardAlt: '#EEF0F4',
    text: '#111318',
    textMuted: '#5E6470',
    border: '#E2E4E9',
    primary: '#3B6FF5',
    onPrimary: '#FFFFFF',
    danger: '#D93A3A',
    chip: '#EBEDF1',
    code: '#F0F2F5',
    heat: ['#E6E8EC', '#BFD7FF', '#86B1FF', '#4C86F5', '#2456C9'],
  },
  dark: {
    background: '#0D0E11',
    card: '#17191E',
    cardAlt: '#1F2228',
    text: '#F2F3F5',
    textMuted: '#9BA1AC',
    border: '#2A2D34',
    primary: '#6E95FF',
    onPrimary: '#0D0E11',
    danger: '#FF6B6B',
    chip: '#24272E',
    code: '#1C1F25',
    heat: ['#22252B', '#1E3A6E', '#2853A3', '#3B73DB', '#7AA3FF'],
  },
};

export const statusColors: Record<Status, string> = {
  todo: '#9AA0A6',
  attempting: '#E0A100',
  revisit: '#F07A22',
  solved: '#2EA043',
  mastered: '#8957E5',
};

export const difficultyColors: Record<Difficulty, string> = {
  E: '#2EA043',
  M: '#D99A00',
  H: '#D93A3A',
};

export const MONO_FONT = Platform.select({ ios: 'Menlo', default: 'monospace' });
