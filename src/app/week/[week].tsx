import Ionicons from '@expo/vector-icons/Ionicons';
import { router, Stack, useLocalSearchParams } from 'expo-router';
import { useMemo } from 'react';
import { Pressable } from 'react-native';

import { Markdown } from '@/components/Markdown';
import { ProblemRow } from '@/components/ProblemRow';
import { ProgressBar } from '@/components/progress';
import { Card, Empty, ListItem, Row, Screen, SectionTitle, T } from '@/components/ui';
import { content, getProblem, getTopic, getWeek, type Problem } from '@/content';
import { formatDate } from '@/domain/dates';
import { weekDateRange } from '@/domain/plan';
import { countNewInRange, firstCompletionDates, isCompleted, statusOf } from '@/domain/stats';
import { useAppData } from '@/state/AppData';
import { statusColors } from '@/theme/colors';
import { useColors } from '@/theme/useColors';

export default function WeekScreen() {
  const params = useLocalSearchParams<{ week: string }>();
  const n = Number(params.week);
  const w = getWeek(n);
  const c = useColors();
  const { settings, attempts, progress, today, milestones, toggleMilestone } = useAppData();
  const firstDates = useMemo(() => firstCompletionDates(attempts), [attempts]);

  const remainingCore = useMemo(() => {
    if (!w) return [];
    const slugs = new Set<string>();
    for (const id of w.topicIds) for (const s of getTopic(id)?.problemSlugs ?? []) slugs.add(s);
    return [...slugs]
      .map((s) => getProblem(s))
      .filter((p): p is Problem => !!p && p.core && !isCompleted(statusOf(progress, p.slug)))
      .slice(0, 15);
  }, [w, progress]);

  if (!w) return <Empty icon="alert-circle-outline" text="Week not found." />;

  const range = settings.startDate ? weekDateRange(settings.startDate, settings.track, n) : null;
  const done = range ? countNewInRange(firstDates, range.start, range.end) : 0;
  const checkpoint = content.checkpoints.find((cp) => cp.afterWeek === n);
  const milestoneDone = milestones.has(n);

  return (
    <>
      <Stack.Screen options={{ title: `Week ${n}` }} />
      <Screen>
        <Card>
          {range ? (
            <T variant="caption" muted>
              {formatDate(range.start)} – {formatDate(range.end)} · Track {settings.track}
            </T>
          ) : null}
          <T variant="heading">{w.pattern}</T>
          <T muted>
            Sheet {w.sheetRef} · Target: {w.target}
          </T>
          {range && w.targetCount ? (
            <>
              <ProgressBar value={done} max={w.targetCount} />
              <T variant="caption" muted>
                {done} / {w.targetCount} new problems this week
              </T>
            </>
          ) : null}
        </Card>

        {w.milestone ? (
          <Pressable onPress={() => toggleMilestone(n)}>
            <Card>
              <Row gap={10}>
                <Ionicons
                  name={milestoneDone ? 'checkmark-circle' : 'ellipse-outline'}
                  size={26}
                  color={milestoneDone ? statusColors.solved : c.textMuted}
                />
                <Row style={{ flex: 1, flexDirection: 'column', alignItems: 'flex-start' }} gap={2}>
                  <T variant="caption" muted>
                    MILESTONE (tap to mark)
                  </T>
                  <T variant="subheading">{w.milestone}</T>
                </Row>
              </Row>
            </Card>
          </Pressable>
        ) : null}

        {checkpoint && (
          <Card style={{ backgroundColor: c.cardAlt }}>
            <T variant="subheading">{checkpoint.title} at the end of this week</T>
            <T muted>{checkpoint.milestone}</T>
          </Card>
        )}

        {w.topicIds.length > 0 && (
          <>
            <SectionTitle>Topics</SectionTitle>
            <Card style={{ paddingVertical: 4 }}>
              {w.topicIds.map((id) => (
                <ListItem
                  key={id}
                  icon="library-outline"
                  title={getTopic(id)?.title ?? id}
                  subtitle={`${getTopic(id)?.problemSlugs.length ?? 0} problems`}
                  onPress={() => router.push({ pathname: '/topic/[id]', params: { id } })}
                />
              ))}
            </Card>

            <SectionTitle>Core problems left</SectionTitle>
            <Card style={{ paddingVertical: 4 }}>
              {remainingCore.length === 0 ? (
                <Empty icon="trophy-outline" text="All core problems for this week's topics are done." />
              ) : (
                remainingCore.map((p) => (
                  <ProblemRow key={p.slug} problem={p} progress={progress.get(p.slug)} today={today} />
                ))
              )}
            </Card>
          </>
        )}

        <SectionTitle>Daily schedule</SectionTitle>
        <Card>
          <Markdown md={content.dailyScheduleMd} />
        </Card>
      </Screen>
    </>
  );
}
