import Ionicons from '@expo/vector-icons/Ionicons';
import { router } from 'expo-router';
import { memo } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import type { Problem } from '@/content';
import { formatRelative } from '@/domain/dates';
import type { Progress } from '@/domain/models';
import { statusColors } from '@/theme/colors';
import { useColors } from '@/theme/useColors';

import { CoreStar, DifficultyChip, PremiumLock, StatusBadge } from './badges';
import { Row, T } from './ui';

interface Props {
  problem: Problem;
  progress: Progress | undefined;
  today: string;
  showDue?: boolean;
  subtitle?: string;
}

function ProblemRowInner({ problem, progress, today, showDue, subtitle }: Props) {
  const c = useColors();
  const status = progress?.status ?? 'todo';
  const due = progress?.stage && progress.nextReviewAt ? progress.nextReviewAt : null;
  const overdue = due !== null && due <= today;

  return (
    <Pressable
      onPress={() => router.push({ pathname: '/problem/[slug]', params: { slug: problem.slug } })}
      style={({ pressed }) => [styles.row, { borderBottomColor: c.border, opacity: pressed ? 0.6 : 1 }]}>
      <View style={[styles.bar, { backgroundColor: statusColors[status] }]} />
      <View style={{ flex: 1, gap: 3 }}>
        <Row gap={6}>
          <T variant="caption" muted>
            #{problem.number}
          </T>
          {problem.core && <CoreStar />}
          {problem.premium && <PremiumLock />}
        </Row>
        <T variant="subheading" numberOfLines={2}>
          {problem.title}
        </T>
        <Row gap={6} style={{ flexWrap: 'wrap' }}>
          <DifficultyChip difficulty={problem.difficulty} />
          {status !== 'todo' && <StatusBadge status={status} />}
          {showDue && due && (
            <T variant="caption" color={overdue ? c.danger : c.textMuted}>
              re-solve {formatRelative(due, today)}
            </T>
          )}
          {subtitle ? (
            <T variant="caption" muted>
              {subtitle}
            </T>
          ) : null}
        </Row>
      </View>
      <Ionicons name="chevron-forward" size={18} color={c.textMuted} />
    </Pressable>
  );
}

export const ProblemRow = memo(ProblemRowInner);

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingVertical: 10,
    paddingRight: 4,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  bar: { width: 4, alignSelf: 'stretch', borderRadius: 2 },
});
