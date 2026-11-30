# DSA Mastery Tracker: Technical Design

## 1. Tech stack

| Area | Choice | Why |
|---|---|---|
| Framework | **React Native + Expo** (latest stable SDK at build time) | Android now, iOS later from the same code; no Android Studio needed to start |
| Language | **TypeScript** (strict mode) | Type safety; useful skill beyond mobile |
| Navigation | **Expo Router** (file-based) | Standard for new Expo apps; tabs + stacks with little code |
| Local database | **expo-sqlite** + **Drizzle ORM** | Real queries for stats (group by topic, averages); typed schema; migrations |
| UI state | **Zustand** | Small and simple (timer state, filters, settings cache) |
| Markdown | **react-native-markdown-display** | Renders the guide files and templates |
| Code blocks | Monospace style first; syntax highlighting later if needed | Keep v1 simple |
| Charts | **react-native-gifted-charts** (or victory-native) | Bar/line charts for stats |
| Notifications | **expo-notifications** (local, scheduled) | Daily re-solve reminder; no server |
| Links | **expo-web-browser** / `Linking` | Opens LeetCode/NeetCode |
| Backup | **expo-file-system** + **expo-sharing** + **expo-document-picker** | Export/import JSON |
| Testing | **Jest** (+ React Native Testing Library for a few screens) | Parser, re-solve logic and stats queries must be tested |
| Builds | **Expo Go** for development; **EAS Build** to produce an **APK** to install on your phone | Some features (like scheduled notifications) behave more reliably in a real build than in Expo Go |
| Lint/format | ESLint + Prettier | Clean code |

Check every library's current version and Expo compatibility (`npx expo install <package>`) when starting. Don't pin versions from this document.

---

## 2. Content pipeline (Markdown → app data)

The app never edits the plan files. A build-time script reads them and generates bundled JSON.

```
~/Desktop/DSA-Mastery-Plan/*.md
          │  npm run content   (scripts/build-content.ts, run with Node)
          ▼
src/content/generated/
   ├── topics.json      22 sections: id, title, sheet, order, plan weeks, template ids
   ├── problems.json    361 problems: slug, number, title, url, difficulty, core, premium, hint, topicId, order
   ├── weeks.json       24 weeks: number, topic(s), target, milestone; checkpoints; monthly targets
   ├── templates.json   pattern templates from file 03 (title, code, keywords)
   ├── guides.json      the guide files as Markdown strings (00, 01, 02, 03, 07)
   └── checklist.json   final checklist items (file 07)
```

**Parser rules (problem sheets 04–06):**
- A `## §N Title` heading starts a topic; `### ...` sub-headings (e.g. "Prefix sums and matrix") become their own topic
- Each table row with a `leetcode.com/problems/<slug>/` link becomes a problem:
  - `| ⭐ |` in the Core column → `core: true`
  - `🔒` after the link → `premium: true`
  - `[123. Title](url)` → `number`, `title`, `url`, `slug`
  - Diff column `E/M/H` → `difficulty`
  - Hint column → `hint`
