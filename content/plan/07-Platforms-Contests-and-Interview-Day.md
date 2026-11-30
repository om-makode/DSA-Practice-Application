# Platforms, Contests, Mocks and Interview Day

## 1. Platforms: what to use each one for

| Platform | Link | Use it for | Priority |
|---|---|---|---|
| **LeetCode** | https://leetcode.com/problemset/ | Main practice. Every problem in sheets 04–06 | ⭐⭐⭐ |
| **NeetCode** | https://neetcode.io/roadmap · https://neetcode.io/practice | Pattern roadmap + the best video explanations; free versions of 🔒 problems | ⭐⭐⭐ |
| **LeetCode study plans** | https://leetcode.com/studyplan/leetcode-75/ · https://leetcode.com/studyplan/top-interview-150/ | Second pass after the sheets (many overlap; skip ones you've done) | ⭐⭐ |
| **Grind 75** (Tech Interview Handbook) | https://www.techinterviewhandbook.org/grind75/ | Week-by-week list if you get an interview call in < 8 weeks | ⭐⭐ |
| **Tech Interview Handbook** | https://www.techinterviewhandbook.org/ | Interview tips, behavioral prep, negotiation | ⭐⭐ |
| **Striver's A2Z DSA sheet** (takeUforward) | https://takeuforward.org/ | Very detailed concept videos (Hindi/English) for topics you find hard; popular for Indian product-company interviews | ⭐⭐ |
| **GeeksforGeeks** | https://www.geeksforgeeks.org/ · https://www.geeksforgeeks.org/problem-of-the-day | Concept articles; company-wise question lists; online assessments often look like GfG problems | ⭐⭐ |
| **HackerRank** | https://www.hackerrank.com/interview/interview-preparation-kit | Many companies use HackerRank for **online assessments**. Practice the input/output format and the editor | ⭐⭐ |
| **VisuAlgo** | https://visualgo.net/ | Animations of sorting, trees, graphs, heaps | ⭐ |
| **Big-O Cheat Sheet** | https://www.bigocheatsheet.com/ | Quick complexity reference | ⭐ |
| **Codeforces** (optional) | https://codeforces.com/ | Competitive programming; only if you enjoy contests | Optional |

**Rule:** LeetCode + NeetCode are your main platforms. Use the others for specific needs only. Don't jump between sheets.

### HackerRank online-assessment practice (do before applying)
Many OAs read input from stdin. Practice reading input in Swift:
```swift
let n = Int(readLine()!)!
let nums = readLine()!.split(separator: " ").map { Int($0)! }
```
Complete at least these Interview Prep Kit sections once: Warm-up, Arrays, Dictionaries and Hashmaps, Sorting, String Manipulation, Greedy, Search. Check which languages the OA allows; if Swift isn't available, be ready in a second language (Python is the easiest to pick up for DSA).

---

## 2. Contest plan (from week 9)

| Contest | When | Why |
|---|---|---|
| **LeetCode Weekly Contest** | Sunday (check the time shown on the contest page in your time zone) | 4 problems in 90 min; builds speed under pressure |
| **LeetCode Biweekly Contest** | Every other Saturday | Extra practice |
| GfG Weekly Contest (optional) | Weekly | OA-style practice |

**How to do contests:**
1. Try Q1 and Q2 (easy/medium). Q3 is a stretch goal; Q4 is usually hard.
2. After the contest, **upsolve**: solve every problem you didn't finish, using the editorial if needed.
3. Don't worry about rating early. Contest skill improves faster once your patterns are solid.

---

## 3. Mock interview plan

| Phase | Mocks per week | Format |
|---|---|---|
| Weeks 1–8 | 0 (record yourself solving 2 problems aloud per week) | Self |
| Weeks 9–16 | 1 | Peer mock (Pramp or a friend), 45 min |
| Weeks 17–22 | 1–2 | Peer mocks; one under strict time |
| Weeks 23–24 | 3 | Mix of peers and paid mocks if possible (interviewing.io etc.) |

