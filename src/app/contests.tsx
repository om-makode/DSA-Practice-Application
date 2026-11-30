import { useState } from 'react';
import { Alert, Linking, Pressable } from 'react-native';

import { Button, Card, Chip, Empty, Field, Row, Screen, SectionTitle, T } from '@/components/ui';
import { formatDate, isValidDateKey } from '@/domain/dates';
import { useAppData } from '@/state/AppData';
import { statusColors } from '@/theme/colors';

const QUESTIONS = ['Q1', 'Q2', 'Q3', 'Q4'];

export default function ContestsScreen() {
  const { contests, addContest, deleteContest, today } = useAppData();
  const [open, setOpen] = useState(false);
  const [date, setDate] = useState(today);
  const [name, setName] = useState('LeetCode Weekly Contest');
  const [solved, setSolved] = useState<string[]>([]);
  const [rank, setRank] = useState('');
  const [notes, setNotes] = useState('');

  const valid = name.trim() !== '' && isValidDateKey(date) && (rank === '' || /^\d+$/.test(rank));

  const save = async () => {
    await addContest({
      date,
      name: name.trim(),
      solved: QUESTIONS.filter((q) => solved.includes(q)).join(','),
      rank: rank ? Number(rank) : null,
      notes: notes.trim(),
    });
    setOpen(false);
    setSolved([]);
    setRank('');
    setNotes('');
    setDate(today);
  };

  return (
    <Screen>
      <T muted>
        From week 9: try Q1 and Q2 every contest, then upsolve everything you missed using the editorial.
      </T>
      <Button
        title="Open LeetCode contests"
        icon="open-outline"
        kind="secondary"
        onPress={() => Linking.openURL('https://leetcode.com/contest/')}
      />

      {open ? (
        <Card>
          <T variant="subheading">New contest</T>
          <Field label="Contest" value={name} onChangeText={setName} />
          <Field label="Date (YYYY-MM-DD)" value={date} onChangeText={setDate} autoCapitalize="none" />
          <T variant="small" muted>
            Solved during the contest
          </T>
          <Row>
            {QUESTIONS.map((q) => (
              <Chip
                key={q}
                label={q}
                color={statusColors.solved}
                selected={solved.includes(q)}
                onPress={() => setSolved((s) => (s.includes(q) ? s.filter((x) => x !== q) : [...s, q]))}
              />
            ))}
          </Row>
          <Field label="Rank (optional)" value={rank} onChangeText={setRank} keyboardType="number-pad" />
          <Field label="Notes / upsolve list" value={notes} onChangeText={setNotes} multiline />
          <Row style={{ justifyContent: 'flex-end' }}>
            <Button title="Cancel" kind="ghost" onPress={() => setOpen(false)} />
            <Button title="Save" icon="checkmark" disabled={!valid} onPress={save} />
          </Row>
        </Card>
      ) : (
        <Button title="Log a contest" icon="add" onPress={() => setOpen(true)} />
      )}

      <SectionTitle>History</SectionTitle>
      {contests.length === 0 ? (
        <Empty icon="trophy-outline" text="No contests logged yet." />
      ) : (
        contests.map((ct) => (
          <Pressable
            key={ct.id}
            onLongPress={() =>
              Alert.alert('Delete this contest?', undefined, [
                { text: 'Cancel', style: 'cancel' },
                { text: 'Delete', style: 'destructive', onPress: () => deleteContest(ct.id) },
              ])
            }>
            <Card>
              <Row style={{ justifyContent: 'space-between' }}>
                <T variant="subheading">{ct.name}</T>
                <T variant="small" muted>
                  {formatDate(ct.date)}
                </T>
              </Row>
              <T>
                Solved: {ct.solved || 'none'}
                {ct.rank ? ` · rank ${ct.rank}` : ''}
              </T>
              {ct.notes ? (
                <T variant="small" muted>
                  {ct.notes}
                </T>
              ) : null}
            </Card>
          </Pressable>
        ))
      )}
    </Screen>
  );
}
