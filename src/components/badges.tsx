import Ionicons from '@expo/vector-icons/Ionicons';
import { StyleSheet, Text, View } from 'react-native';

import { DIFFICULTY_LABEL, type Difficulty } from '@/content';
import { STATUS_LABEL, STATUSES, type Status } from '@/domain/models';
import { difficultyColors, statusColors } from '@/theme/colors';
import { useColors } from '@/theme/useColors';

import { Chip, Row } from './ui';

export function DifficultyChip({ difficulty, short }: { difficulty: Difficulty; short?: boolean }) {
  const color = difficultyColors[difficulty];
  return (
    <View style={[styles.pill, { borderColor: color }]}>
      <Text style={{ color, fontSize: 11, fontWeight: '700' }}>{short ? difficulty : DIFFICULTY_LABEL[difficulty]}</Text>
    </View>
  );
}

export function StatusDot({ status, size = 10 }: { status: Status; size?: number }) {
  return <View style={{ width: size, height: size, borderRadius: size / 2, backgroundColor: statusColors[status] }} />;
}

export function StatusBadge({ status }: { status: Status }) {
  const color = statusColors[status];
  return (
    <View style={[styles.pill, { backgroundColor: `${color}22`, borderColor: `${color}66` }]}>
      <Text style={{ color, fontSize: 11, fontWeight: '700' }}>{STATUS_LABEL[status]}</Text>
    </View>
  );
}

export function CoreStar() {
  return <Ionicons name="star" size={13} color="#E0A100" accessibilityLabel="Core problem" />;
}

export function PremiumLock() {
  const c = useColors();
  return <Ionicons name="lock-closed" size={12} color={c.textMuted} accessibilityLabel="LeetCode Premium" />;
}

export function StatusPicker({ value, onChange }: { value: Status; onChange: (s: Status) => void }) {
  return (
    <Row style={{ flexWrap: 'wrap' }}>
      {STATUSES.map((s) => (
        <Chip key={s} label={STATUS_LABEL[s]} selected={value === s} color={statusColors[s]} onPress={() => onChange(s)} />
      ))}
    </Row>
  );
}

const styles = StyleSheet.create({
  pill: { paddingHorizontal: 7, paddingVertical: 2, borderRadius: 6, borderWidth: 1 },
});
