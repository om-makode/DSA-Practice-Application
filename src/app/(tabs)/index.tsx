import { router } from 'expo-router';
import { useMemo } from 'react';
import { View } from 'react-native';

import { ProblemRow } from '@/components/ProblemRow';
import { ProgressBar } from '@/components/progress';
import { Button, Card, Empty, Row, Screen, SectionTitle, Stat, T } from '@/components/ui';
import { content, getProblem, getTopic, getWeek } from '@/content';
import { addDays, diffDays, formatDate, fromDateKey, startOfWeek } from '@/domain/dates';
import { currentPlanWeek, TOTAL_WEEKS } from '@/domain/plan';
import {
  avgMinutesByDifficulty,
  countNewInRange,
  dueSlugs,
  firstCompletionDates,
  isCompleted,
  statusOf,
  streak,
  upcomingReviews,
} from '@/domain/stats';
import { useAppData } from '@/state/AppData';
import { useColors } from '@/theme/useColors';

const difficultyOf = (slug: string) => getProblem(slug)?.difficulty;

export default function TodayScreen() {
  const c = useColors();
  const { today, progress, attempts, settings } = useAppData();

  const week = currentPlanWeek(settings.startDate, settings.track, today);
  const planWeek = week && week >= 1 && week <= TOTAL_WEEKS ? getWeek(week) : undefined;

  const firstDates = useMemo(() => firstCompletionDates(attempts), [attempts]);
  const weekStart = startOfWeek(today);
  const newThisWeek = countNewInRange(firstDates, weekStart, addDays(weekStart, 6));
  const weeklyTarget = planWeek?.targetCount ?? 10;

  const due = useMemo(() => dueSlugs(progress, today), [progress, today]);
  const upcoming = useMemo(() => upcomingReviews(progress, today, 7), [progress, today]);
  const upcomingTotal = upcoming.reduce((s, u) => s + u.count, 0);
  const attempting = useMemo(
    () => [...progress.values()].filter((p) => p.status === 'attempting').map((p) => p.slug),
    [progress],
  );

  const suggested = useMemo(() => {
    const slugs: string[] = [];
    const topicIds = planWeek?.topicIds.length ? planWeek.topicIds : content.topics.map((t) => t.id);
    for (const id of topicIds) for (const s of getTopic(id)?.problemSlugs ?? []) if (!slugs.includes(s)) slugs.push(s);
    return slugs
      .map((s) => getProblem(s)!)
      .filter((p) => p && statusOf(progress, p.slug) === 'todo' && (settings.showPremium || !p.premium))
      .sort((a, b) => Number(b.core) - Number(a.core))
      .slice(0, 5);
  }, [planWeek, progress, settings.showPremium]);

  const completed = [...progress.values()].filter((p) => isCompleted(p.status)).length;
  const mediums = [...progress.values()].filter((p) => isCompleted(p.status) && difficultyOf(p.slug) === 'M').length;
  const avgThisWeek = avgMinutesByDifficulty(attempts, difficultyOf, weekStart).M;
  const currentStreak = streak(attempts, today);

  const backupDue =
    attempts.length >= 5 &&
    (!settings.lastBackupAt || diffDays(settings.lastBackupAt.slice(0, 10), today) >= 7);

  const dateLabel = fromDateKey(today).toLocaleDateString(undefined, { weekday: 'long', day: 'numeric', month: 'long' });

  return (
      <Screen>
        <View style={{ gap: 2 }}>
          <T variant="caption" muted>
            {dateLabel}
          </T>
          <T variant="title">Today</T>
        </View>

        {/* Plan week */}
        {!settings.startDate ? (
          <Card>
            <T variant="subheading">Set your start date</T>
            <T muted>Pick the day you start the 24-week plan. The app then shows your current week, targets and suggestions.</T>
            <Button title="Open settings" icon="settings-outline" onPress={() => router.push('/settings')} />
          </Card>
        ) : week === 0 ? (
          <Card>
            <T variant="subheading">The plan starts on {formatDate(settings.startDate)}</T>
            <T muted>Until then, finish the Week 0 checklist (Swift toolkit + tracker setup).</T>
            <Button title="Week 0 checklist" kind="secondary" onPress={() => router.push('/checklist')} />
          </Card>
        ) : planWeek ? (
          <Card>
            <Row style={{ justifyContent: 'space-between' }}>
              <T variant="caption" muted>
                WEEK {planWeek.week} OF {TOTAL_WEEKS} · TRACK {settings.track}
              </T>
              <Button
                compact
                kind="ghost"
                title="Open"
                onPress={() => router.push({ pathname: '/week/[week]', params: { week: String(planWeek.week) } })}
              />
            </Row>
            <T variant="heading">{planWeek.pattern}</T>
            {planWeek.milestone ? <T muted>Milestone: {planWeek.milestone}</T> : null}
            <View style={{ gap: 6 }}>
              <Row style={{ justifyContent: 'space-between' }}>
                <T variant="small">New problems this week</T>
                <T variant="small" muted>
                  {newThisWeek} / {weeklyTarget}
                </T>
              </Row>
              <ProgressBar value={newThisWeek} max={weeklyTarget} />
            </View>
          </Card>
        ) : (
          <Card>
            <T variant="subheading">Plan complete: maintenance mode</T>
            <T muted>1 problem a day, 1 contest a week, and re-solve the ⭐ problems marked Revisit.</T>
          </Card>
        )}

        {/* Quick stats */}
        <Card>
          <Row gap={10}>
            <Stat label="day streak" value={currentStreak} color={currentStreak > 0 ? '#F07A22' : undefined} />
            <Stat label={`of ${content.counts.problems} done`} value={completed} />
            <Stat label="mediums" value={mediums} />
            <Stat label="avg medium (wk)" value={avgThisWeek ? `${Math.round(avgThisWeek)}m` : '–'} />
          </Row>
        </Card>

        {backupDue && (
          <Card style={{ borderColor: c.primary }}>
            <T variant="subheading">Time for a backup</T>
            <T muted>Your progress only lives on this phone. Export a backup file weekly.</T>
            <Button title="Back up now" icon="cloud-upload-outline" kind="secondary" onPress={() => router.push('/backup')} />
          </Card>
        )}

        {/* Re-solves */}
        <SectionTitle
          right={
            <T variant="caption" muted>
              {upcomingTotal} in the next 7 days
            </T>
          }>
          Re-solves due ({due.length})
        </SectionTitle>
        <Card style={{ paddingVertical: 4 }}>
          {due.length === 0 ? (
            <Empty icon="checkmark-done-outline" text="No re-solves due. Nice!" />
          ) : (
            due.map((slug) => (
              <ProblemRow key={slug} problem={getProblem(slug)!} progress={progress.get(slug)} today={today} showDue />
            ))
          )}
        </Card>

        {attempting.length > 0 && (
          <>
            <SectionTitle>Continue</SectionTitle>
            <Card style={{ paddingVertical: 4 }}>
              {attempting.map((slug) => (
                <ProblemRow key={slug} problem={getProblem(slug)!} progress={progress.get(slug)} today={today} />
              ))}
            </Card>
          </>
        )}

        <SectionTitle>Suggested next</SectionTitle>
        <Card style={{ paddingVertical: 4 }}>
          {suggested.length === 0 ? (
            <Empty text="Everything in this week's topics is started. Pick from the Topics tab." />
          ) : (
            suggested.map((p) => (
              <ProblemRow
                key={p.slug}
                problem={p}
                progress={progress.get(p.slug)}
                today={today}
                subtitle={getTopic(p.topicIds[0])?.title}
              />
            ))
          )}
        </Card>
      </Screen>
  );
}

