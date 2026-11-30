import * as WebBrowser from 'expo-web-browser';
import { Fragment, type ReactNode, useMemo } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

import { MONO_FONT, type Palette } from '@/theme/colors';
import { useColors } from '@/theme/useColors';

import { CodeBlock } from './CodeBlock';

/**
 * A small Markdown renderer for the plan files: headings, paragraphs, bullet/numbered/check lists,
 * tables, code blocks, quotes, rules, and inline **bold**, *italic*, `code` and [links](url).
 */

type Block =
  | { kind: 'heading'; level: number; text: string }
  | { kind: 'paragraph'; text: string }
  | { kind: 'list'; items: { text: string; ordered: string | null; checked: boolean | null; indent: number }[] }
  | { kind: 'table'; header: string[]; rows: string[][] }
  | { kind: 'code'; code: string }
  | { kind: 'quote'; text: string }
  | { kind: 'rule' };

const LIST_RE = /^(\s*)([-*]|\d+\.)\s+(\[( |x)\]\s+)?(.*)$/;
const splitRow = (line: string) =>
  line
    .trim()
    .replace(/^\|/, '')
    .replace(/\|$/, '')
    .split('|')
    .map((c) => c.trim());
const isSeparator = (line: string) => /^\|(\s*:?-+:?\s*\|)+\s*$/.test(line.trim());

export function parseMarkdown(md: string): Block[] {
  const lines = md.replace(/\r\n/g, '\n').split('\n');
  const blocks: Block[] = [];
  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    const trimmed = line.trim();

    if (trimmed.startsWith('```')) {
      const code: string[] = [];
      i++;
      while (i < lines.length && !lines[i].trim().startsWith('```')) code.push(lines[i++]);
      i++;
      blocks.push({ kind: 'code', code: code.join('\n') });
      continue;
    }
    if (trimmed === '') {
      i++;
      continue;
    }
    const heading = trimmed.match(/^(#{1,6})\s+(.*)$/);
    if (heading) {
      blocks.push({ kind: 'heading', level: heading[1].length, text: heading[2] });
      i++;
      continue;
    }
    if (/^(-{3,}|\*{3,})$/.test(trimmed)) {
      blocks.push({ kind: 'rule' });
      i++;
      continue;
    }
    if (trimmed.startsWith('|')) {
      const rows: string[][] = [];
      while (i < lines.length && lines[i].trim().startsWith('|')) {
        if (!isSeparator(lines[i])) rows.push(splitRow(lines[i]));
        i++;
      }
      const [header = [], ...body] = rows;
      blocks.push({ kind: 'table', header, rows: body });
      continue;
    }
    if (trimmed.startsWith('>')) {
      const quote: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith('>')) quote.push(lines[i++].trim().replace(/^>\s?/, ''));
      blocks.push({ kind: 'quote', text: quote.join(' ') });
      continue;
    }
    if (LIST_RE.test(line)) {
      const items: Extract<Block, { kind: 'list' }>['items'] = [];
      while (i < lines.length && LIST_RE.test(lines[i])) {
        const m = lines[i].match(LIST_RE)!;
        items.push({
          indent: Math.floor(m[1].length / 2),
          ordered: /\d+\./.test(m[2]) ? m[2] : null,
          checked: m[3] ? m[4] === 'x' : null,
          text: m[5],
        });
        i++;
      }
      blocks.push({ kind: 'list', items });
      continue;
    }
    const para: string[] = [];
    while (
      i < lines.length &&
      lines[i].trim() !== '' &&
      !/^(#{1,6}\s|```|\||>)/.test(lines[i].trim()) &&
      !LIST_RE.test(lines[i])
    ) {
      para.push(lines[i].trim());
      i++;
    }
    blocks.push({ kind: 'paragraph', text: para.join(' ') });
  }
  return blocks;
}

const INLINE_RE = /(\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\([^)\s]+\)|\*[^*\s][^*]*\*)/g;

function renderInline(text: string, c: Palette, keyPrefix = ''): ReactNode[] {
  const parts = text.split(INLINE_RE).filter((p) => p !== '');
  return parts.map((part, idx) => {
    const key = `${keyPrefix}${idx}`;
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return (
        <Text key={key} style={{ fontWeight: '700' }}>
          {renderInline(part.slice(2, -2), c, `${key}-`)}
        </Text>
      );
    }
    if (part.startsWith('`') && part.endsWith('`') && part.length > 2) {
      return (
        <Text key={key} style={{ fontFamily: MONO_FONT, backgroundColor: c.code, fontSize: 13 }}>
          {part.slice(1, -1)}
        </Text>
      );
    }
    const link = part.match(/^\[([^\]]+)\]\(([^)\s]+)\)$/);
    if (link) {
      const url = link[2];
      const external = /^https?:\/\//.test(url);
      return (
        <Text
          key={key}
          style={{ color: c.primary, textDecorationLine: external ? 'underline' : 'none' }}
          onPress={external ? () => WebBrowser.openBrowserAsync(url) : undefined}>
          {link[1]}
        </Text>
      );
    }
    if (part.startsWith('*') && part.endsWith('*') && part.length > 2) {
      return (
        <Text key={key} style={{ fontStyle: 'italic' }}>
          {part.slice(1, -1)}
        </Text>
      );
    }
    // bare URLs
    if (/^https?:\/\/\S+$/.test(part.trim())) {
      return (
        <Text key={key} style={{ color: c.primary }} onPress={() => WebBrowser.openBrowserAsync(part.trim())}>
          {part}
        </Text>
      );
    }
    return <Fragment key={key}>{linkifyPlain(part, c, key)}</Fragment>;
  });
}

