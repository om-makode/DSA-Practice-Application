# DSA Mastery Tracker: Development Plan

**Rule that protects your preparation:** the 45 minutes of daily DSA practice never gets skipped for app work. App work uses separate time (weekends + 1–2 evenings).

**Target:** a usable version 1 on your Android phone in **2 weekends (~18–22 hours)**, then small additions over the following weeks.

---

## Milestones

### M0: Project setup (~2 hours)
- [ ] Create the Expo app with TypeScript and Expo Router (`npx create-expo-app@latest`)
- [ ] ESLint, Prettier, strict TypeScript, Jest
- [ ] Theme tokens (light/dark), bottom tabs with empty screens
- [ ] Run it on your Android phone with **Expo Go** (scan the QR code)
- [ ] `git init` and first commit
- **Done when:** the 5 empty tabs open on your phone

### M1: Content pipeline (~3–4 hours)
- [ ] `scripts/build-content.ts`: parse sheets 04–06 → `problems.json`, `topics.json`
- [ ] Parse timetable (01), templates (03), guides, checklist (07)
- [ ] Handle duplicate problems and premium/core flags
- [ ] Unit tests: sample rows, duplicate handling, counts check (~361 problems, ~163 core)
- [ ] `npm run content` command
- **Done when:** JSON is generated with correct counts and tests pass

### M2: Database and domain logic (~3–4 hours)
- [ ] Drizzle schema + migrations (expo-sqlite)
- [ ] Repositories: progress, attempts, settings
- [ ] `domain/review.ts` with full unit tests (all status transitions, D3/D10/D30 scheduling, failures, early re-solves)
- [ ] `domain/plan.ts` (current week from start date)
- **Done when:** all domain tests pass

### M3: Topics, problem list and problem detail (~5–6 hours) ← core of v1
- [ ] Topics screen with progress rings
- [ ] Topic detail: template, filters (status, difficulty, core, premium, due), problem list
- [ ] Problem detail: links, hidden hint, status picker, notes
- [ ] Timer + "Log attempt" sheet (minutes, outcome, key trick, mistake, complexity)
- [ ] Attempt history and next re-solve date
- **Done when:** you can find any problem, open LeetCode, time it and log the attempt; status updates automatically

### M4: Today screen and reminders (~3 hours)
- [ ] Current week card, weekly target progress, suggested next problems
- [ ] Re-solves due / overdue list
- [ ] Streak, quick stats, "Continue" (Attempting) list
- [ ] Daily local notification at your chosen time ("3 re-solves due today")
- **Done when:** the app tells you what to do today

### M5: Build the APK and start using it (~1–2 hours)
- [ ] Set up EAS, build an Android APK (`eas build -p android --profile preview`)
- [ ] Install on your phone; check notifications work in the real build
- [ ] Export backup works (needed before using it daily)
- **🎉 Version 1 done: use it daily from here**

---

### After v1 (one milestone per week or two, ~3–4 hours each)

### M6: Plan tab
- [ ] Track A/B toggle, week list with progress, week detail with daily schedule
- [ ] Milestone checkboxes, checkpoints, monthly targets vs. actual

### M7: Stats tab
- [ ] Totals, per-topic chart, weakest topic
- [ ] Average time by difficulty with trend
- [ ] Activity heatmap, alone vs. with-help ratio, re-solve completion rate

### M8: Guides and checklist
- [ ] Markdown rendering for all guide files, with search
- [ ] Final checklist with checkboxes

### M9: Mock and contest logs
- [ ] Mock interview form (6 scores) + history + averages in Stats
- [ ] Contest log

### M10: Polish and safety
- [ ] Import backup (with validation and merge)
- [ ] Weekly backup reminder
- [ ] Empty states, haptics, accessibility labels, large-font check
- [ ] Performance check of the 361-item list (FlashList if needed)

### Later ideas (only if useful)
- Home screen widget (re-solves due, streak)
- iOS build from the same code (or a native SwiftUI version as an iOS portfolio project)
- AI hints through a small backend that give step-by-step hints, never the full solution
- Optional cloud sync

---

## Time summary

| Milestone | Hours |
|---|---|
| M0–M5 (Version 1) | ~18–22 |
| M6–M10 | ~15–20 (spread over 4–6 weeks) |

## Definition of done (every milestone)
- Works on your Android phone
- Domain logic covered by unit tests; tests pass
- No TypeScript errors or lint warnings
- Committed to git with a clear message

## Risks and how to handle them

| Risk | Mitigation |
|---|---|
| App building replaces DSA practice | Daily 45 min of problems comes first; app work only on separate time |
| Markdown format changes break the parser | Parser fails loudly with the row number; counts checked in tests |
| Losing progress (phone change, reinstall) | JSON export from v1, weekly backup reminder |
| Notifications not firing in Expo Go | Test in the APK build (M5) |
| Scope creep | Ship v1 (M0–M5) before adding anything else |
