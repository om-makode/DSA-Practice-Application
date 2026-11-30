import { useState } from 'react';
import { Alert } from 'react-native';

import { Button, Card, Chip, Divider, Field, Row, Screen, SectionTitle, SwitchRow, T } from '@/components/ui';
import { content } from '@/content';
import { formatDate, isValidDateKey, isValidTime } from '@/domain/dates';
import type { ThemeSetting } from '@/domain/models';
import { ensureNotificationPermission } from '@/notifications/reminders';
import { useAppData } from '@/state/AppData';
import { useColors } from '@/theme/useColors';

export default function SettingsScreen() {
  const c = useColors();
  const { settings, updateSettings, today } = useAppData();
  const [startDate, setStartDate] = useState(settings.startDate ?? '');
  const [time, setTime] = useState(settings.reminderTime);

  const startValid = startDate === '' || isValidDateKey(startDate);
  const timeValid = isValidTime(time);

  const saveStart = () => {
    if (!startValid) return;
    updateSettings({ startDate: startDate === '' ? null : startDate });
  };

  const toggleReminder = async (enabled: boolean) => {
    if (enabled) {
      const granted = await ensureNotificationPermission();
      if (!granted) {
        Alert.alert('Notifications are off', 'Allow notifications for this app in your phone settings, then try again.');
        return;
      }
    }
    updateSettings({ reminderEnabled: enabled });
  };

  const saveTime = () => {
    if (!timeValid) return;
    const [h, m] = time.split(':');
    const normalised = `${h.padStart(2, '0')}:${m}`;
    setTime(normalised);
    updateSettings({ reminderTime: normalised });
  };

  return (
    <Screen>
      <SectionTitle>Plan</SectionTitle>
      <Card>
        <T variant="subheading">Track</T>
        <Row style={{ flexWrap: 'wrap' }}>
          <Chip label="A · Parallel (24 weeks)" selected={settings.track === 'A'} onPress={() => updateSettings({ track: 'A' })} />
          <Chip label="B · Intensive" selected={settings.track === 'B'} onPress={() => updateSettings({ track: 'B' })} />
        </Row>
        <Divider />
        <Field
          label="Start date (YYYY-MM-DD)"
          value={startDate}
          onChangeText={setStartDate}
          onBlur={saveStart}
          placeholder="e.g. 2026-12-07"
          autoCapitalize="none"
          keyboardType="numbers-and-punctuation"
        />
        {!startValid && (
          <T variant="small" color={c.danger}>
            Use the format YYYY-MM-DD, e.g. 2026-12-07.
          </T>
        )}
        <Row>
          <Button
            compact
            kind="secondary"
            title="Start today"
            onPress={() => {
              setStartDate(today);
              updateSettings({ startDate: today });
            }}
          />
          <Button compact title="Save date" disabled={!startValid} onPress={saveStart} />
        </Row>
        {settings.startDate ? (
          <T variant="small" muted>
            Current start date: {formatDate(settings.startDate)}
          </T>
        ) : null}
      </Card>

      <SectionTitle>Reminders</SectionTitle>
      <Card>
        <SwitchRow
          title="Daily practice reminder"
          subtitle="Shows how many re-solves are due that day"
          value={settings.reminderEnabled}
          onValueChange={toggleReminder}
        />
        <Field
          label="Reminder time (24h, HH:MM)"
          value={time}
          onChangeText={setTime}
          onBlur={saveTime}
          keyboardType="numbers-and-punctuation"
        />
        {!timeValid && (
          <T variant="small" color={c.danger}>
            Use the format HH:MM, e.g. 20:00.
          </T>
        )}
      </Card>

      <SectionTitle>Practice</SectionTitle>
      <Card>
        <SwitchRow
          title="Lock hints for 20 minutes"
          subtitle="Follows the stuck rule: try first, then read the hint"
          value={settings.hintLock}
          onValueChange={(v) => updateSettings({ hintLock: v })}
        />
        <SwitchRow
          title="Show Premium (🔒) problems"
          subtitle="Default for topic lists and suggestions"
          value={settings.showPremium}
          onValueChange={(v) => updateSettings({ showPremium: v })}
        />
        <SwitchRow
          title="Re-solve non-core problems"
          subtitle="One day-30 review for problems without ⭐"
          value={settings.reviewNonCore}
          onValueChange={(v) => updateSettings({ reviewNonCore: v })}
        />
      </Card>

      <SectionTitle>Appearance</SectionTitle>
      <Card>
        <Row>
          {(['system', 'light', 'dark'] as ThemeSetting[]).map((t) => (
            <Chip
              key={t}
              label={t === 'system' ? 'System' : t === 'light' ? 'Light' : 'Dark'}
              selected={settings.theme === t}
              onPress={() => updateSettings({ theme: t })}
            />
          ))}
        </Row>
      </Card>

      <T variant="caption" muted style={{ textAlign: 'center' }}>
        Content: {content.counts.problems} problems ({content.counts.core} core), {content.counts.topics} topics,{' '}
        {content.counts.weeks} weeks. Built {new Date(content.generatedAt).toLocaleString()}.
      </T>
    </Screen>
  );
}
