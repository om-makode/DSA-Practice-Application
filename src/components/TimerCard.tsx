import { useEffect, useState } from 'react';

import { timerElapsedMs, useAppData } from '@/state/AppData';
import { MONO_FONT } from '@/theme/colors';

import { Button, Card, Row, T } from './ui';

export function formatDuration(ms: number): string {
  const total = Math.floor(ms / 1000);
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  const mm = String(m).padStart(2, '0');
  const ss = String(s).padStart(2, '0');
  return h > 0 ? `${h}:${mm}:${ss}` : `${mm}:${ss}`;
}

/** Returns the live elapsed time of a problem's timer, updating every second while it runs. */
export function useElapsed(slug: string): { ms: number; running: boolean } {
  const { timers } = useAppData();
  const t = timers.get(slug);
  const running = !!t?.startedAt;
  const [, setTick] = useState(0);
  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => setTick((n) => n + 1), 1000);
    return () => clearInterval(id);
  }, [running]);
  return { ms: timerElapsedMs(t), running };
}

export function TimerCard({ slug, onLog }: { slug: string; onLog: (minutes: number) => void }) {
  const { startTimer, pauseTimer, resetTimer } = useAppData();
  const { ms, running } = useElapsed(slug);
  const minutes = Math.max(1, Math.round(ms / 60000));

  return (
    <Card>
      <Row style={{ justifyContent: 'space-between' }}>
        <T variant="subheading">Timer</T>
        <T variant="caption" muted>
          Targets: Easy 15 · Medium 30 · Hard 45 min
        </T>
      </Row>
      <T style={{ fontFamily: MONO_FONT, fontSize: 40, lineHeight: 48, fontWeight: '700', textAlign: 'center' }}>
        {formatDuration(ms)}
      </T>
      <Row style={{ justifyContent: 'center', flexWrap: 'wrap' }}>
        {running ? (
          <Button title="Pause" icon="pause" kind="secondary" onPress={() => pauseTimer(slug)} />
        ) : (
          <Button title={ms > 0 ? 'Resume' : 'Start'} icon="play" onPress={() => startTimer(slug)} />
        )}
        <Button title="Reset" icon="refresh" kind="ghost" disabled={ms === 0} onPress={() => resetTimer(slug)} />
        <Button
          title="Log attempt"
          icon="checkmark-done"
          kind={ms > 0 ? 'primary' : 'secondary'}
          onPress={() => {
            pauseTimer(slug);
            onLog(ms > 0 ? minutes : 0);
          }}
        />
      </Row>
    </Card>
  );
}
