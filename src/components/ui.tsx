import Ionicons from '@expo/vector-icons/Ionicons';
import type { ComponentProps, ReactNode } from 'react';
import {
  Pressable,
  ScrollView,
  type ScrollViewProps,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  type TextInputProps,
  type TextProps,
  type TextStyle,
  View,
  type ViewProps,
  type ViewStyle,
} from 'react-native';

import { useColors } from '@/theme/useColors';

export type IconName = ComponentProps<typeof Ionicons>['name'];

// ---------- text ----------
type Variant = 'title' | 'heading' | 'subheading' | 'body' | 'small' | 'caption' | 'number';

const variantStyle: Record<Variant, TextStyle> = {
  title: { fontSize: 26, fontWeight: '700', lineHeight: 32 },
  heading: { fontSize: 19, fontWeight: '700', lineHeight: 25 },
  subheading: { fontSize: 16, fontWeight: '600', lineHeight: 22 },
  body: { fontSize: 15, lineHeight: 22 },
  small: { fontSize: 13, lineHeight: 18 },
  caption: { fontSize: 12, lineHeight: 16 },
  number: { fontSize: 24, fontWeight: '700', lineHeight: 28 },
};

export function T({
  variant = 'body',
  muted,
  color,
  style,
  ...rest
}: TextProps & { variant?: Variant; muted?: boolean; color?: string }) {
  const c = useColors();
  return <Text style={[variantStyle[variant], { color: color ?? (muted ? c.textMuted : c.text) }, style]} {...rest} />;
}

// ---------- layout ----------
export function Screen({ children, contentContainerStyle, ...rest }: ScrollViewProps & { children: ReactNode }) {
  const c = useColors();
  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: c.background }}
      contentContainerStyle={[styles.screen, contentContainerStyle]}
      keyboardShouldPersistTaps="handled"
      {...rest}>
      {children}
    </ScrollView>
  );
}

export function Card({ style, children, ...rest }: ViewProps) {
  const c = useColors();
  return (
    <View style={[styles.card, { backgroundColor: c.card, borderColor: c.border }, style]} {...rest}>
      {children}
    </View>
  );
}

export function Row({ style, gap = 8, ...rest }: ViewProps & { gap?: number }) {
  return <View style={[{ flexDirection: 'row', alignItems: 'center', gap }, style]} {...rest} />;
}

export function SectionTitle({ children, right }: { children: ReactNode; right?: ReactNode }) {
  return (
    <Row style={{ justifyContent: 'space-between', marginTop: 8 }}>
      <T variant="heading">{children}</T>
      {right}
    </Row>
  );
}

export function Divider() {
  const c = useColors();
  return <View style={{ height: StyleSheet.hairlineWidth, backgroundColor: c.border, marginVertical: 4 }} />;
}

// ---------- buttons ----------
export function Button({
  title,
  onPress,
  kind = 'primary',
  icon,
  disabled,
  style,
  compact,
}: {
  title: string;
  onPress: () => void;
  kind?: 'primary' | 'secondary' | 'ghost' | 'danger';
  icon?: IconName;
  disabled?: boolean;
  style?: ViewStyle;
  compact?: boolean;
}) {
  const c = useColors();
  const bg = kind === 'primary' ? c.primary : kind === 'danger' ? c.danger : kind === 'secondary' ? c.chip : 'transparent';
  const fg = kind === 'primary' ? c.onPrimary : kind === 'danger' ? '#FFFFFF' : c.primary;
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={title}
      onPress={onPress}
      disabled={disabled}
      style={({ pressed }) => [
        styles.button,
        compact && styles.buttonCompact,
        { backgroundColor: bg, opacity: disabled ? 0.45 : pressed ? 0.75 : 1 },
        style,
      ]}>
      {icon && <Ionicons name={icon} size={compact ? 16 : 18} color={fg} />}
      <Text style={{ color: fg, fontWeight: '600', fontSize: compact ? 13 : 15 }}>{title}</Text>
    </Pressable>
  );
}

