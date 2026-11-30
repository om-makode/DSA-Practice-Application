import { router } from 'expo-router';

import { Card, Divider, ListItem, Screen, SectionTitle, T } from '@/components/ui';
import { content } from '@/content';
import { useAppData } from '@/state/AppData';

const GUIDE_ICONS: Record<string, 'compass-outline' | 'map-outline' | 'logo-apple' | 'git-branch-outline' | 'globe-outline'> = {
  'start-here': 'compass-outline',
  roadmap: 'map-outline',
  'swift-toolkit': 'logo-apple',
  'pattern-templates': 'git-branch-outline',
  platforms: 'globe-outline',
};

export default function MoreScreen() {
  const { mocks, contests, checklist } = useAppData();

  return (
    <Screen>
      <SectionTitle>Guides</SectionTitle>
      <Card style={{ paddingVertical: 4 }}>
        {content.guides.map((g) => (
          <ListItem
            key={g.id}
            icon={GUIDE_ICONS[g.id] ?? 'document-text-outline'}
            title={g.title}
            onPress={() => router.push({ pathname: '/guide/[id]', params: { id: g.id } })}
          />
        ))}
      </Card>

      <SectionTitle>Practice logs</SectionTitle>
      <Card style={{ paddingVertical: 4 }}>
        <ListItem
          icon="people-outline"
          title="Mock interviews"
          subtitle={`${mocks.length} logged`}
          onPress={() => router.push('/mocks')}
        />
        <Divider />
        <ListItem
          icon="trophy-outline"
          title="Contests"
          subtitle={`${contests.length} logged`}
          onPress={() => router.push('/contests')}
        />
        <Divider />
        <ListItem
          icon="checkbox-outline"
          title="Checklists"
          subtitle={`${checklist.size} / ${content.checklist.length} done`}
          onPress={() => router.push('/checklist')}
        />
      </Card>

      <SectionTitle>App</SectionTitle>
      <Card style={{ paddingVertical: 4 }}>
        <ListItem icon="settings-outline" title="Settings" onPress={() => router.push('/settings')} />
        <Divider />
        <ListItem
          icon="cloud-upload-outline"
          title="Backup & restore"
          subtitle="Export or import your progress"
          onPress={() => router.push('/backup')}
        />
      </Card>

      <T variant="caption" muted style={{ textAlign: 'center' }}>
        DSA Mastery Tracker · content built {new Date(content.generatedAt).toLocaleDateString()} ·{' '}
        {content.counts.problems} problems
      </T>
    </Screen>
  );
}
