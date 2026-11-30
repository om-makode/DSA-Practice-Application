import Ionicons from '@expo/vector-icons/Ionicons';
import { Pressable } from 'react-native';

import { Card, Row, Screen, SectionTitle, T } from '@/components/ui';
import { content } from '@/content';
import { useAppData } from '@/state/AppData';
import { statusColors } from '@/theme/colors';
import { useColors } from '@/theme/useColors';

export default function ChecklistScreen() {
  const c = useColors();
  const { checklist, toggleChecklist } = useAppData();
  const groups = [...new Set(content.checklist.map((i) => i.group))];

  return (
    <Screen>
      {groups.map((group) => {
        const items = content.checklist.filter((i) => i.group === group);
        const done = items.filter((i) => checklist.has(i.id)).length;
        return (
          <Card key={group}>
            <SectionTitle
              right={
                <T variant="small" muted>
                  {done} / {items.length}
                </T>
              }>
              {group}
            </SectionTitle>
            {items.map((item) => {
              const checked = checklist.has(item.id);
              return (
                <Pressable
                  key={item.id}
                  onPress={() => toggleChecklist(item.id)}
                  accessibilityRole="checkbox"
                  accessibilityState={{ checked }}>
                  <Row style={{ alignItems: 'flex-start', paddingVertical: 6 }} gap={10}>
                    <Ionicons
                      name={checked ? 'checkbox' : 'square-outline'}
                      size={22}
                      color={checked ? statusColors.solved : c.textMuted}
                    />
                    <T style={{ flex: 1, textDecorationLine: checked ? 'line-through' : 'none' }} muted={checked}>
                      {item.text}
                    </T>
                  </Row>
                </Pressable>
              );
            })}
          </Card>
        );
      })}
    </Screen>
  );
}
