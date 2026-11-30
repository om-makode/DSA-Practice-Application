## DSA Mastery Plan: Start Here

A structured plan to go from "I can solve some easy problems" to **solving most medium problems in 25–30 minutes**, which is the level that clears product-company interviews.

Written for an iOS engineer who solves problems in **Swift** and runs this alongside the iOS study plan (`~/Desktop/iOS-Career-Plan/02-24-Week-Study-Plan.md`). The weekly DSA pattern order here matches that plan.

---

## Files in this folder

| File | What it is | When to use |
|---|---|---|
| `00-README-Start-Here.md` | Strategy, method, rules (this file) | Read fully once, re-read monthly |
| `01-Roadmap-and-Timetable.md` | Phases, 24-week timetable, daily schedule, milestones | Every Sunday when planning the week |
| `02-Swift-DSA-Toolkit.md` | Swift tricks, pitfalls, and ready-made Heap / Queue / Deque / Union-Find / Trie | Week 0, then whenever needed |
| `03-Pattern-Templates.md` | How to recognize each pattern + code templates in Swift | Before starting each new pattern |
| `04-Problem-Sheet-Foundations.md` | Arrays, hashing, two pointers, sliding window, stack, binary search, linked list | Weeks 1–8 |
| `05-Problem-Sheet-Trees-Graphs.md` | Backtracking, trees, tries, heaps, graphs, advanced graphs | Weeks 8–14 |
| `06-Problem-Sheet-DP-Greedy-Advanced.md` | DP, greedy, intervals, math, bits, strings, design, advanced topics | Weeks 14–24 |
| `07-Platforms-Contests-and-Interview-Day.md` | All platform links, contest plan, mock plan, interview-day strategy, tracker | Ongoing |

**About 360 problems in total.**
- ⭐ = **core** (~163 problems, mostly from the Blind 75 / NeetCode 150 lists). **These are mandatory.**
- No star = extra practice for the same pattern. Do these after the core, or when a pattern feels weak.
- 🔒 = LeetCode Premium. A free version exists on NeetCode's practice page (search by name) or LintCode.

---

## Honest expectations

| Stage | What it looks like | Typical time (at ~10 problems/week) |
|---|---|---|
| 0. Beginner | Can't start mediums without help | — |
| 1. Pattern learner | Solves mediums after seeing a similar one | 6–8 weeks |
| 2. Pattern user | Recognizes the pattern within 5 minutes for most mediums | 3–4 months |
| 3. Interview-ready | Solves ~70% of unseen mediums in 30 minutes while explaining | 5–6 months (150–200 problems done properly) |
| 4. Strong | Most mediums + some hards; good in contests | 9–12 months |

**Interview-ready is reached by solving problems deeply and re-solving them, not by solving 1,000 problems once.** 200 problems done properly beats 600 done by reading solutions.

---

## The learning method (follow this for every pattern)

### Step 1: Learn the pattern (day 1 of the week, 45–60 min)
1. Watch the NeetCode video for the pattern's first ⭐ problem, or read the pattern section in `03-Pattern-Templates.md`.
2. Type the template from memory into Xcode / LeetCode. Repeat until you can write it without looking.

### Step 2: Solve with the UMPIRE method (every problem)
| Step | What you do | Time |
|---|---|---|
| **U**nderstand | Restate the problem. Write 2–3 examples, including edge cases (empty, one element, duplicates, negatives, very large) | 3–5 min |
| **M**atch | Which pattern fits? Check the constraints (see the table in file 03) | 2–3 min |
| **P**lan | Write the steps in plain English or comments. State the time and space complexity *before* coding | 5 min |
| **I**mplement | Write clean code with clear names | 10–15 min |
| **R**eview | Dry-run the code by hand on one example. Look for off-by-one errors and empty input | 3 min |
| **E**valuate | Final complexity; could it be better? | 2 min |

### Step 3: The "stuck" rule
- **Stuck for 20–25 minutes with no progress?** Read the hint column in the sheet. Try for 10 more minutes.
- **Still stuck?** Watch/read the solution, **close it**, wait 1 hour, then write it from scratch yourself.
- Mark it 🔁 (needs a re-solve). A problem only counts as done when you have solved it alone.

### Step 4: Spaced repetition (the most skipped and most important step)
Re-solve every problem marked 🔁 or ⭐ on this schedule:
- **Day 3** → **Day 10** → **Day 30**, from a blank editor, timed.
- Sunday is revision day: re-solve 4–6 old problems (see the timetable).

### Step 5: Write a 3-line note per problem
In a `dsa-notes.md` file (or a spreadsheet; see the tracker in file 07):
```
#560 Subarray Sum Equals K | Prefix sum + hashmap | O(n)/O(n)
Trick: count[prefix - k]; seed count[0] = 1
Mistake I made: tried sliding window (fails because of negative numbers)
```
These notes become your revision sheet before interviews.

---

## Rules

1. **Solve in Swift**, the language you'll use in iOS interviews. Learn the Swift-specific traps (file 02) early.
2. **No AI help while solving.** Use AI only after solving, to review your code or explain a concept.
3. **Always say the complexity aloud.** Interviewers grade communication as much as code.
4. **Time yourself.** Targets: Easy ≤ 15 min, Medium ≤ 30 min, Hard ≤ 45 min (by month 4).
5. **Talk while solving** at least twice a week (record yourself). Silent solving doesn't transfer to interviews.
6. **Quality over count.** Never chase streaks with easy problems you already know.
7. **Weak pattern? Go back.** If you fail 2 problems of a pattern in a mock, redo 3 more from the sheet that week.

---

## What interviewers actually evaluate

| Signal | How to show it |
|---|---|
| Problem understanding | Clarifying questions, examples, edge cases before coding |
| Approach | Brute force first (in words), then optimize, with reasons |
| Coding | Clean, readable Swift; good names; small helper functions |
| Correctness | Dry-run and test without being asked |
| Complexity | Correct Big-O for time and space |
| Communication | Thinking aloud; accepting hints well |

A correct optimal solution in silence can score **lower** than a slightly slower solution explained clearly.

---

## Quick start (today)

1. Read `02-Swift-DSA-Toolkit.md` and type the Heap and Queue implementations yourself.
2. Create accounts on LeetCode and NeetCode.
3. Open `04-Problem-Sheet-Foundations.md` and solve: 1. Two Sum, 217. Contains Duplicate, 242. Valid Anagram.
4. Create your tracker (template in file 07).
