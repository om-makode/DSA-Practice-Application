#!/usr/bin/env node
/**
 * Converts the DSA Mastery Plan Markdown files into one JSON file bundled with the app.
 *
 *   node scripts/build-content.mjs                 # reads ./content/plan
 *   node scripts/build-content.mjs <path-to-plan>  # reads another folder
 *
 * Output: src/content/generated/content.json
 * The script fails loudly if a problem row can't be parsed.
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const planDir = process.argv[2] ? resolve(process.argv[2]) : join(root, 'content', 'plan');
const outFile = join(root, 'src', 'content', 'generated', 'content.json');

const FILES = {
  readme: '00-README-Start-Here.md',
  roadmap: '01-Roadmap-and-Timetable.md',
  toolkit: '02-Swift-DSA-Toolkit.md',
  templates: '03-Pattern-Templates.md',
  sheet4: '04-Problem-Sheet-Foundations.md',
  sheet5: '05-Problem-Sheet-Trees-Graphs.md',
  sheet6: '06-Problem-Sheet-DP-Greedy-Advanced.md',
  platforms: '07-Platforms-Contests-and-Interview-Day.md',
};

// ---------- helpers ----------
function fail(message) {
  console.error(`✖ build-content: ${message}`);
  process.exit(1);
}

function read(name) {
  const path = join(planDir, name);
  if (!existsSync(path)) fail(`Missing file ${path}`);
  return readFileSync(path, 'utf8').replace(/\r\n/g, '\n');
}

const slugify = (s) =>
  s
    .toLowerCase()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

const stripMd = (s) => s.replace(/\*\*/g, '').replace(/`/g, '').trim();
const isTableRow = (line) => line.trim().startsWith('|');
const isSeparatorRow = (line) => /^\|(\s*:?-+:?\s*\|)+\s*$/.test(line.trim());
const splitRow = (line) =>
  line
    .trim()
    .replace(/^\|/, '')
    .replace(/\|$/, '')
    .split('|')
    .map((c) => c.trim());

function trimBlankLines(lines) {
  const copy = [...lines];
  while (copy.length && copy[0].trim() === '') copy.shift();
  while (copy.length && copy[copy.length - 1].trim() === '') copy.pop();
  return copy;
}

/** "(Weeks 8–14, 17, 21)" → [8..14, 17, 21] */
function parseWeekList(text) {
  const m = text.match(/\(Weeks?\s+([^)]*)\)/i);
  if (!m) return [];
  const out = [];
  for (const part of m[1].split(',')) {
    const r = part.trim().match(/^(\d+)(?:\s*[–-]\s*(\d+))?/);
    if (!r) continue;
    const a = Number(r[1]);
    const b = r[2] ? Number(r[2]) : a;
    for (let i = a; i <= b; i++) out.push(i);
  }
  return out;
}

/** "Arrays and Hashing (Weeks 1–2)" → "Arrays and Hashing"; "Design Problems (Week 22): very common…" → title + subtitle */
function cleanTitle(raw) {
  const subtitleMatch = raw.match(/\)\s*:\s*(.+)$/);
  const title = raw.replace(/\s*\(.*$/, '').replace(/:$/, '').trim();
  return { title: stripMd(title), subtitle: subtitleMatch ? stripMd(subtitleMatch[1]) : null };
}

/** Markdown between a heading line (exact prefix) and the next heading of the same or higher level. */
function sectionMd(md, headingPrefix) {
  const lines = md.split('\n');
  const start = lines.findIndex((l) => l.startsWith(headingPrefix));
  if (start < 0) return '';
  const level = headingPrefix.match(/^#+/)[0].length;
  const out = [lines[start]];
  let inCode = false;
  for (let i = start + 1; i < lines.length; i++) {
    const line = lines[i];
    if (line.startsWith('```')) inCode = !inCode;
    const h = !inCode && line.match(/^(#+)\s/);
    if (h && h[1].length <= level) break;
    out.push(line);
  }
  return trimBlankLines(out).join('\n');
}

function tableRows(md) {
  return md
    .split('\n')
    .filter((l) => isTableRow(l) && !isSeparatorRow(l))
    .map(splitRow)
    .slice(1); // drop header row
}

// ---------- problem sheets ----------
const problems = new Map(); // slug → problem
const topics = [];

function parseSheet(md, sheet) {
  const lines = md.split('\n');
  let section = null;
  let parentWeeks = [];
  let current = null;
  let inCode = false;

  const startTopic = (rawTitle, isSub) => {
    const { title, subtitle } = cleanTitle(rawTitle);
    const ownWeeks = parseWeekList(rawTitle);
    const weeks = ownWeeks.length ? ownWeeks : isSub ? parentWeeks : [];
    if (!isSub) parentWeeks = weeks;
    const id = isSub ? `s${sheet}-${section}-${slugify(title)}` : `s${sheet}-${section}`;
    current = { id, sheet, section, title, subtitle, weeks, notes: [], problemSlugs: [] };
    topics.push(current);
  };

  lines.forEach((line, index) => {
    if (line.startsWith('```')) inCode = !inCode;
    if (!inCode) {
      const h2 = line.match(/^## (.*)$/);
      if (h2) {
        const sm = h2[1].match(/^§(\d+)\s+(.*)$/);
        if (sm) {
          section = Number(sm[1]);
          startTopic(sm[2], false);
        } else {
          section = null;
          current = null;
        }
        return;
      }
      const h3 = line.match(/^### (.*)$/);
      if (h3 && section !== null) {
        startTopic(h3[1], true);
        return;
      }
    }
    if (!current) return;

    if (!inCode && isTableRow(line)) {
      const cells = splitRow(line);
      const linkIdx = cells.findIndex((c) => /leetcode\.com\/problems\//.test(c));
      if (linkIdx < 0) return; // header or separator row
      const link = cells[linkIdx].match(
        /\[(\d+)\.\s+([^\]]+)\]\((https:\/\/leetcode\.com\/problems\/([a-z0-9-]+)\/?)\)/,
      );
      if (!link) fail(`${FILES[`sheet${sheet}`]} line ${index + 1}: can't read the problem link`);
      const difficulty = cells[linkIdx + 1];
      if (!['E', 'M', 'H'].includes(difficulty))
        fail(`${FILES[`sheet${sheet}`]} line ${index + 1}: difficulty must be E, M or H (got "${difficulty}")`);
      const slug = link[4];
      const core = cells.slice(0, linkIdx).includes('⭐');
      const hint = stripMd(cells[linkIdx + 2] ?? '');
      const existing = problems.get(slug);
      if (existing) {
        if (!existing.topicIds.includes(current.id)) existing.topicIds.push(current.id);
        existing.core = existing.core || core;
        if (!existing.hint && hint) existing.hint = hint;
      } else {
        problems.set(slug, {
          slug,
          number: Number(link[1]),
          title: link[2].trim(),
          url: link[3].endsWith('/') ? link[3] : `${link[3]}/`,
          difficulty,
          core,
          premium: cells[linkIdx].includes('🔒'),
          hint,
          topicIds: [current.id],
        });
      }
      if (!current.problemSlugs.includes(slug)) current.problemSlugs.push(slug);
      return;
    }
    current.notes.push(line);
  });
}

const sheets = { 4: read(FILES.sheet4), 5: read(FILES.sheet5), 6: read(FILES.sheet6) };
for (const [sheet, md] of Object.entries(sheets)) parseSheet(md, Number(sheet));

// ---------- templates ----------
function parseCodeHeadings(md, idPrefix, source) {
  const lines = md.split('\n');
  const result = [];
  for (let i = 0; i < lines.length; i++) {
    const h = lines[i].match(/^### (.*)$/);
    if (!h) continue;
    let j = i + 1;
    while (j < lines.length && !lines[j].startsWith('```') && !lines[j].startsWith('#')) j++;
    if (j >= lines.length || !lines[j].startsWith('```')) continue;
    const code = [];
    let k = j + 1;
    while (k < lines.length && !lines[k].startsWith('```')) code.push(lines[k++]);
    const numbered = h[1].match(/^(\d+\.\d+)\s+(.*)$/);
    const title = stripMd(numbered ? numbered[2] : h[1]);
    const id = numbered ? numbered[1] : `${idPrefix}${slugify(title)}`;
    result.push({ id, title, code: code.join('\n'), source });
  }
  return result;
}

const templates = [
  ...parseCodeHeadings(read(FILES.templates), '', 'Pattern Templates'),
  ...parseCodeHeadings(read(FILES.toolkit), 'tk-', 'Swift Toolkit'),
];
const templateIdByTitle = (prefix) => templates.find((t) => t.title.startsWith(prefix))?.id;

const TEMPLATE_RULES = [
  ['arrays and hashing', () => []],
  ['prefix', () => ['3.3']],
  ['two pointers', () => ['3.1']],
  ['sliding window', () => ['3.2', templateIdByTitle('Deque')]],
  ['stack', () => ['3.6']],
  ['binary search', () => ['3.4', '3.5']],
  ['linked list', () => ['3.7', '3.8']],
  ['backtracking', () => ['3.9']],
  ['trees', () => ['3.10', '3.11']],
  ['tries', () => [templateIdByTitle('Trie')]],
  ['heap', () => [templateIdByTitle('Heap')]],
  ['graphs: bfs', () => ['3.12', '3.13', '3.14', templateIdByTitle('Union-Find'), templateIdByTitle('Queue')]],
  ['advanced graphs', () => ['3.15']],
  ['dynamic programming', () => ['3.16']],
  ['intervals', () => ['3.17']],
  ['bit manipulation', () => ['3.18']],
];

const templateIds = new Set(templates.map((t) => t.id));
for (const topic of topics) {
  const lower = topic.title.toLowerCase();
  const rule = TEMPLATE_RULES.find(([key]) => lower.includes(key));
  topic.templateIds = (rule ? rule[1]() : []).filter((id) => id && templateIds.has(id));
}

// ---------- roadmap ----------
const roadmap = read(FILES.roadmap);

function refToTopicIds(ref) {
  const ids = [];
  for (const part of ref.split(',').map((p) => p.trim())) {
    const m = part.match(/^0?(\d)(?:\s*§(\d+))?$/);
    if (!m) continue;
    const sheet = Number(m[1]);
    const section = m[2] ? Number(m[2]) : null;
    for (const t of topics)
      if (t.sheet === sheet && (section === null || t.section === section)) ids.push(t.id);
  }
  return ids;
}

const weeks = [];
const checkpoints = [];
for (const cells of tableRows(sectionMd(roadmap, '## 24-week timetable'))) {
  const [week, pattern, sheetRef, target, milestone] = cells;
  if (/^\d+$/.test(week)) {
    const targetNum = target.match(/^(\d+)/);
    weeks.push({
      week: Number(week),
      pattern: stripMd(pattern),
      sheetRef: stripMd(sheetRef),
      target: stripMd(target),
      targetCount: targetNum ? Number(targetNum[1]) : null,
      milestone: stripMd(milestone).replace(/^—$/, ''),
      topicIds: refToTopicIds(stripMd(sheetRef)),
    });
  } else if (/checkpoint/i.test(pattern)) {
    const after = pattern.match(/week\s+(\d+)/i);
    checkpoints.push({
      afterWeek: after ? Number(after[1]) : null,
      title: stripMd(pattern.replace(/\(.*\)/, '')),
      milestone: stripMd(milestone),
    });
  }
}
if (weeks.length < 20) fail(`Expected ~24 weeks in the timetable, found ${weeks.length}`);

const firstNumber = (s) => {
  const m = String(s).match(/\d+/);
  return m ? Number(m[0]) : null;
};
const monthlyTargets = tableRows(sectionMd(roadmap, '## Progress targets')).map(
  ([month, total, mediums, hards, contest]) => ({
    month: Number(month),
    totalLabel: total,
    total: firstNumber(total),
    mediums: firstNumber(mediums),
    hards: firstNumber(hards),
    contest: stripMd(contest ?? ''),
  }),
);

const dailyScheduleMd = sectionMd(roadmap, '## Daily schedule');

// ---------- checklists ----------
function checklistItems(md, headingPrefix, group) {
  return sectionMd(md, headingPrefix)
    .split('\n')
    .map((l) => l.match(/^- \[[ x]\] (.*)$/))
    .filter(Boolean)
    .map((m, i) => ({ id: `${slugify(group)}-${i + 1}`, group, text: stripMd(m[1]) }));
}
const platforms = read(FILES.platforms);
const checklist = [
  ...checklistItems(roadmap, '## Week 0', 'Week 0 setup'),
  ...checklistItems(platforms, '## 7. Final checklist', 'Final checklist before applying'),
];

// ---------- guides ----------
const guides = [
  { id: 'start-here', title: 'Start Here: Strategy & Method', md: read(FILES.readme) },
  { id: 'roadmap', title: 'Roadmap & Timetable', md: roadmap },
  { id: 'swift-toolkit', title: 'Swift DSA Toolkit', md: read(FILES.toolkit) },
  { id: 'pattern-templates', title: 'Pattern Recognition & Templates', md: read(FILES.templates) },
  { id: 'platforms', title: 'Platforms, Contests & Interview Day', md: platforms },
];

// ---------- output ----------
const problemList = [...problems.values()];
const coreCount = problemList.filter((p) => p.core).length;
if (problemList.length < 300) fail(`Only ${problemList.length} problems parsed; expected ~360`);

const out = {
  generatedAt: new Date().toISOString(),
  counts: { problems: problemList.length, core: coreCount, topics: topics.length, weeks: weeks.length },
  topics: topics.map(({ notes, ...t }) => ({ ...t, notesMd: trimBlankLines(notes).join('\n') })),
  problems: problemList,
  templates,
  weeks,
  checkpoints,
  monthlyTargets,
  dailyScheduleMd,
  checklist,
  guides,
};

mkdirSync(dirname(outFile), { recursive: true });
writeFileSync(outFile, JSON.stringify(out, null, 1));
console.log(
  `✔ content.json: ${problemList.length} problems (${coreCount} core), ${topics.length} topics, ` +
    `${templates.length} templates, ${weeks.length} weeks, ${checkpoints.length} checkpoints, ` +
    `${checklist.length} checklist items, ${guides.length} guides`,
);
for (const t of topics)
  console.log(`  ${t.id.padEnd(40)} ${String(t.problemSlugs.length).padStart(3)}  weeks=[${t.weeks.join(',')}]  templates=[${t.templateIds.join(',')}]`);
