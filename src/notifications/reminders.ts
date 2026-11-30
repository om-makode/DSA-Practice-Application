import {
  AndroidImportance,
  cancelAllScheduledNotificationsAsync,
  getPermissionsAsync,
  requestPermissionsAsync,
  SchedulableTriggerInputTypes,
  scheduleNotificationAsync,
  setNotificationChannelAsync,
  setNotificationHandler,
} from 'expo-notifications';
import { Platform } from 'react-native';

import { addDays, fromDateKey } from '@/domain/dates';
import type { Progress } from '@/domain/models';

const CHANNEL_ID = 'reminders';
const DAYS_AHEAD = 7;

let handlerConfigured = false;

export function configureNotificationHandler(): void {
  if (handlerConfigured || Platform.OS === 'web') return;
  handlerConfigured = true;
  setNotificationHandler({
    handleNotification: async () => ({
      shouldPlaySound: false,
      shouldSetBadge: false,
      shouldShowBanner: true,
      shouldShowList: true,
    }),
  });
}

/** Creates the Android channel (needed before the permission prompt on Android 13+) and asks for permission. */
export async function ensureNotificationPermission(): Promise<boolean> {
  if (Platform.OS === 'web') return false;
  try {
    if (Platform.OS === 'android') {
      await setNotificationChannelAsync(CHANNEL_ID, {
        name: 'Daily practice reminders',
        importance: AndroidImportance.DEFAULT,
      });
    }
    const current = await getPermissionsAsync();
    if (current.granted) return true;
    const requested = await requestPermissionsAsync();
    return requested.granted;
  } catch (e) {
    console.warn('Notification permission failed', e);
    return false;
  }
}

interface ScheduleInput {
  enabled: boolean;
  time: string; // "HH:MM"
  today: string;
  progress: Iterable<Progress>;
}

/**
 * Repeating notifications can't change their text, so instead one notification is scheduled
 * for each of the next 7 days with that day's real re-solve count. This runs again every time
 * the app opens or progress changes, so the window keeps moving forward.
 */
export async function scheduleReminders({ enabled, time, today, progress }: ScheduleInput): Promise<void> {
  if (Platform.OS === 'web') return;
  try {
    await cancelAllScheduledNotificationsAsync();
    if (!enabled) return;

    const [hour, minute] = time.split(':').map(Number);
    const items = [...progress].filter((p) => p.stage > 0 && p.nextReviewAt);
    const now = Date.now();

    for (let i = 0; i <= DAYS_AHEAD; i++) {
      const dayKey = addDays(today, i);
      const date = fromDateKey(dayKey);
      date.setHours(hour, minute, 0, 0);
      if (date.getTime() <= now) continue;

      const due = items.filter((p) => (p.nextReviewAt as string) <= dayKey).length;
      const isSunday = date.getDay() === 0;
      let body =
        due > 0
          ? `${due} re-solve${due === 1 ? '' : 's'} due. Clear them, then do today's new problems.`
          : "Time for today's DSA practice (45 min).";
      if (isSunday) body += ' Sunday: revision day. Export a backup too.';
      if (i === DAYS_AHEAD) body = "You haven't opened the tracker in a week. Keep the streak going!";

      await scheduleNotificationAsync({
        content: { title: 'DSA practice', body },
        trigger: {
          type: SchedulableTriggerInputTypes.DATE,
          date,
          channelId: CHANNEL_ID,
        },
      });
    }
  } catch (e) {
    console.warn('Scheduling reminders failed', e);
  }
}
