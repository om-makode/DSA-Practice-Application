import { useState } from 'react';
import { KeyboardAvoidingView, Modal, Platform, ScrollView, View } from 'react-native';

import { OUTCOME_LABEL, type Outcome } from '@/domain/models';
import type { AttemptInput } from '@/state/AppData';
import { statusColors } from '@/theme/colors';
import { useColors } from '@/theme/useColors';

import { Button, Chip, Field, Row, T } from './ui';

const OUTCOMES: { value: Outcome; color: string }[] = [
  { value: 'alone', color: statusColors.solved },
  { value: 'hint', color: statusColors.revisit },
  { value: 'solution', color: statusColors.revisit },
  { value: 'gave_up', color: statusColors.attempting },
];

interface Props {
  visible: boolean;
  initialMinutes: number;
  isReview: boolean;
  onCancel: () => void;
  onSave: (input: AttemptInput) => void;
}

export function LogAttemptModal({ visible, initialMinutes, isReview, onCancel, onSave }: Props) {
  return (
    <Modal visible={visible} animationType="slide" transparent onRequestClose={onCancel}>
      {visible ? (
        <LogAttemptForm initialMinutes={initialMinutes} isReview={isReview} onCancel={onCancel} onSave={onSave} />
      ) : null}
    </Modal>
  );
}

function LogAttemptForm({ initialMinutes, isReview, onCancel, onSave }: Omit<Props, 'visible'>) {
  const c = useColors();
  const [minutes, setMinutes] = useState(() => (initialMinutes > 0 ? String(initialMinutes) : ''));
  const [outcome, setOutcome] = useState<Outcome>('alone');
  const [keyTrick, setKeyTrick] = useState('');
  const [mistake, setMistake] = useState('');
  const [complexity, setComplexity] = useState('');

  const minutesNum = Number(minutes);
  const valid = minutes.trim() !== '' && Number.isFinite(minutesNum) && minutesNum >= 0 && minutesNum <= 600;

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      style={{ flex: 1, justifyContent: 'flex-end', backgroundColor: '#00000066' }}>
      <View style={{ backgroundColor: c.card, borderTopLeftRadius: 18, borderTopRightRadius: 18, maxHeight: '90%' }}>
        <ScrollView contentContainerStyle={{ padding: 18, gap: 14 }} keyboardShouldPersistTaps="handled">
          <T variant="heading">Log attempt</T>
          {isReview && (
            <T variant="small" color={c.primary}>
              This counts as your scheduled re-solve.
            </T>
          )}
          <Field
            label="Minutes spent"
            keyboardType="number-pad"
            value={minutes}
            onChangeText={setMinutes}
            placeholder="e.g. 25"
          />
          <View style={{ gap: 6 }}>
            <T variant="small" muted>
              Outcome
            </T>
            <Row style={{ flexWrap: 'wrap' }}>
              {OUTCOMES.map((o) => (
                <Chip
                  key={o.value}
                  label={OUTCOME_LABEL[o.value]}
                  color={o.color}
                  selected={outcome === o.value}
                  onPress={() => setOutcome(o.value)}
                />
              ))}
            </Row>
          </View>
          <Field label="Key trick" value={keyTrick} onChangeText={setKeyTrick} placeholder="e.g. prefix sum + count map" />
          <Field label="Mistake I made" value={mistake} onChangeText={setMistake} placeholder="e.g. tried sliding window" />
          <Field label="Complexity" value={complexity} onChangeText={setComplexity} placeholder="e.g. O(n) time / O(n) space" />
          <Row style={{ justifyContent: 'flex-end' }}>
            <Button title="Cancel" kind="ghost" onPress={onCancel} />
            <Button
              title="Save"
              icon="checkmark"
              disabled={!valid}
              onPress={() =>
                onSave({
                  minutes: Math.round(minutesNum),
                  outcome,
                  keyTrick: keyTrick.trim(),
                  mistake: mistake.trim(),
                  complexity: complexity.trim(),
                })
              }
            />
          </Row>
        </ScrollView>
      </View>
    </KeyboardAvoidingView>
  );
}
