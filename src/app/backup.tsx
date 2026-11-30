import * as DocumentPicker from 'expo-document-picker';
import { File, Paths } from 'expo-file-system';
import * as Sharing from 'expo-sharing';
import { useState } from 'react';
import { Alert } from 'react-native';

import { Button, Card, Screen, T } from '@/components/ui';
import { BackupError, parseBackup } from '@/domain/backup';
import { useAppData } from '@/state/AppData';
import { useColors } from '@/theme/useColors';

export default function BackupScreen() {
  const c = useColors();
  const { exportBackup, importBackup, updateSettings, settings, today, attempts, progress } = useAppData();
  const [busy, setBusy] = useState(false);

  const onExport = async () => {
    setBusy(true);
    try {
      const data = exportBackup();
      const file = new File(Paths.cache, `dsa-tracker-backup-${today}.json`);
      if (file.exists) file.delete();
      file.create();
      await file.write(JSON.stringify(data, null, 1));
      if (!(await Sharing.isAvailableAsync())) {
        Alert.alert('Sharing is not available on this device.');
        return;
      }
      await Sharing.shareAsync(file.uri, { mimeType: 'application/json', dialogTitle: 'Save your backup' });
      await updateSettings({ lastBackupAt: new Date().toISOString() });
    } catch (e) {
      Alert.alert('Export failed', String(e));
    } finally {
      setBusy(false);
    }
  };

  const onImport = async () => {
    try {
      const result = await DocumentPicker.getDocumentAsync({ type: '*/*', copyToCacheDirectory: true });
      if (result.canceled) return;
      const text = new File(result.assets[0].uri).textSync();
      const data = parseBackup(text);
      const when = data.exportedAt ? new Date(data.exportedAt).toLocaleString() : 'an unknown date';
      Alert.alert(
        'Replace all progress?',
        `This backup is from ${when} and has ${data.progress.length} problems and ${data.attempts.length} attempts.\n\nEverything currently in the app will be replaced.`,
        [
          { text: 'Cancel', style: 'cancel' },
          {
            text: 'Replace',
            style: 'destructive',
            onPress: async () => {
              setBusy(true);
              try {
                await importBackup(data);
                Alert.alert('Restored', 'Your progress has been restored.');
              } catch (e) {
                Alert.alert('Import failed', String(e));
              } finally {
                setBusy(false);
              }
            },
          },
        ],
      );
    } catch (e) {
      Alert.alert('Import failed', e instanceof BackupError ? e.message : String(e));
    }
  };

  return (
    <Screen>
      <Card>
        <T variant="subheading">Export</T>
        <T muted>
          Saves all progress, attempts, notes, mocks, contests and settings to a JSON file. Share it to Google Drive, email
          or Files. Your data only lives on this phone, so do this weekly.
        </T>
        <T variant="small" muted>
          {progress.size} problems tracked · {attempts.length} attempts
        </T>
        <T variant="small" color={settings.lastBackupAt ? c.textMuted : c.danger}>
          Last backup: {settings.lastBackupAt ? new Date(settings.lastBackupAt).toLocaleString() : 'never'}
        </T>
        <Button title="Export backup" icon="cloud-upload-outline" disabled={busy} onPress={onExport} />
      </Card>

      <Card>
        <T variant="subheading">Restore</T>
        <T muted>Pick a backup file exported from this app. It replaces everything currently in the app.</T>
        <Button title="Import backup" icon="cloud-download-outline" kind="secondary" disabled={busy} onPress={onImport} />
      </Card>
    </Screen>
  );
}
