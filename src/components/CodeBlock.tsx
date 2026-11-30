import { ScrollView, StyleSheet, Text, View } from 'react-native';

import { MONO_FONT } from '@/theme/colors';
import { useColors } from '@/theme/useColors';

export function CodeBlock({ code, title }: { code: string; title?: string }) {
  const c = useColors();
  return (
    <View style={[styles.box, { backgroundColor: c.code, borderColor: c.border }]}>
      {title ? <Text style={[styles.title, { color: c.textMuted }]}>{title}</Text> : null}
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        <Text selectable style={[styles.code, { color: c.text }]}>
          {code}
        </Text>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  box: { borderRadius: 10, borderWidth: StyleSheet.hairlineWidth, padding: 12, gap: 6 },
  title: { fontSize: 12, fontWeight: '700' },
  code: { fontFamily: MONO_FONT, fontSize: 12.5, lineHeight: 18 },
});
