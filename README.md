# DSA Mastery Tracker

An offline Android app (iOS works too) that holds the whole **DSA Mastery Plan** (361 problems with links and hints, 22 topics, code templates, the 24-week timetable and all the guides) and tracks your progress, re-solve schedule and performance.

**First time? Follow [`SETUP.md`](SETUP.md).**
Design documents: [`docs/`](docs/).

## Features
- **Today**: current plan week and milestone, weekly target progress, re-solves due, problems to continue, suggested next problems, streak, backup reminder
- **Topics**: all 22 topics with progress bars; search all problems; topic pages with the pattern's notes and Swift templates, filters (status, due, difficulty, core, premium) and sorting
- **Problem page**: LeetCode / NeetCode links, 5 statuses, timer, attempt log (minutes, outcome, key trick, mistake, complexity), hint locked for 20 minutes (optional), notes, attempt history
- **Re-solve schedule**: solved with help → day 3, 10, 30; solved alone → day 10, 30; passing the last one → Mastered
- **Plan**: Track A (24 weeks) or B (intensive), week pages with milestones and daily schedule, checkpoints, monthly targets vs. actual
- **Stats**: totals, by difficulty, average solve time vs. targets, last 8 weeks charts, 26-week activity heatmap, re-solve stats, per-topic progress with the weakest topic highlighted, mock interview averages
- **More**: all 5 guides rendered in-app, mock interview log (6 scores), contest log, checklists, settings, backup export/import
- Daily reminder notification with the real number of re-solves due that day
- Light and dark mode

## Statuses
| Status | Meaning |
|---|---|
| To Do | Not attempted yet |
| Attempting | Started, not finished |
| Revisit | Solved with help (hint or solution). Re-solve it |
| Solved | Solved alone at least once |
| Mastered | Passed the final (day 30) re-solve |

Logging an attempt updates the status automatically. You can also change it by hand.

## Tech
Expo SDK 58 · React Native · TypeScript · Expo Router · expo-sqlite · expo-notifications · expo-file-system / sharing / document-picker.

Changes from `docs/02-Technical-Design.md` to keep dependencies small:
- Plain `expo-sqlite` queries instead of Drizzle ORM
- React context instead of Zustand
- A small built-in Markdown renderer and simple View-based charts instead of extra libraries

## Project structure
```
content/plan/            the plan's Markdown files (source of all content)
scripts/
  build-content.mjs      Markdown → src/content/generated/content.json
  sync-plan.mjs          copies the plan files from ../DSA-Mastery-Plan
src/
  app/                   screens (Expo Router)
    (tabs)/              Today, Topics, Plan, Stats, More
    problem/[slug].tsx   problem page
    topic/[id].tsx       topic page
    week/[week].tsx      plan week page
    guide/[id].tsx       guide reader
    mocks, contests, checklist, settings, backup
  components/            UI pieces (buttons, badges, charts, Markdown, timer, modal)
  content/               typed access to the generated content
  db/                    SQLite migrations and queries
  domain/                pure logic: re-solve rules, plan weeks, stats, backup format
  notifications/         daily reminder scheduling
  state/AppData.tsx      app state + actions (loads the database into memory)
  theme/                 colours, light/dark
__tests__/               unit tests for the domain logic
```

## Scripts
| Command | What it does |
|---|---|
| `npm start` | Start the dev server (scan the QR code with Expo Go) |
| `npm test` | Unit tests |
| `npm run typecheck` | TypeScript check |
| `npm run lint` | ESLint |
| `npm run content` | Rebuild content from `content/plan/` |
| `npm run content:sync` | Copy the plan from `../DSA-Mastery-Plan`, then rebuild |
