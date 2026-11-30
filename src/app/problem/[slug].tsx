import { router, Stack, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Alert, Linking, Pressable, View } from 'react-native';

import { CoreStar, DifficultyChip, PremiumLock, StatusPicker } from '@/components/badges';
import { LogAttemptModal } from '@/components/LogAttemptModal';
import { TimerCard, useElapsed } from '@/components/TimerCard';
import { Button, Card, Chip, Empty, Field, Row, Screen, T } from '@/components/ui';
import { getProblem, getTopic, NEETCODE_PRACTICE_URL, neetcodeVideoUrl, type Problem } from '@/content';
import { dateKeyOf, formatDate, formatRelative } from '@/domain/dates';
import { OUTCOME_LABEL, STAGE_LABEL, STATUS_HELP, STATUS_LABEL } from '@/domain/models';
import { isDue } from '@/domain/review';
import { type AttemptInput, useAppData } from '@/state/AppData';
import { statusColors } from '@/theme/colors';
import { useColors } from '@/theme/useColors';

const HINT_LOCK_MINUTES = 20;

export default function ProblemScreen() {
  const { slug } = useLocalSearchParams<{ slug: string }>();
  const problem = getProblem(slug);
  if (!problem) return <Empty icon="alert-circle-outline" text="Problem not found." />;
  return <ProblemScreenContent key={slug} slug={slug} problem={problem} />;
}

