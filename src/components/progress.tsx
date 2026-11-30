import { View } from 'react-native';

import type { Status } from '@/domain/models';
import type { StatusCounts } from '@/domain/stats';
import { statusColors } from '@/theme/colors';
import { useColors } from '@/theme/useColors';

import { StatusDot } from './badges';
import { Row, T } from './ui';

export function ProgressBar({ value, max, color, height = 8 }: { value: number; max: number; color?: string; height?: number }) {
  const c = useColors();
  const pct = max > 0 ? Math.min(1, value / max) : 0;
  return (
    <View style={{ height, borderRadius: height / 2, backgroundColor: c.chip, overflow: 'hidden' }}>
      <View style={{ width: `${pct * 100}%`, height: '100%', backgroundColor: color ?? c.primary }} />
    </View>
  );
}

const STACK_ORDER: Status[] = ['mastered', 'solved', 'revisit', 'attempting'];

/** One bar split by status (mastered → solved → revisit → attempting). */
export function StatusStackBar({ counts, total, height = 8 }: { counts: StatusCounts; total: number; height?: number }) {
  const c = useColors();
  return (
    <View style={{ height, borderRadius: height / 2, backgroundColor: c.chip, overflow: 'hidden', flexDirection: 'row' }}>
      {STACK_ORDER.map((s) =>
        counts[s] > 0 ? (
          <View key={s} style={{ width: `${(counts[s] / Math.max(total, 1)) * 100}%`, backgroundColor: statusColors[s] }} />
        ) : null,
      )}
    </View>
  );
}

export function StatusLegend({ counts }: { counts: StatusCounts }) {
  return (
    <Row style={{ flexWrap: 'wrap' }} gap={12}>
      {(['mastered', 'solved', 'revisit', 'attempting', 'todo'] as Status[]).map((s) => (
        <Row key={s} gap={4}>
          <StatusDot status={s} size={8} />
          <T variant="caption" muted>
            {counts[s]} {s === 'todo' ? 'to do' : s}
          </T>
        </Row>
      ))}
    </Row>
  );
}
