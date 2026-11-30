import { useState } from 'react';
import { Alert, Pressable, View } from 'react-native';

import { Button, Card, Chip, Empty, Field, Row, Screen, SectionTitle, T } from '@/components/ui';
import { formatDate, isValidDateKey } from '@/domain/dates';
import { MOCK_SCORES, type MockScoreKey } from '@/domain/models';
import { useAppData } from '@/state/AppData';
import { useColors } from '@/theme/useColors';

type Scores = Record<MockScoreKey, number>;
const EMPTY_SCORES: Scores = { understanding: 0, approach: 0, code: 0, testing: 0, communication: 0, timeMgmt: 0 };

export default function MocksScreen() {
  const c = useColors();
  const { mocks, addMock, deleteMock, today } = useAppData();
  const [open, setOpen] = useState(false);
  const [date, setDate] = useState(today);
  const [problems, setProblems] = useState('');
  const [scores, setScores] = useState<Scores>(EMPTY_SCORES);
  const [notes, setNotes] = useState('');

  const complete = MOCK_SCORES.every(([k]) => scores[k] > 0) && isValidDateKey(date);

  const save = async () => {
    await addMock({ date, problems: problems.trim(), notes: notes.trim(), ...scores });
    setOpen(false);
    setProblems('');
    setNotes('');
    setScores(EMPTY_SCORES);
    setDate(today);
  };

  return (
    <Screen>
      <T muted>
        Score yourself 1–4 after each mock. Any score of 2 or less: add 3 problems of that pattern next week.
      </T>

      {open ? (
        <Card>
          <T variant="subheading">New mock</T>
          <Field label="Date (YYYY-MM-DD)" value={date} onChangeText={setDate} autoCapitalize="none" />
          <Field label="Problems" value={problems} onChangeText={setProblems} placeholder="e.g. 3Sum, Course Schedule" />
          {MOCK_SCORES.map(([key, label]) => (
            <View key={key} style={{ gap: 4 }}>
              <T variant="small" muted>
                {label}
              </T>
              <Row>
                {[1, 2, 3, 4].map((n) => (
                  <Chip
                    key={n}
                    label={String(n)}
                    selected={scores[key] === n}
                    color={n <= 2 ? c.danger : c.primary}
                    onPress={() => setScores((s) => ({ ...s, [key]: n }))}
                  />
                ))}
              </Row>
            </View>
          ))}
          <Field label="Notes" value={notes} onChangeText={setNotes} multiline placeholder="What went well, what to fix" />
          <Row style={{ justifyContent: 'flex-end' }}>
            <Button title="Cancel" kind="ghost" onPress={() => setOpen(false)} />
            <Button title="Save" icon="checkmark" disabled={!complete} onPress={save} />
          </Row>
        </Card>
      ) : (
        <Button title="Log a mock interview" icon="add" onPress={() => setOpen(true)} />
      )}

      <SectionTitle>History</SectionTitle>
      {mocks.length === 0 ? (
        <Empty icon="people-outline" text="No mocks yet. The plan starts weekly mocks from week 9." />
      ) : (
        mocks.map((m) => {
          const avg = MOCK_SCORES.reduce((s, [k]) => s + m[k], 0) / MOCK_SCORES.length;
          return (
            <Pressable
              key={m.id}
              onLongPress={() =>
                Alert.alert('Delete this mock?', undefined, [
                  { text: 'Cancel', style: 'cancel' },
                  { text: 'Delete', style: 'destructive', onPress: () => deleteMock(m.id) },
                ])
              }>
              <Card>
                <Row style={{ justifyContent: 'space-between' }}>
                  <T variant="subheading">{formatDate(m.date)}</T>
                  <T variant="subheading" color={avg <= 2 ? c.danger : c.primary}>
                    {avg.toFixed(1)} / 4
                  </T>
                </Row>
                {m.problems ? <T muted>{m.problems}</T> : null}
                <Row style={{ flexWrap: 'wrap' }} gap={10}>
                  {MOCK_SCORES.map(([k, label]) => (
                    <T key={k} variant="caption" color={m[k] <= 2 ? c.danger : c.textMuted}>
                      {label}: {m[k]}
                    </T>
                  ))}
                </Row>
                {m.notes ? <T variant="small">{m.notes}</T> : null}
              </Card>
            </Pressable>
          );
        })
      )}
      {mocks.length > 0 && (
        <T variant="caption" muted style={{ textAlign: 'center' }}>
          Long-press a mock to delete it.
        </T>
      )}
    </Screen>
  );
}