function ProblemScreenContent({ slug, problem }: { slug: string; problem: Problem }) {
  const c = useColors();
  const { progress, attemptsBySlug, settings, today, setStatus, logAttempt, deleteAttempt, saveNotes, resetTimer } =
    useAppData();
  const { ms } = useElapsed(slug);

  const p = progress.get(slug);
  const status = p?.status ?? 'todo';
  const attempts = attemptsBySlug.get(slug) ?? [];

  const [hintShown, setHintShown] = useState(false);
  const [notes, setNotes] = useState(p?.notes ?? '');
  const [logOpen, setLogOpen] = useState(false);
  const [logMinutes, setLogMinutes] = useState(0);
  const [message, setMessage] = useState<string | null>(null);

  const hintLocked = settings.hintLock && ms < HINT_LOCK_MINUTES * 60_000 && attempts.length === 0;

  const onSaveAttempt = async (input: AttemptInput) => {
    setLogOpen(false);
    const next = await logAttempt(slug, input);
    resetTimer(slug);
    setMessage(
      `Saved as ${STATUS_LABEL[next.status]}.` +
        (next.nextReviewAt ? ` Next re-solve ${formatDate(next.nextReviewAt)} (${STAGE_LABEL[next.stage]}).` : ''),
    );
  };

  const confirmDelete = (id: number) =>
    Alert.alert('Delete this attempt?', 'The status stays as it is. Change it by hand if needed.', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Delete', style: 'destructive', onPress: () => deleteAttempt(id) },
    ]);

  return (
    <>
      <Stack.Screen options={{ title: `#${problem.number}` }} />
      <Screen>
        {/* Header */}
        <View style={{ gap: 6 }}>
          <Row gap={6}>
            <T variant="caption" muted>
              #{problem.number}
            </T>
            {problem.core && (
              <Row gap={3}>
                <CoreStar />
                <T variant="caption" muted>
                  Core
                </T>
              </Row>
            )}
            {problem.premium && (
              <Row gap={3}>
                <PremiumLock />
                <T variant="caption" muted>
                  Premium: free version on NeetCode
                </T>
              </Row>
            )}
          </Row>
          <T variant="title">{problem.title}</T>
          <Row style={{ flexWrap: 'wrap' }} gap={6}>
            <DifficultyChip difficulty={problem.difficulty} />
            {problem.topicIds.map((id) => (
              <Chip
                key={id}
                label={getTopic(id)?.title ?? id}
                onPress={() => router.push({ pathname: '/topic/[id]', params: { id } })}
              />
            ))}
          </Row>
        </View>

        <Row style={{ flexWrap: 'wrap' }}>
          <Button title="Open on LeetCode" icon="open-outline" onPress={() => Linking.openURL(problem.url)} />
          <Button
            title="NeetCode video"
            icon="logo-youtube"
            kind="secondary"
            onPress={() => Linking.openURL(neetcodeVideoUrl(problem))}
          />
          {problem.premium && (
            <Button
              title="NeetCode practice"
              icon="code-slash"
              kind="secondary"
              onPress={() => Linking.openURL(NEETCODE_PRACTICE_URL)}
            />
          )}
        </Row>

        {/* Status */}
        <Card>
          <Row style={{ justifyContent: 'space-between' }}>
            <T variant="subheading">Status</T>
            <T variant="caption" color={statusColors[status]}>
              {STATUS_HELP[status]}
            </T>
          </Row>
          <StatusPicker value={status} onChange={(s) => setStatus(slug, s)} />
          {p?.stage && p.nextReviewAt ? (
            <T variant="small" color={isDue(p, today) ? c.danger : c.textMuted}>
              Next re-solve: {formatDate(p.nextReviewAt)} ({STAGE_LABEL[p.stage]} step) · {formatRelative(p.nextReviewAt, today)}
            </T>
          ) : status === 'mastered' ? (
            <T variant="small" muted>
              Mastered: no more re-solves scheduled.
            </T>
          ) : null}
          {message ? (
            <T variant="small" color={c.primary}>
              {message}
            </T>
          ) : null}
        </Card>

        <TimerCard
          slug={slug}
          onLog={(minutes) => {
            setLogMinutes(minutes);
            setLogOpen(true);
          }}
        />

        {/* Hint */}
        <Card>
          <T variant="subheading">Hint</T>
          {!problem.hint ? (
            <T muted>No hint for this problem.</T>
          ) : hintShown ? (
            <T>{problem.hint}</T>
          ) : hintLocked ? (
            <View style={{ gap: 6 }}>
              <T muted>
                Locked until {HINT_LOCK_MINUTES} min on the timer. The stuck rule: try for 20–25 minutes first.
              </T>
              <Button compact kind="ghost" title="Show anyway" onPress={() => setHintShown(true)} />
            </View>
          ) : (
            <Button compact kind="secondary" title="Reveal hint" icon="bulb-outline" onPress={() => setHintShown(true)} />
          )}
        </Card>

        {/* Notes */}
        <Card>
          <T variant="subheading">My notes</T>
          <Field
            value={notes}
            onChangeText={setNotes}
            onBlur={() => saveNotes(slug, notes)}
            placeholder="Approach, edge cases, things to remember…"
            multiline
            style={{ minHeight: 90, textAlignVertical: 'top' }}
          />
          {notes !== (p?.notes ?? '') && (
            <Button compact title="Save notes" icon="save-outline" onPress={() => saveNotes(slug, notes)} />
          )}
        </Card>

        {/* Attempts */}
        <Card>
          <T variant="subheading">Attempts ({attempts.length})</T>
          {attempts.length === 0 ? (
            <T muted>No attempts yet. Start the timer and log your first attempt.</T>
          ) : (
            attempts.map((a) => (
              <Pressable key={a.id} onLongPress={() => confirmDelete(a.id)} style={{ gap: 2, paddingVertical: 6 }}>
                <Row style={{ justifyContent: 'space-between' }}>
                  <T variant="small">
                    {formatDate(dateKeyOf(a.startedAt))} · {a.minutes} min{a.isReview ? ' · re-solve' : ''}
                  </T>
                  <T
                    variant="small"
                    color={
                      a.outcome === 'alone'
                        ? statusColors.solved
                        : a.outcome === 'gave_up'
                          ? statusColors.attempting
                          : statusColors.revisit
                    }>
                    {OUTCOME_LABEL[a.outcome]}
                  </T>
                </Row>
                {a.keyTrick ? (
                  <T variant="small" muted>
                    Trick: {a.keyTrick}
                  </T>
                ) : null}
                {a.mistake ? (
                  <T variant="small" muted>
                    Mistake: {a.mistake}
                  </T>
                ) : null}
                {a.complexity ? (
                  <T variant="small" muted>
                    Complexity: {a.complexity}
                  </T>
                ) : null}
              </Pressable>
            ))
          )}
          {attempts.length > 0 && (
            <T variant="caption" muted>
              Long-press an attempt to delete it.
            </T>
          )}
        </Card>
      </Screen>

      <LogAttemptModal
        visible={logOpen}
        initialMinutes={logMinutes}
        isReview={isDue(p, today)}
        onCancel={() => setLogOpen(false)}
        onSave={onSaveAttempt}
      />
    </>
  );
}