**Free mock options:** Pramp (https://www.pramp.com/), friends/colleagues preparing too, or recording yourself with a timer.

**Self-scoring after each mock (1–4):**
- Understanding and clarifying questions
- Approach and optimization
- Code quality (Swift)
- Testing / dry-run
- Communication
- Time management

---

## 4. Interview-day strategy (45-minute coding round)

| Minutes | Do this |
|---|---|
| 0–5 | Listen. Repeat the problem in your own words. Ask about input size, duplicates, negatives, empty input, return format |
| 5–8 | Work through 1–2 examples by hand, including an edge case |
| 8–12 | Explain the brute force and its complexity in one sentence. Then the better approach, with reasons. **Get agreement before coding** |
| 12–30 | Code cleanly while explaining. Use helper functions. Good names |
| 30–37 | Dry-run on an example. Fix bugs calmly. Test edge cases |
| 37–40 | State the final time and space complexity. Mention trade-offs or possible improvements |
| 40–45 | Follow-up questions; ask your own question about the team |

**Phrases that help:**
- "Let me start with a brute-force approach to make sure I understand, then optimize."
- "The constraint n ≤ 10⁵ suggests an O(n log n) or O(n) solution."
- "I'm going to use a dictionary here, which trades O(n) space for O(1) lookups."
- "Let me trace through this with the example to check the indices."

**If you're stuck:**
1. Say what you're thinking; interviewers give hints to people who talk.
2. Try a smaller example by hand and look for a pattern.
3. Go through the pattern list: sort? hash map? two pointers? heap? BFS? DP?
4. Take the hint gracefully and build on it. Using hints well is a positive signal.

**Swift-specific tips in interviews:**
- Say early: "I'll convert the string to an array of characters for O(1) indexing."
- If you need a heap: "Swift has no built-in priority queue; I'll write a small one" (or ask if you can assume one exists; many interviewers allow it)
- Prefer readability over clever one-liners

---

## 5. Progress tracker template

Create a spreadsheet (Numbers / Google Sheets) or a Markdown table with these columns:

| Date | # | Problem | Pattern | Diff | Time taken | Solved alone? | Key trick | Mistake | Re-solve dates (D3 / D10 / D30) |
|---|---|---|---|---|---|---|---|---|---|
| 2026-12-01 | 560 | Subarray Sum Equals K | Prefix sum | M | 28 min | No (🔁) | count[prefix − k], seed [0:1] | Tried sliding window | 12-04 / 12-11 / 12-31 |

**Weekly review (Sunday):**
- Problems solved this week: __ (alone: __, with help: __)
- Average time for mediums: __ min
- Weakest pattern this week: __ → add 3 extra problems next week
- Re-solves done: __ / __ planned

---

## 6. Company-specific preparation (2–3 weeks before interviews)

1. Find the company's recent questions: LeetCode Discuss (search "<company> interview"), Glassdoor, AmbitionBox (India), GfG company articles.
2. LeetCode Premium's company tags are useful **for one month** before a big interview; you don't need them earlier.
3. For iOS roles, expect these more often: LRU cache, arrays/strings, hash maps, trees, BFS on grids, intervals, simple DP, and Swift design tasks (thread-safe cache, debouncer).
4. Big tech: graphs, DP and harder mediums are common. Mid-size and startups: mostly easy/medium + machine coding.

---

## 7. Final checklist before you apply
- [ ] All ⭐ problems solved at least once alone (~160)
- [ ] All ⭐ problems marked 🔁 re-solved from blank
- [ ] Can write from memory: binary search, BFS, DFS, topological sort, Dijkstra, union-find, heap, trie, backtracking, LRU cache
- [ ] 6+ mock interviews done with self-scores
- [ ] 4+ LeetCode contests done
- [ ] HackerRank Interview Prep Kit core sections done (for online assessments)
- [ ] Medium problems in ≤ 30 minutes, about 70% of the time
- [ ] `dsa-notes.md` revision sheet ready
