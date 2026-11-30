# DSA Mastery Tracker: Product Spec

**One line:** an offline Android app (iOS later) that holds the full DSA Mastery Plan (every topic, problem, link, hint, template, timetable and guide) and tracks your progress, re-solve schedule and performance.

**User:** one person (you). No login, no server, all data stays on the phone.
**Content source:** the `~/Desktop/DSA-Mastery-Plan/` Markdown folder. The app is generated from it, so the folder stays the single source of truth.

---

## 1. Problem statuses

Five statuses that match the study method (solve alone → re-solve on day 3, 10 and 30 → mastered):

| Status | Icon / color | Meaning | How it's set |
|---|---|---|---|
| **To Do** | ⚪ grey | Not attempted yet | Default |
| **Attempting** | 🟡 amber | Started but not finished (stuck, or will continue later) | Manual, or starting the timer |
| **Revisit** | 🔁 orange | Solved **with help** (hint or solution). Must re-solve | Logging an attempt with outcome "Needed hint" or "Saw solution" |
| **Solved** | ✅ green | Solved **alone** at least once | Logging an attempt with outcome "Solved alone" |
| **Mastered** | ⭐ purple | Re-solved alone from a blank editor after the final (day 30) review | Automatic, after passing the last scheduled re-solve |

You can always change the status by hand. Automatic changes only happen when you log an attempt.

## 2. Re-solve (spaced repetition) rules

| Event | Next re-solve due |
|---|---|
| First solve was **Revisit** (needed help) | Day 3 → then day 10 → then day 30 |
| First solve was **Solved alone** | Day 10 → then day 30 |
| A scheduled re-solve **passes** (solved alone) | Move to the next step; after the day-30 step → **Mastered** |
| A scheduled re-solve **fails** (needed help) | Status → Revisit, schedule restarts at day 3 |
| Problem is not ⭐ core and was solved alone | Only one review (day 30), optional (setting) |

Due re-solves appear on the **Today** screen and in a daily notification.

---

## 3. Screens

Bottom tabs: **Today · Topics · Plan · Stats · More**

### 3.1 Today (home)
- Greeting + **current week** of the plan ("Week 5 · Binary Search")
- **Re-solves due today** (and overdue), each one tap to open
- **This week's target**: progress bar (e.g. 6 / 10 new problems) + suggested next problems (unsolved ⭐ of the week's topic first)
- **Streak**: days in a row with at least one logged attempt
- Quick stats row: total solved, mediums solved, average medium time this week
- "Continue" card for problems marked Attempting

### 3.2 Topics
- List of all **22 topic sections** from the sheets (Arrays & Hashing, Prefix Sums & Matrix, Two Pointers, Sliding Window, Stack, Binary Search, Linked List, Backtracking, Trees & BST, Tries, Heap, Graphs, Advanced Graphs, 1D DP, 2D DP, Greedy, Intervals, Math, Bits, Strings, Design, Advanced)
- Each row: name, plan week, progress ring (solved / total), core progress (⭐ x / y), status color bar
- **Topic detail**:
  - Header: progress, average time, success rate (alone vs. with help)
  - "Learn" section: the pattern's **template code** (from file 03), the pattern's keywords, and the Swift tips that apply
  - **Problem list** with filters: status · difficulty · ⭐ core only · 🔒 premium hidden/shown · due for re-solve
  - Sort: sheet order (default), difficulty, status, last attempted

### 3.3 Problem detail
- Number, title, difficulty chip, ⭐ core / 🔒 premium badges, topic, plan week
- Buttons: **Open on LeetCode**, **Search on NeetCode** (and a YouTube search for the NeetCode video)
- **Hint**: hidden behind "Reveal hint". Optional setting: only allow it after 20 minutes on the timer (matches the "stuck rule")
- **Status picker** (5 statuses)
- **Timer**: start / pause / stop → "Log attempt" sheet: minutes (pre-filled), outcome (Solved alone / Needed hint / Saw solution / Gave up), and 3 note fields matching the README format: **Key trick**, **Mistake**, **Complexity**
- **Attempt history** (date, minutes, outcome)
- **Re-solve schedule**: next due date and which step (D3 / D10 / D30)
- Personal **notes** (free text)

### 3.4 Plan (timetable)
- Toggle **Track A (24 weeks)** / **Track B (intensive)**, with a start date (set in Settings)
- Week list with the topic, target, milestone, and auto-calculated progress (problems of that topic solved during that week)
- Week detail: daily schedule (Mon–Sun activities from file 01), the week's milestone checkbox, links into the topic
- Checkpoints (end of weeks 8 and 14) with a link to log a mock
- **Monthly targets table** (target vs. your actual numbers)

### 3.5 Stats
- Totals: solved / mastered / revisit / attempting, by difficulty (E/M/H)
- **Per-topic bar chart** (solved %), with the **weakest topic** highlighted (lowest success rate with at least 3 attempts)
- **Average solve time** by difficulty, with trend over the last 8 weeks (target lines at 15 / 30 / 45 min)
- **Activity heatmap** (GitHub-style, last 6 months)
- Solved alone vs. with help ratio over time
- Re-solve completion rate (done on time / due)
- Mock interview score averages (6 categories)

### 3.6 More
- **Guides** (rendered Markdown, searchable): Start Here (strategy), Roadmap, Swift Toolkit, Pattern Templates, Platforms & Interview Day
- **Mock interviews log**: date, problems, 6 scores (1–4), notes
- **Contest log**: date, contest name, problems solved (Q1–Q4), rank, notes
- **Final checklist** (from file 07) with checkboxes
- **Settings**: track, start date, daily reminder time, hint lock on/off, show premium problems, theme (system/light/dark)
- **Backup**: export all progress to a JSON file (share to Google Drive, etc.) and import it back

---

## 4. Non-functional requirements
- **Offline-first**: everything works without internet (except opening links)
- **Fast**: problem list of 361 items scrolls smoothly; app opens in under 2 seconds
- **Safe content updates**: when the Markdown plan is edited and the app is rebuilt, existing progress is kept (problems are identified by their LeetCode slug)
- **Dark mode** and readable font sizes
- **Data safety**: weekly reminder to export a backup (no cloud by default)

## 5. Out of scope for now
- Accounts, cloud sync, multiple users
- Automatic sync with your LeetCode account (LeetCode has no official public API)
- AI hints (possible later version through a small backend)
- Home screen widget (possible later version)