function linkifyPlain(text: string, c: Palette, key: string): ReactNode {
  const pieces = text.split(/(https?:\/\/[^\s)]+)/g);
  if (pieces.length === 1) return text;
  return pieces.map((p, i) =>
    /^https?:\/\//.test(p) ? (
      <Text key={`${key}-u${i}`} style={{ color: c.primary }} onPress={() => WebBrowser.openBrowserAsync(p)}>
        {p}
      </Text>
    ) : (
      <Fragment key={`${key}-t${i}`}>{p}</Fragment>
    ),
  );
}

const HEADING_SIZE: Record<number, number> = { 1: 24, 2: 20, 3: 17, 4: 15, 5: 14, 6: 14 };

export function Markdown({ md }: { md: string }) {
  const c = useColors();
  const blocks = useMemo(() => parseMarkdown(md), [md]);
  const textStyle = { color: c.text, fontSize: 15, lineHeight: 22 };

  return (
    <View style={{ gap: 10 }}>
      {blocks.map((b, i) => {
        switch (b.kind) {
          case 'heading':
            return (
              <Text
                key={i}
                style={{
                  color: c.text,
                  fontSize: HEADING_SIZE[b.level],
                  fontWeight: '700',
                  marginTop: b.level <= 2 ? 10 : 4,
                }}>
                {renderInline(b.text, c)}
              </Text>
            );
          case 'paragraph':
            return (
              <Text key={i} style={textStyle}>
                {renderInline(b.text, c)}
              </Text>
            );
          case 'quote':
            return (
              <View key={i} style={[styles.quote, { borderLeftColor: c.primary, backgroundColor: c.cardAlt }]}>
                <Text style={textStyle}>{renderInline(b.text, c)}</Text>
              </View>
            );
          case 'rule':
            return <View key={i} style={{ height: StyleSheet.hairlineWidth, backgroundColor: c.border }} />;
          case 'code':
            return <CodeBlock key={i} code={b.code} />;
          case 'list':
            return (
              <View key={i} style={{ gap: 4 }}>
                {b.items.map((item, j) => (
                  <View key={j} style={{ flexDirection: 'row', gap: 8, paddingLeft: item.indent * 16 }}>
                    <Text style={[textStyle, { color: c.textMuted, minWidth: 16 }]}>
                      {item.checked !== null ? (item.checked ? '☑' : '☐') : item.ordered ?? '•'}
                    </Text>
                    <Text style={[textStyle, { flex: 1 }]}>{renderInline(item.text, c)}</Text>
                  </View>
                ))}
              </View>
            );
          case 'table':
            return <Table key={i} header={b.header} rows={b.rows} c={c} />;
        }
      })}
    </View>
  );
}

function Table({ header, rows, c }: { header: string[]; rows: string[][]; c: Palette }) {
  const cols = Math.max(header.length, ...rows.map((r) => r.length));
  const colWidth = cols <= 2 ? 170 : cols <= 4 ? 150 : 130;
  const cell = (text: string, bold: boolean, key: string) => (
    <View key={key} style={[styles.cell, { width: colWidth, borderColor: c.border }]}>
      <Text style={{ color: c.text, fontSize: 13, lineHeight: 18, fontWeight: bold ? '700' : '400' }}>
        {renderInline(text, c)}
      </Text>
    </View>
  );
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator>
      <View style={[styles.table, { borderColor: c.border }]}>
        <View style={{ flexDirection: 'row', backgroundColor: c.cardAlt }}>
          {Array.from({ length: cols }, (_, k) => cell(header[k] ?? '', true, `h${k}`))}
        </View>
        {rows.map((r, ri) => (
          <View key={ri} style={{ flexDirection: 'row' }}>
            {Array.from({ length: cols }, (_, k) => cell(r[k] ?? '', false, `${ri}-${k}`))}
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  quote: { borderLeftWidth: 3, paddingHorizontal: 10, paddingVertical: 6, borderRadius: 4 },
  table: { borderWidth: StyleSheet.hairlineWidth, borderRadius: 8, overflow: 'hidden' },
  cell: { padding: 8, borderRightWidth: StyleSheet.hairlineWidth, borderTopWidth: StyleSheet.hairlineWidth },
});
