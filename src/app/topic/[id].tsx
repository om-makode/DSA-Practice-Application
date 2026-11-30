import { Stack, useLocalSearchParams } from 'expo-router';
import { useMemo, useState } from 'react';
import { FlatList, View } from 'react-native';

import { CodeBlock } from '@/components/CodeBlock';
import { Markdown } from '@/components/Markdown';
import { ProblemRow } from '@/components/ProblemRow';
import { StatusLegend, StatusStackBar } from '@/components/progress';
import { Button, Card, Chip, Empty, Row, Stat, T } from '@/components/ui';
import { DIFFICULTY_ORDER, type Difficulty, getProblem, getTemplate, getTopic, type Problem, sheetOrder } from '@/content';
import { STATUS_LABEL, STATUSES, type Status } from '@/domain/models';
import { isDue } from '@/domain/review';
import { statusOf, topicStats } from '@/domain/stats';
import { useAppData } from '@/state/AppData';
import { statusColors } from '@/theme/colors';
import { useColors } from '@/theme/useColors';

type StatusFilter = 'all' | 'due' | Status;
type SortKey = 'sheet' | 'difficulty' | 'status';
const STATUS_RANK: Record<Status, number> = { revisit: 0, attempting: 1, todo: 2, solved: 3, mastered: 4 };

export default function TopicScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const topic = getTopic(id);
  const c = useColors();
  const { progress, attemptsBySlug, settings, today } = useAppData();

  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [difficulty, setDifficulty] = useState<'all' | Difficulty>('all');
  const [coreOnly, setCoreOnly] = useState(false);
  const [showPremium, setShowPremium] = useState(settings.showPremium);
  const [sort, setSort] = useState<SortKey>('sheet');
  const [showLearn, setShowLearn] = useState(false);

  const problems = useMemo(() => {
    if (!topic) return [];
    const list = topic.problemSlugs
      .map((s) => getProblem(s))
      .filter((p): p is Problem => !!p)
      .filter((p) => {
        if (coreOnly && !p.core) return false;
        if (!showPremium && p.premium) return false;
        if (difficulty !== 'all' && p.difficulty !== difficulty) return false;
        if (statusFilter === 'due') return isDue(progress.get(p.slug), today);
        if (statusFilter !== 'all') return statusOf(progress, p.slug) === statusFilter;
        return true;
      });
    const byOrder = (a: Problem, b: Problem) => (sheetOrder.get(a.slug) ?? 0) - (sheetOrder.get(b.slug) ?? 0);
    if (sort === 'difficulty')
      return list.sort((a, b) => DIFFICULTY_ORDER[a.difficulty] - DIFFICULTY_ORDER[b.difficulty] || byOrder(a, b));
    if (sort === 'status')
      return list.sort(
        (a, b) => STATUS_RANK[statusOf(progress, a.slug)] - STATUS_RANK[statusOf(progress, b.slug)] || byOrder(a, b),
      );
    return list.sort(byOrder);
  }, [topic, coreOnly, showPremium, difficulty, statusFilter, sort, progress, today]);

  if (!topic) {
    return <Empty icon="alert-circle-outline" text="Topic not found." />;
  }

  const s = topicStats(topic, getProblem, progress, attemptsBySlug);
  const templates = topic.templateIds.map(getTemplate).filter((t) => !!t);

  const header = (
    <View style={{ gap: 14, paddingBottom: 8 }}>
      <Card>
        {topic.subtitle ? <T muted>{topic.subtitle}</T> : null}
        <Row gap={10}>
          <Stat label="done" value={`${s.completed}/${s.total}`} />
          <Stat label="core done" value={`${s.coreCompleted}/${s.coreTotal}`} />
          <Stat label="solved alone" value={s.successRate === null ? '–' : `${Math.round(s.successRate * 100)}%`} />
          <Stat label="avg min" value={s.avgMinutes ? Math.round(s.avgMinutes) : '–'} />
        </Row>
        <StatusStackBar counts={s.counts} total={s.total} height={10} />
        <StatusLegend counts={s.counts} />
      </Card>

      <Card>
        <Row style={{ justifyContent: 'space-between' }}>
          <T variant="subheading">Learn this pattern</T>
          <Button
            compact
            kind="ghost"
            title={showLearn ? 'Hide' : 'Show'}
            icon={showLearn ? 'chevron-up' : 'chevron-down'}
            onPress={() => setShowLearn((v) => !v)}
          />
        </Row>
        {showLearn && (
          <View style={{ gap: 12 }}>
            {topic.notesMd ? <Markdown md={topic.notesMd} /> : null}
            {templates.map((t) => (
              <CodeBlock key={t!.id} title={`${t!.title} (${t!.source})`} code={t!.code} />
            ))}
            {!topic.notesMd && templates.length === 0 && (
              <T muted>No template for this topic. See the Pattern Templates guide in More.</T>
            )}
          </View>
        )}
      </Card>

      <View style={{ gap: 8 }}>
        <Row style={{ flexWrap: 'wrap' }} gap={6}>
          <Chip label="All" selected={statusFilter === 'all'} onPress={() => setStatusFilter('all')} />
          <Chip label="Due" icon="alarm-outline" selected={statusFilter === 'due'} onPress={() => setStatusFilter('due')} />
          {STATUSES.map((st) => (
            <Chip
              key={st}
              label={STATUS_LABEL[st]}
              color={statusColors[st]}
              selected={statusFilter === st}
              onPress={() => setStatusFilter(st)}
            />
          ))}
        </Row>
        <Row style={{ flexWrap: 'wrap' }} gap={6}>
          {(['all', 'E', 'M', 'H'] as const).map((d) => (
            <Chip
              key={d}
              label={d === 'all' ? 'Any level' : d === 'E' ? 'Easy' : d === 'M' ? 'Medium' : 'Hard'}
              selected={difficulty === d}
              onPress={() => setDifficulty(d)}
            />
          ))}
          <Chip label="⭐ Core only" selected={coreOnly} onPress={() => setCoreOnly((v) => !v)} />
          <Chip label="🔒 Premium" selected={showPremium} onPress={() => setShowPremium((v) => !v)} />
        </Row>
        <Row style={{ flexWrap: 'wrap' }} gap={6}>
          <T variant="caption" muted>
            Sort:
          </T>
          {(['sheet', 'difficulty', 'status'] as const).map((k) => (
            <Chip
              key={k}
              label={k === 'sheet' ? 'Sheet order' : k === 'difficulty' ? 'Difficulty' : 'Status'}
              selected={sort === k}
              onPress={() => setSort(k)}
            />
          ))}
        </Row>
        <T variant="caption" muted>
          Showing {problems.length} of {topic.problemSlugs.length}
        </T>
      </View>
    </View>
  );

  return (
    <>
      <Stack.Screen options={{ title: topic.title }} />
      <FlatList
        style={{ flex: 1, backgroundColor: c.background }}
        contentContainerStyle={{ padding: 16, paddingBottom: 40 }}
        data={problems}
        keyExtractor={(p) => p.slug}
        ListHeaderComponent={header}
        ListEmptyComponent={<Empty icon="funnel-outline" text="No problems match these filters." />}
        renderItem={({ item }) => (
          <ProblemRow problem={item} progress={progress.get(item.slug)} today={today} showDue />
        )}
      />
    </>
  );
}