export function Chip({
  label,
  selected,
  onPress,
  color,
  icon,
}: {
  label: string;
  selected?: boolean;
  onPress?: () => void;
  color?: string;
  icon?: IconName;
}) {
  const c = useColors();
  const accent = color ?? c.primary;
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected: !!selected }}
      onPress={onPress}
      style={({ pressed }) => [
        styles.chip,
        {
          backgroundColor: selected ? accent : c.chip,
          borderColor: selected ? accent : c.border,
          opacity: pressed ? 0.75 : 1,
        },
      ]}>
      {icon && <Ionicons name={icon} size={14} color={selected ? '#FFFFFF' : accent} />}
      <Text style={{ color: selected ? '#FFFFFF' : c.text, fontSize: 13, fontWeight: '600' }}>{label}</Text>
    </Pressable>
  );
}

// ---------- list items ----------
export function ListItem({
  title,
  subtitle,
  icon,
  right,
  onPress,
}: {
  title: string;
  subtitle?: string;
  icon?: IconName;
  right?: ReactNode;
  onPress?: () => void;
}) {
  const c = useColors();
  return (
    <Pressable
      onPress={onPress}
      disabled={!onPress}
      style={({ pressed }) => [styles.listItem, { opacity: pressed ? 0.6 : 1 }]}>
      {icon && <Ionicons name={icon} size={22} color={c.primary} />}
      <View style={{ flex: 1 }}>
        <T variant="subheading">{title}</T>
        {subtitle ? (
          <T variant="small" muted>
            {subtitle}
          </T>
        ) : null}
      </View>
      {right}
      {onPress && <Ionicons name="chevron-forward" size={18} color={c.textMuted} />}
    </Pressable>
  );
}

export function SwitchRow({
  title,
  subtitle,
  value,
  onValueChange,
}: {
  title: string;
  subtitle?: string;
  value: boolean;
  onValueChange: (v: boolean) => void;
}) {
  const c = useColors();
  return (
    <Row style={{ paddingVertical: 6 }} gap={12}>
      <View style={{ flex: 1 }}>
        <T variant="subheading">{title}</T>
        {subtitle ? (
          <T variant="small" muted>
            {subtitle}
          </T>
        ) : null}
      </View>
      <Switch value={value} onValueChange={onValueChange} trackColor={{ true: c.primary }} />
    </Row>
  );
}

export function Field({ label, style, ...rest }: TextInputProps & { label?: string }) {
  const c = useColors();
  return (
    <View style={{ gap: 4 }}>
      {label ? (
        <T variant="small" muted>
          {label}
        </T>
      ) : null}
      <TextInput
        placeholderTextColor={c.textMuted}
        style={[styles.field, { color: c.text, backgroundColor: c.cardAlt, borderColor: c.border }, style]}
        {...rest}
      />
    </View>
  );
}

export function Empty({ icon = 'leaf-outline', text }: { icon?: IconName; text: string }) {
  const c = useColors();
  return (
    <View style={{ alignItems: 'center', paddingVertical: 20, gap: 8 }}>
      <Ionicons name={icon} size={28} color={c.textMuted} />
      <T muted style={{ textAlign: 'center' }}>
        {text}
      </T>
    </View>
  );
}

export function Stat({ label, value, color }: { label: string; value: string | number; color?: string }) {
  return (
    <View style={{ flex: 1, minWidth: 70 }}>
      <T variant="number" color={color}>
        {value}
      </T>
      <T variant="caption" muted>
        {label}
      </T>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { padding: 16, gap: 14, paddingBottom: 40 },
  card: { borderRadius: 14, borderWidth: StyleSheet.hairlineWidth, padding: 14, gap: 10 },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 10,
  },
  buttonCompact: { paddingHorizontal: 12, paddingVertical: 7, borderRadius: 8 },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 999,
    borderWidth: StyleSheet.hairlineWidth,
  },
  listItem: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 10 },
  field: { borderWidth: StyleSheet.hairlineWidth, borderRadius: 10, paddingHorizontal: 12, paddingVertical: 10, fontSize: 15 },
});
