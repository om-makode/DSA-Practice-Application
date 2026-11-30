import { router } from 'expo-router';
import { useMemo, useState } from 'react';
import { Pressable, View } from 'react-native';

import { CoreStar } from '@/components/badges';
import { ProblemRow } from '@/components/ProblemRow';
import { StatusLegend, StatusStackBar } from '@/components/progress';
import { Card, Empty, Field, Row, Screen, SectionTitle, T } from '@/components/ui';
import { content, getProblem, SHEET_NAMES } from '@/content';
import { countStatuses, topicStats } from '@/domain/stats';
import { useAppData } from '@/state/AppData';
import { useColors } from '@/theme/useColors';

const weeksLabel = (weeks: number[]) =>
  weeks.length === 0 ? 'Optional' : weeks.length === 1 ? `Week ${weeks[0]}` : `Weeks ${weeks.join(', ')}`;

export default function TopicsScreen() {
  const c = useColors();
  const { progress, attemptsBySlug, today } = useAppData();
  const [query, setQuery] = useState('');

  const allSlugs = useMemo(() => content.problems.map((p) => p.slug), []);
  const overall = countStatuses(allSlugs, progress);
  const overallDone = overall.revisit + overall.solved + overall.mastered;

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return content.problems
      .filter((p) => String(p.number) === q || p.title.toLowerCase().includes(q) || p.slug.includes(q))
      .slice(0, 50);
  }, [query]);

  const sheets = [4, 5, 6];

  return (
    <Screen>
      <Field
        placeholder="Search all problems by name or number"
        value={query}
        onChangeText={setQuery}
        autoCorrect={false}
        clearButtonMode="while-editing"
        returnKeyType="search"
      />

      {query.trim() ? (
        <Card style={{ paddingVertical: 4 }}>
          {results.length === 0 ? (
            <Empty icon="search-outline" text="No problem matches that search." />
          ) : (
            results.map((p) => <ProblemRow key={p.slug} problem={p} progress={progress.get(p.slug)} today={today} />)
          )}
        </Card>
      ) : (
        <>
          <Card>
            <Row style={{ justifyContent: 'space-between' }}>
              <T variant="subheading">All problems</T>
              <T muted>
                {overallDone} / {allSlugs.length}
              </T>
            </Row>
            <StatusStackBar counts={overall} total={allSlugs.length} height={10} />
            <StatusLegend counts={overall} />
          </Card>

          {sheets.map((sheet) => (
            <View key={sheet} style={{ gap: 10 }}>
              <SectionTitle>{SHEET_NAMES[sheet]}</SectionTitle>
              {content.topics
                .filter((t) => t.sheet === sheet)
                .map((topic) => {
                  const s = topicStats(topic, getProblem, progress, attemptsBySlug);
                  return (
                    <Pressable
                      key={topic.id}
                      onPress={() => router.push({ pathname: '/topic/[id]', params: { id: topic.id } })}
                      style={({ pressed }) => ({ opacity: pressed ? 0.7 : 1 })}>
                      <Card>
                        <Row style={{ justifyContent: 'space-between', alignItems: 'flex-start' }}>
                          <View style={{ flex: 1, gap: 2 }}>
                            <T variant="subheading">{topic.title}</T>
                            <T variant="caption" muted>
                              {weeksLabel(topic.weeks)}
                              {s.avgMinutes ? ` · avg ${Math.round(s.avgMinutes)} min` : ''}
                            </T>
                          </View>
                          <View style={{ alignItems: 'flex-end', gap: 2 }}>
                            <T variant="subheading">
                              {s.completed}/{s.total}
                            </T>
                            <Row gap={3}>
                              <CoreStar />
                              <T variant="caption" muted>
                                {s.coreCompleted}/{s.coreTotal}
                              </T>
                            </Row>
                          </View>
                        </Row>
                        <StatusStackBar counts={s.counts} total={s.total} />
                      </Card>
                    </Pressable>
                  );
                })}
            </View>
          ))}
          <T variant="caption" muted style={{ textAlign: 'center', color: c.textMuted }}>
            {content.counts.problems} problems · {content.counts.core} core · {content.counts.topics} topics
          </T>
        </>
      )}
    </Screen>
  );
}
