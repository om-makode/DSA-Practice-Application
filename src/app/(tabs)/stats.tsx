import { router } from 'expo-router';
import { useMemo } from 'react';
import { View } from 'react-native';

import { BarChart, Heatmap, HBar } from '@/components/charts';
import { StatusLegend, StatusStackBar } from '@/components/progress';
import { Card, Row, Screen, SectionTitle, Stat, T } from '@/components/ui';
import { content, DIFFICULTY_LABEL, type Difficulty, getProblem } from '@/content';
import { addDays, dateKeyOf, formatDate } from '@/domain/dates';
import {
  avgMinutesByDifficulty,
  countStatuses,
  dueSlugs,
  heatmap,
  isCompleted,
  mockAverages,
  statusOf,
  streak,
  topicStats,
  type TopicStats,
  upcomingReviews,
  weakestTopicId,
  weeklySeries,
} from '@/domain/stats';
import { useAppData } from '@/state/AppData';
import { difficultyColors, statusColors } from '@/theme/colors';
import { useColors } from '@/theme/useColors';

const difficultyOf = (slug: string) => getProblem(slug)?.difficulty;
const TARGET_MIN: Record<Difficulty, number> = { E: 15, M: 30, H: 45 };

export default function StatsScreen() {
  const c = useColors();
  const { progress, attempts, attemptsBySlug, today, mocks } = useAppData();

  const allSlugs = useMemo(() => content.problems.map((p) => p.slug), []);
  const counts = countStatuses(allSlugs, progress);
  const completed = counts.revisit + counts.solved + counts.mastered;

  const byDifficulty = useMemo(() => {
    const result: Record<Difficulty, { total: number; done: number }> = {
      E: { total: 0, done: 0 },
      M: { total: 0, done: 0 },
      H: { total: 0, done: 0 },
    };
    for (const p of content.problems) {
      result[p.difficulty].total += 1;
      if (isCompleted(statusOf(progress, p.slug))) result[p.difficulty].done += 1;
    }
    return result;
  }, [progress]);

  const topicStatMap = useMemo(() => {
    const m = new Map<string, TopicStats>();
    for (const t of content.topics) m.set(t.id, topicStats(t, getProblem, progress, attemptsBySlug));
    return m;
  }, [progress, attemptsBySlug]);
  const weakest = weakestTopicId(topicStatMap);

  const avgAll = avgMinutesByDifficulty(attempts, difficultyOf);
  const avgRecent = avgMinutesByDifficulty(attempts, difficultyOf, addDays(today, -28));
  const weeks = useMemo(() => weeklySeries(attempts, difficultyOf, today, 8), [attempts, today]);
  const heat = useMemo(() => heatmap(attempts, today, 26), [attempts, today]);

  const aloneTotal = attempts.filter((a) => a.outcome === 'alone').length;
  const helpTotal = attempts.filter((a) => a.outcome === 'hint' || a.outcome === 'solution').length;
  const dueNow = dueSlugs(progress, today).length;
  const upcoming = upcomingReviews(progress, today, 7).reduce((s, u) => s + u.count, 0);
  const reviewsLast30 = attempts.filter((a) => a.isReview && dateKeyOf(a.startedAt) >= addDays(today, -30));
  const reviewsPassed = reviewsLast30.filter((a) => a.outcome === 'alone').length;
  const mockAvg = mockAverages(mocks);

  const weekLabel = (k: string) => formatDate(k).replace(' ', ' ');

  return (
    <Screen>
      <Card>
        <Row style={{ justifyContent: 'space-between' }}>
          <T variant="subheading">Overall</T>
          <T muted>
            {completed} / {allSlugs.length} worked through
          </T>
        </Row>
        <StatusStackBar counts={counts} total={allSlugs.length} height={12} />
        <StatusLegend counts={counts} />
        <Row gap={10}>
          <Stat label="day streak" value={streak(attempts, today)} />
          <Stat label="attempts" value={attempts.length} />
          <Stat label="solved alone" value={aloneTotal} color={statusColors.solved} />
          <Stat label="with help" value={helpTotal} color={statusColors.revisit} />
        </Row>
      </Card>

      <SectionTitle>By difficulty</SectionTitle>
      <Card>
        {(['E', 'M', 'H'] as Difficulty[]).map((d) => (
          <View key={d} style={{ gap: 4 }}>
            <HBar
              label={DIFFICULTY_LABEL[d]}
              value={byDifficulty[d].done}
              max={byDifficulty[d].total}
              right={`${byDifficulty[d].done} / ${byDifficulty[d].total}`}
            />
          </View>
        ))}
      </Card>

      <SectionTitle>Average solve time (alone)</SectionTitle>
      <Card>
        {(['E', 'M', 'H'] as Difficulty[]).map((d) => {
          const recent = avgRecent[d];
          const onTarget = recent !== null && recent <= TARGET_MIN[d];
          return (
            <Row key={d} style={{ justifyContent: 'space-between' }}>
              <T style={{ color: difficultyColors[d], fontWeight: '700' }}>{DIFFICULTY_LABEL[d]}</T>
              <T variant="small" muted>
                all-time {avgAll[d] ? `${Math.round(avgAll[d]!)}m` : '–'}
              </T>
              <T variant="small" color={recent === null ? c.textMuted : onTarget ? statusColors.solved : c.danger}>
                last 4 wks {recent ? `${Math.round(recent)}m` : '–'} / {TARGET_MIN[d]}m
              </T>
            </Row>
          );
        })}
      </Card>

      <SectionTitle>Last 8 weeks</SectionTitle>
      <Card>
        <T variant="small" muted>
          Attempts per week
        </T>
        <BarChart data={weeks.map((w) => ({ label: weekLabel(w.weekStart), value: w.attempts }))} />
        <T variant="small" muted style={{ marginTop: 8 }}>
          Average medium time (min), target 30
        </T>
        <BarChart
          data={weeks.map((w) => ({
            label: weekLabel(w.weekStart),
            value: w.avgMediumMinutes,
            color: w.avgMediumMinutes !== null && w.avgMediumMinutes <= 30 ? statusColors.solved : difficultyColors.M,
          }))}
          target={30}
        />
        <T variant="small" muted style={{ marginTop: 8 }}>
          Solved alone (%)
        </T>
        <BarChart
          data={weeks.map((w) => {
            const total = w.alone + w.withHelp;
            return { label: weekLabel(w.weekStart), value: total ? (w.alone / total) * 100 : null, color: statusColors.solved };
          })}
          format={(v) => `${Math.round(v)}%`}
        />
      </Card>

      <SectionTitle>Activity (26 weeks)</SectionTitle>
      <Card>
        <Heatmap columns={heat} />
      </Card>

      <SectionTitle>Re-solves</SectionTitle>
      <Card>
        <Row gap={10}>
          <Stat label="due now" value={dueNow} color={dueNow > 0 ? c.danger : undefined} />
          <Stat label="next 7 days" value={upcoming} />
          <Stat label="done (30 days)" value={reviewsLast30.length} />
          <Stat
            label="passed"
            value={reviewsLast30.length ? `${Math.round((reviewsPassed / reviewsLast30.length) * 100)}%` : '–'}
          />
        </Row>
      </Card>

      <SectionTitle>Topics</SectionTitle>
      <Card>
        {weakest && (
          <T variant="small" color={c.danger}>
            Weakest topic: {content.topics.find((t) => t.id === weakest)?.title} (
            {Math.round((topicStatMap.get(weakest)?.successRate ?? 0) * 100)}% solved alone). Add 3 extra problems from it next
            week.
          </T>
        )}
        {content.topics.map((t) => {
          const s = topicStatMap.get(t.id)!;
          return (
            <HBar
              key={t.id}
              label={t.title}
              value={s.completed}
              max={s.total}
              right={`${s.completed}/${s.total}${s.successRate !== null ? ` · ${Math.round(s.successRate * 100)}% alone` : ''}`}
              highlight={t.id === weakest}
            />
          );
        })}
      </Card>

      <SectionTitle>Mock interviews</SectionTitle>
      <Card>
        {mocks.length === 0 ? (
          <T muted onPress={() => router.push('/mocks')}>
            No mocks logged yet. Log them in More → Mock interviews.
          </T>
        ) : (
          <>
            <T variant="small" muted>
              Average of {mocks.length} mock{mocks.length === 1 ? '' : 's'} (1–4)
            </T>
            {mockAvg.map((m) => (
              <HBar key={m.key} label={m.label} value={m.avg ?? 0} max={4} right={m.avg ? m.avg.toFixed(1) : '–'} highlight={m.avg !== null && m.avg <= 2} />
            ))}
          </>
        )}
      </Card>
    </Screen>
  );
}
