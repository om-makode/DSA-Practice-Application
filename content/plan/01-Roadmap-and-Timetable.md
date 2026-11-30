# DSA Roadmap and Timetable

## Choose your track

| Track | Daily time | Duration | Who it's for |
|---|---|---|---|
| **A. Parallel (recommended)** | 45–60 min on weekdays + ~2 hours on Saturday and Sunday | 24 weeks | Doing the iOS study plan at the same time |
| **B. Intensive** | 2–2.5 hours daily | 14–16 weeks | DSA is your only focus (e.g. a notice period before switching) |

Track B uses the same week order but merges weeks: do 1.5–2 weeks of Track A content per calendar week.

---

## Roadmap (dependency order)

```
Big-O + Swift toolkit
        │
Arrays & Hashing ──► Two Pointers ──► Sliding Window
        │                                   │
     Stack ──► Binary Search ──► Linked List │
        │                                   │
Recursion & Backtracking ◄──────────────────┘
        │
Trees (DFS/BFS) ──► BST ──► Tries
        │
Heap / Priority Queue
        │
Graphs (BFS/DFS) ──► Topological sort ──► Union-Find ──► Shortest paths / MST
        │
Intervals ──► Greedy
        │
1D DP ──► 2D DP ──► (Advanced DP)
        │
Bit manipulation, Math, Strings (KMP), Design problems
        │
Mixed practice, Mocks, Contests
```

---

## Week 0 (2–3 days before starting)
- [ ] Big-O: time and space complexity, best/average/worst case, amortized analysis (array append), recursion complexity (recursion tree)
- [ ] Read `02-Swift-DSA-Toolkit.md`; implement Heap, Queue, Deque, Union-Find yourself
- [ ] Learn the constraint → complexity table in `03-Pattern-Templates.md`
- [ ] Set up your tracker (file 07)

---

## 24-week timetable (Track A)

**Weekly target:** about 10 new problems + 4–6 re-solves.
"Core" = the ⭐ problems of that pattern in the problem sheets. "Extra" = non-star problems if time permits.

| Week | Pattern | Sheet | New problems (target) | Milestone |
|---|---|---|---|---|
| 1 | Arrays and hashing | 04 §1 | 10 (core first) | Use `Dictionary` / `Set` fluently in Swift |
| 2 | Hashing + prefix sums + matrix | 04 §1 | 10 | Prefix sum + hashmap trick (#560) |
| 3 | Two pointers | 04 §2 | 10 | 3Sum without hints |
| 4 | Stack + monotonic stack | 04 §4 | 10 | Daily Temperatures in 15 min |
| 5 | Binary search (incl. "search on answer") | 04 §5 | 10 | Koko Eating Bananas without hints |
| 6 | Sliding window | 04 §3 | 10 | Minimum Window Substring (hard) attempted |
| 7 | Linked list | 04 §6 | 10 | LRU Cache implemented in Swift |
| 8 | Recursion and backtracking | 05 §1 | 10 | Subsets / Permutations template from memory |
| — | **Checkpoint 1** (end of week 8) | | | 2 timed mocks: 2 mediums in 50 min each |
| 9 | Binary trees (DFS, BFS) | 05 §2 | 10 | All traversals, iterative + recursive |
| 10 | BST + harder trees | 05 §2 | 10 | Serialize/Deserialize Binary Tree |
| 11 | Heap / priority queue | 05 §4 | 10 | Find Median from Data Stream |
| 12 | Graphs: BFS/DFS on grids and adjacency lists | 05 §5 | 10 | Number of Islands + Rotting Oranges in 20 min |
| 13 | Graphs: topological sort, union-find | 05 §5 | 10 | Course Schedule I/II, Accounts Merge |
| 14 | Intervals + advanced graphs (Dijkstra, MST) | 06 §4, 05 §6 | 10 | Dijkstra template from memory |
| — | **Checkpoint 2** (end of week 14) | | | 3 mocks + 1 LeetCode contest |
| 15 | 1D dynamic programming | 06 §1 | 10 | Know memoization → tabulation conversion |
| 16 | 2D dynamic programming | 06 §2 | 10 | LCS and Edit Distance without hints |
| 17 | Tries | 05 §3 | 6 + revise DP | Search Suggestions System (autocomplete) |
| 18 | Greedy | 06 §3 | 10 | Jump Game II, Gas Station |
| 19 | Bit manipulation + math | 06 §5, §6 | 10 | XOR tricks, fast power |
| 20 | Strings (KMP, parsing) + weak patterns | 06 §7 | 8 + 4 weak | — |
| 21 | Revise trees and graphs (re-solve ⭐) | 05 | 10 re-solves | — |
| 22 | Design problems (LRU, LFU, rate limiter, iterators) | 06 §8 | 8 | Design questions in 30 min |
| 23 | Mixed timed practice + mocks | all | 12 (random ⭐) | 3 mocks this week |
| 24 | Final revision + company-tagged problems | all | Company lists | Ready to interview |

**Weeks 25+ (maintenance while interviewing):** 1 problem/day, 1 contest/week, re-solve ⭐ problems you marked 🔁.

---

## Daily schedule (Track A)

### Weekdays (45–60 min)
| Day | Activity |
|---|---|
| Monday | Learn the week's pattern (template + 1 ⭐ problem with explanation) |
| Tuesday | 2 new problems (UMPIRE method) |
| Wednesday | 2 new problems |
| Thursday | 2 new problems, one solved **aloud** (record yourself) |
| Friday | 1 new problem + re-solve 1 problem from day 3 or day 10 of the spacing schedule |

### Weekend (~2 hours each day)
| Day | Activity |
|---|---|
| Saturday | 3 new problems (1 harder one), **or** the LeetCode Weekly Contest (Sunday morning in India; check the time) |
| Sunday | **Revision**: re-solve 4–6 old problems from blank, timed + update notes + plan next week |

### Track B (intensive) daily routine (2–2.5 hours)
- 20 min: re-solve 1 old problem (spaced repetition)
- 90 min: 3 new problems (UMPIRE, timed)
- 20 min: review solutions of today's problems (better approaches, cleaner code)
- 10 min: notes

---

## Milestones and self-tests

| By end of | You should be able to |
|---|---|
| Week 4 | Solve easy array/hash/stack problems in ≤ 15 min; explain Big-O of everything you write |
| Week 8 | Solve standard mediums from weeks 1–8 in ≤ 30 min; write backtracking from memory |
| Week 14 | Write BFS, DFS, topological sort, union-find, Dijkstra, and heap from memory without errors |
| Week 18 | Turn a recursive DP into memoization and then tabulation; solve classic DP mediums |
| Week 24 | Solve 2 unseen mediums in 50–60 min while talking; attempt hards calmly |

## Checkpoint mock format
- Pick 2 random ⭐ problems you have **not** solved (or solved over a month ago), from different patterns
- 50 minutes total, camera/recording on, talk aloud
- Score yourself 1–4 on: understanding, approach, code, testing, communication
- Any score ≤ 2 → add 3 problems of that pattern to next week

---

## Progress targets

| Month | Total solved (unique) | Mediums | Hards | Contest rating goal (optional) |
|---|---|---|---|---|
| 1 | 35–40 | 15 | 0 | — |
| 2 | 75 | 40 | 2 | First contest |
| 3 | 115 | 65 | 5 | Solve Q1–Q2 consistently |
| 4 | 150 | 90 | 10 | ~1500 |
| 5 | 185 | 115 | 15 | ~1600 |
| 6 | 210–230 | 135 | 20+ | 1600–1750 |

Ratings are optional. Contests build speed and stress tolerance, but the problem sheets come first.
