import { Stack, useLocalSearchParams } from 'expo-router';

import { Markdown } from '@/components/Markdown';
import { Empty, Screen } from '@/components/ui';
import { getGuide } from '@/content';

export default function GuideScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const guide = getGuide(id);
  if (!guide) return <Empty icon="alert-circle-outline" text="Guide not found." />;

  return (
    <>
      <Stack.Screen options={{ title: guide.title }} />
      <Screen>
        <Markdown md={guide.md} />
      </Screen>
    </>
  );
}