- **Duplicates** (e.g. #152 and #146 appear twice): the problem is stored once; extra appearances are stored as topic links (`problem_topics` table), so progress is shared
- The script **fails loudly** if a row can't be parsed, and prints counts (expected: ~361 unique problems, ~163 core) so changes in the Markdown are noticed

**Parser rules (other files):** weeks from the timetable table in 01; templates from `### 3.x` blocks in 03; guides stored as raw Markdown.

---

## 3. Database schema (SQLite via Drizzle)

Static content lives in the bundled JSON (read-only). **The database only stores your progress**, keyed by the problem slug, so content updates never break progress.

```sql
-- one row per problem you have touched
problem_progress (
  slug             TEXT PRIMARY KEY,      -- e.g. "two-sum"
  status           TEXT NOT NULL,         -- todo | attempting | revisit | solved | mastered
  review_step      INTEGER,               -- 0 = none, 1 = D3, 2 = D10, 3 = D30
  next_review_at   TEXT,                  -- ISO date, null if none
  notes            TEXT,
  first_solved_at  TEXT,
  updated_at       TEXT NOT NULL
)

attempts (
  id          INTEGER PRIMARY KEY AUTOINCREMENT,
  slug        TEXT NOT NULL,
  started_at  TEXT NOT NULL,
  minutes     INTEGER NOT NULL,
  outcome     TEXT NOT NULL,              -- alone | hint | solution | gave_up
  is_review   INTEGER NOT NULL DEFAULT 0, -- 1 if this was a scheduled re-solve
  key_trick   TEXT,
  mistake     TEXT,
  complexity  TEXT
)

mocks (
  id INTEGER PRIMARY KEY AUTOINCREMENT, date TEXT, problems TEXT,
  understanding INTEGER, approach INTEGER, code INTEGER,
  testing INTEGER, communication INTEGER, time_mgmt INTEGER, notes TEXT
)

contests (
  id INTEGER PRIMARY KEY AUTOINCREMENT, date TEXT, name TEXT,
  solved TEXT,                            -- e.g. "Q1,Q2"
  rank INTEGER, notes TEXT
)

week_milestones (week INTEGER PRIMARY KEY, done INTEGER, done_at TEXT)
checklist_items (id TEXT PRIMARY KEY, done INTEGER, done_at TEXT)
settings (key TEXT PRIMARY KEY, value TEXT)   -- track, startDate, reminderTime, hintLock, showPremium, theme
```

Indexes: `attempts(slug)`, `attempts(started_at)`, `problem_progress(status)`, `problem_progress(next_review_at)`.

---

## 4. Core logic (pure TypeScript, fully unit-tested)

| Module | Responsibility |
|---|---|
| `domain/review.ts` | Re-solve rules: given current progress + a new attempt → new status, review step, next due date |
| `domain/stats.ts` | Topic progress, success rates, weakest topic, average times, streak, heatmap data |
| `domain/plan.ts` | Current week from start date + track; weekly targets vs. actual |
| `domain/backup.ts` | Export/import format (versioned JSON), validation, merge |

Keeping these as **pure functions** (no React, no database) makes them easy to test and reuse if an iOS SwiftUI version is built later.

**Review logic sketch:**
```ts
type Outcome = 'alone' | 'hint' | 'solution' | 'gave_up';
const STEPS = [3, 10, 30]; // days

function applyAttempt(p: Progress, outcome: Outcome, today: Date, isCore: boolean): Progress {
  if (outcome === 'gave_up') return { ...p, status: 'attempting' };
  const success = outcome === 'alone';
  if (!success) return schedule(p, 'revisit', 0, today);              // restart at D3
  if (p.status === 'revisit' || p.status === 'solved') {
    const next = p.reviewStep + 1;
    return next >= STEPS.length
      ? { ...p, status: 'mastered', reviewStep: STEPS.length, nextReviewAt: null }
      : schedule(p, 'solved', next, today);
  }
  return isCore ? schedule(p, 'solved', 1, today)                      // first solve alone → D10
                : schedule(p, 'solved', 2, today);                     // non-core → D30 only
}
```
(The final version will handle edge cases such as re-solving early; tests will define the exact behaviour.)

---

## 5. Project structure

```
DSA-Tracker-App/
├── docs/                      # this plan
├── scripts/
│   └── build-content.ts       # Markdown → JSON
├── src/
│   ├── app/                   # Expo Router screens
│   │   ├── (tabs)/
│   │   │   ├── index.tsx      # Today
│   │   │   ├── topics/        # list + [topicId].tsx
│   │   │   ├── plan/          # weeks + [week].tsx
│   │   │   ├── stats.tsx
│   │   │   └── more/          # guides, mocks, contests, checklist, settings, backup
│   │   └── problem/[slug].tsx # problem detail (modal/stack)
│   ├── components/            # StatusPicker, DifficultyChip, ProgressRing, Timer, ProblemRow, Chart wrappers
│   ├── content/               # typed loaders for generated JSON
│   │   └── generated/
│   ├── db/                    # Drizzle schema, migrations, client, repositories
│   ├── domain/                # review.ts, stats.ts, plan.ts, backup.ts (pure logic)
│   ├── notifications/         # schedule daily reminder
│   ├── store/                 # Zustand stores (timer, filters, settings)
│   └── theme/                 # colors (light/dark), spacing, typography
├── __tests__/                 # parser, domain logic
├── app.json / eas.json
└── package.json
```

---

## 6. Key decisions and trade-offs

| Decision | Alternative | Reason |
|---|---|---|
| Content bundled as JSON at build time | Parse Markdown on the phone at runtime | Faster startup, parsing errors caught before shipping |
| Progress keyed by slug | Numeric ids | Survives reordering/editing of the sheets |
| SQLite | AsyncStorage / MMKV only | Stats need grouping and aggregation; 1000s of attempts over months |
| Local-only + JSON backup | Cloud sync (Firebase/Supabase) | No accounts or costs; privacy; can be added later |
| Pure domain logic layer | Logic inside components | Testable, portable to a SwiftUI version |
| Android-first | iOS-first | Your phone is Android; iOS works with the same code later |
