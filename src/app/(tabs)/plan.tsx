import Ionicons from '@expo/vector-icons/Ionicons';
import { router } from 'expo-router';
import { Fragment, useMemo } from 'react';
import { Pressable, View } from 'react-native';

import { ProgressBar } from '@/components/progress';
import { Button, Card, Chip, Row, Screen, SectionTitle, T } from '@/components/ui';
import { content, getProblem } from '@/content';
import { formatDate } from '@/domain/dates';
import { currentPlanMonth, currentPlanWeek, monthEnd, TOTAL_WEEKS, weekDateRange } from '@/domain/plan';
import { completedUpTo, countNewInRange, firstCompletionDates } from '@/domain/stats';
import { useAppData } from '@/state/AppData';
import { statusColors } from '@/theme/colors';
import { useColors } from '@/theme/useColors';

const difficultyOf = (slug: string) => getProblem(slug)?.difficulty;

export default function PlanScreen() {
  const c = useColors();
  const { settings, updateSettings, today, attempts, milestones } = useAppData();
  const firstDates = useMemo(() => firstCompletionDates(attempts), [attempts]);
  const current = currentPlanWeek(settings.startDate, settings.track, today);
  const currentMonth = currentPlanMonth(settings.startDate, today);

  return (
    <Screen>
      <Card>
        <T variant="subheading">Track</T>
        <Row>
          <Chip label="A · Parallel (24 weeks)" selected={settings.track === 'A'} onPress={() => updateSettings({ track: 'A' })} />
          <Chip label="B · Intensive (~15 weeks)" selected={settings.track === 'B'} onPress={() => updateSettings({ track: 'B' })} />
        </Row>
        <T variant="small" muted>
          {settings.track === 'A'
            ? '45–60 min on weekdays + ~2 hours on weekend days, alongside the iOS plan.'
            : '2–2.5 hours daily. Same week order, about 1.6 plan weeks per calendar week.'}
        </T>
        {settings.startDate ? (
          <T variant="small">
            Started {formatDate(settings.startDate)}
            {current && current >= 1 && current <= TOTAL_WEEKS ? ` · you are in week ${current}` : ''}
            {current && current > TOTAL_WEEKS ? ' · plan complete' : ''}
          </T>
        ) : (
          <Button title="Set start date" icon="calendar-outline" kind="secondary" onPress={() => router.push('/settings')} />
        )}
      </Card>

      <SectionTitle>Weeks</SectionTitle>
      {content.weeks.map((w) => {
        const isCurrent = current === w.week;
        const range = settings.startDate ? weekDateRange(settings.startDate, settings.track, w.week) : null;
        const started = range ? range.start <= today : false;
        const done = range ? countNewInRange(firstDates, range.start, range.end) : 0;
        const checkpoint = content.checkpoints.find((cp) => cp.afterWeek === w.week);
        return (
          <Fragment key={w.week}>
            <Pressable
              onPress={() => router.push({ pathname: '/week/[week]', params: { week: String(w.week) } })}
              style={({ pressed }) => ({ opacity: pressed ? 0.7 : 1 })}>
              <Card style={isCurrent ? { borderColor: c.primary, borderWidth: 2 } : undefined}>
                <Row style={{ justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <View style={{ flex: 1, gap: 2 }}>
                    <T variant="caption" color={isCurrent ? c.primary : c.textMuted}>
                      WEEK {w.week}
                      {isCurrent ? ' · NOW' : ''}
                      {range ? ` · ${formatDate(range.start)}–${formatDate(range.end)}` : ''}
                    </T>
                    <T variant="subheading">{w.pattern}</T>
                    {w.milestone ? (
                      <T variant="small" muted>
                        {w.milestone}
                      </T>
                    ) : null}
                  </View>
                  <Ionicons
                    name={milestones.has(w.week) ? 'checkmark-circle' : 'ellipse-outline'}
                    size={22}
                    color={milestones.has(w.week) ? statusColors.solved : c.textMuted}
                  />
                </Row>
                {started && w.targetCount ? (
                  <View style={{ gap: 4 }}>
                    <ProgressBar value={done} max={w.targetCount} />
                    <T variant="caption" muted>
                      {done} / {w.targetCount} new problems
                    </T>
                  </View>
                ) : (
                  <T variant="caption" muted>
                    Target: {w.target}
                  </T>
                )}
              </Card>
            </Pressable>
            {checkpoint && (
              <Card style={{ backgroundColor: c.cardAlt }}>
                <Row>
                  <Ionicons name="flag" size={18} color={c.primary} />
                  <T variant="subheading">{checkpoint.title}</T>
                </Row>
                <T variant="small" muted>
                  {checkpoint.milestone}
                </T>
                <Button compact kind="secondary" title="Log a mock" onPress={() => router.push('/mocks')} />
              </Card>
            )}
          </Fragment>
        );
      })}

      <SectionTitle>Monthly targets</SectionTitle>
      <Card>
        <Row>
          <T variant="caption" muted style={{ flex: 0.6 }}>
            Month
          </T>
          <T variant="caption" muted style={{ flex: 1 }}>
            Total
          </T>
          <T variant="caption" muted style={{ flex: 1 }}>
            Mediums
          </T>
          <T variant="caption" muted style={{ flex: 1 }}>
            Hards
          </T>
        </Row>
        {content.monthlyTargets.map((m) => {
          const reached = settings.startDate && currentMonth !== null && currentMonth >= m.month;
          const actual = reached ? completedUpTo(firstDates, difficultyOf, monthEnd(settings.startDate!, m.month)) : null;
          const cell = (target: number | null, value: number | undefined) => (
            <T variant="small" style={{ flex: 1 }} color={value !== undefined && target !== null && value >= target ? statusColors.solved : undefined}>
              {value !== undefined ? `${value} / ` : ''}
              {target ?? '–'}
            </T>
          );
          return (
            <Row key={m.month} style={{ paddingVertical: 4 }}>
              <T variant="small" style={{ flex: 0.6 }} color={currentMonth === m.month ? c.primary : undefined}>
                {m.month}
              </T>
              {cell(m.total, actual?.total)}
              {cell(m.mediums, actual?.mediums)}
              {cell(m.hards, actual?.hards)}
            </Row>
          );
        })}
        <T variant="caption" muted>
          Shown as “yours / target” once a month has started. Counts problems worked through (alone or with help).
        </T>
      </Card>
    </Screen>
  );
}
