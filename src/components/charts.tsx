import { StyleSheet, View } from 'react-native';

import { formatDate } from '@/domain/dates';
import type { HeatmapColumn } from '@/domain/stats';
import { useColors } from '@/theme/useColors';

import { Row, T } from './ui';

export interface BarDatum {
  label: string;
  value: number | null;
  color?: string;
}

/** Simple vertical bar chart. `target` draws a dashed reference line. */
export function BarChart({
  data,
  height = 120,
  target,
  format = (v: number) => String(Math.round(v)),
}: {
  data: BarDatum[];
  height?: number;
  target?: number;
  format?: (v: number) => string;
}) {
  const c = useColors();
  const max = Math.max(1, target ?? 0, ...data.map((d) => d.value ?? 0));
  return (
    <View>
      <View style={{ height, flexDirection: 'row', alignItems: 'flex-end', gap: 6 }}>
        {target !== undefined && (
          <View
            style={[styles.target, { bottom: (target / max) * (height - 16), borderColor: c.danger }]}
            pointerEvents="none"
          />
        )}
        {data.map((d, i) => (
          <View key={i} style={{ flex: 1, alignItems: 'center', justifyContent: 'flex-end', height }}>
            {d.value !== null && d.value > 0 ? (
              <T variant="caption" muted style={{ fontSize: 10 }}>
                {format(d.value)}
              </T>
            ) : null}
            <View
              style={{
                width: '70%',
                height: d.value ? Math.max(2, (d.value / max) * (height - 16)) : 2,
                backgroundColor: d.value ? d.color ?? c.primary : c.chip,
                borderTopLeftRadius: 4,
                borderTopRightRadius: 4,
              }}
            />
          </View>
        ))}
      </View>
      <View style={{ flexDirection: 'row', gap: 6, marginTop: 4 }}>
        {data.map((d, i) => (
          <T key={i} variant="caption" muted style={{ flex: 1, textAlign: 'center', fontSize: 10 }} numberOfLines={1}>
            {d.label}
          </T>
        ))}
      </View>
    </View>
  );
}

/** Horizontal bar used for per-topic percentages. */
export function HBar({ label, value, max, right, highlight }: { label: string; value: number; max: number; right: string; highlight?: boolean }) {
  const c = useColors();
  const pct = max > 0 ? value / max : 0;
  return (
    <View style={{ gap: 3 }}>
      <Row style={{ justifyContent: 'space-between' }}>
        <T variant="small" numberOfLines={1} style={{ flex: 1 }} color={highlight ? c.danger : undefined}>
          {label}
        </T>
        <T variant="caption" muted>
          {right}
        </T>
      </Row>
      <View style={{ height: 6, borderRadius: 3, backgroundColor: c.chip, overflow: 'hidden' }}>
        <View style={{ width: `${pct * 100}%`, height: '100%', backgroundColor: highlight ? c.danger : c.primary }} />
      </View>
    </View>
  );
}

export function Heatmap({ columns }: { columns: HeatmapColumn[] }) {
  const c = useColors();
  const level = (n: number) => (n === 0 ? 0 : n === 1 ? 1 : n <= 3 ? 2 : n <= 5 ? 3 : 4);
  const cell = 11;
  return (
    <View style={{ gap: 6 }}>
      <View style={{ flexDirection: 'row', gap: 3 }}>
        {columns.map((col) => (
          <View key={col.weekStart} style={{ gap: 3 }}>
            {col.days.map((d) => (
              <View
                key={d.key}
                style={{
                  width: cell,
                  height: cell,
                  borderRadius: 2,
                  backgroundColor: d.future ? 'transparent' : c.heat[level(d.count)],
                }}
              />
            ))}
          </View>
        ))}
      </View>
      <Row style={{ justifyContent: 'space-between' }}>
        <T variant="caption" muted>
          {columns.length ? formatDate(columns[0].weekStart) : ''}
        </T>
        <Row gap={3}>
          <T variant="caption" muted>
            less
          </T>
          {c.heat.map((h) => (
            <View key={h} style={{ width: 9, height: 9, borderRadius: 2, backgroundColor: h }} />
          ))}
          <T variant="caption" muted>
            more
          </T>
        </Row>
      </Row>
    </View>
  );
}

const styles = StyleSheet.create({
  target: { position: 'absolute', left: 0, right: 0, borderTopWidth: 1, borderStyle: 'dashed' },
});
