# Problem Sheet 3: DP, Greedy, Intervals, Math, Bits, Strings, Design (Weeks 14–24)

**Legend:** ⭐ core · E/M/H · 🔒 Premium (free version on [NeetCode practice](https://neetcode.io/practice) / LintCode) · Status ☐ → ✅ / 🔁 / ⭐✅

**DP method (every problem):** state → recurrence → base case → memoization → tabulation → space optimization. Write the memoized version first, always.

---

## §1 1D Dynamic Programming (Week 15)

| ☐ | Core | Problem | Diff | Hint |
|---|---|---|---|---|
| ☐ | | [509. Fibonacci Number](https://leetcode.com/problems/fibonacci-number/) | E | All 4 versions: recursion, memo, table, 2 variables |
| ☐ | | [1137. N-th Tribonacci Number](https://leetcode.com/problems/n-th-tribonacci-number/) | E | 3 variables |
| ☐ | ⭐ | [70. Climbing Stairs](https://leetcode.com/problems/climbing-stairs/) | E | Fibonacci |
| ☐ | ⭐ | [746. Min Cost Climbing Stairs](https://leetcode.com/problems/min-cost-climbing-stairs/) | E | `dp[i] = cost[i] + min(dp[i+1], dp[i+2])` |
| ☐ | ⭐ | [198. House Robber](https://leetcode.com/problems/house-robber/) | M | Rob i + dp(i+2) vs. skip |
| ☐ | ⭐ | [213. House Robber II](https://leetcode.com/problems/house-robber-ii/) | M | Run twice: without first, without last |
| ☐ | | [740. Delete and Earn](https://leetcode.com/problems/delete-and-earn/) | M | Becomes house robber on values |
| ☐ | ⭐ | [5. Longest Palindromic Substring](https://leetcode.com/problems/longest-palindromic-substring/) | M | Expand around each center (2n−1 centers) |
| ☐ | ⭐ | [647. Palindromic Substrings](https://leetcode.com/problems/palindromic-substrings/) | M | Same expansion, count |
| ☐ | ⭐ | [91. Decode Ways](https://leetcode.com/problems/decode-ways/) | M | One digit (≠ 0) + two digits (10–26) |
| ☐ | ⭐ | [322. Coin Change](https://leetcode.com/problems/coin-change/) | M | `dp[a] = min(dp[a − c] + 1)` |
| ☐ | ⭐ | [139. Word Break](https://leetcode.com/problems/word-break/) | M | `dp[i]` = can segment prefix of length i |
| ☐ | ⭐ | [300. Longest Increasing Subsequence](https://leetcode.com/problems/longest-increasing-subsequence/) | M | O(n²) DP, then O(n log n) with tails + binary search |
| ☐ | ⭐ | [416. Partition Equal Subset Sum](https://leetcode.com/problems/partition-equal-subset-sum/) | M | 0/1 knapsack to total/2 (iterate sums backwards) |
| ☐ | ⭐ | [152. Maximum Product Subarray](https://leetcode.com/problems/maximum-product-subarray/) | M | Track max and min (also in sheet 1) |
| ☐ | | [279. Perfect Squares](https://leetcode.com/problems/perfect-squares/) | M | Coin change with squares |
| ☐ | | [377. Combination Sum IV](https://leetcode.com/problems/combination-sum-iv/) | M | Count orderings: loop amount outside |
| ☐ | | [983. Minimum Cost For Tickets](https://leetcode.com/problems/minimum-cost-for-tickets/) | M | dp over days with 1/7/30 options |
| ☐ | | [673. Number of Longest Increasing Subsequence](https://leetcode.com/problems/number-of-longest-increasing-subsequence/) | M | Track length and count |
| ☐ | | [368. Largest Divisible Subset](https://leetcode.com/problems/largest-divisible-subset/) | M | LIS-style + parent pointers |

---

## §2 2D Dynamic Programming (Week 16)

| ☐ | Core | Problem | Diff | Hint |
|---|---|---|---|---|
| ☐ | ⭐ | [62. Unique Paths](https://leetcode.com/problems/unique-paths/) | M | Grid: top + left |
| ☐ | | [63. Unique Paths II](https://leetcode.com/problems/unique-paths-ii/) | M | Obstacles → 0 |
| ☐ | | [64. Minimum Path Sum](https://leetcode.com/problems/minimum-path-sum/) | M | Grid min |
| ☐ | | [120. Triangle](https://leetcode.com/problems/triangle/) | M | Bottom-up, one row |
| ☐ | | [931. Minimum Falling Path Sum](https://leetcode.com/problems/minimum-falling-path-sum/) | M | Three parents |
| ☐ | | [221. Maximal Square](https://leetcode.com/problems/maximal-square/) | M | `1 + min(top, left, diagonal)` |
| ☐ | ⭐ | [1143. Longest Common Subsequence](https://leetcode.com/problems/longest-common-subsequence/) | M | Match → diagonal + 1, else max(top, left) |
| ☐ | | [583. Delete Operation for Two Strings](https://leetcode.com/problems/delete-operation-for-two-strings/) | M | Uses LCS |
| ☐ | | [516. Longest Palindromic Subsequence](https://leetcode.com/problems/longest-palindromic-subsequence/) | M | LCS of s and reversed s |
| ☐ | ⭐ | [72. Edit Distance](https://leetcode.com/problems/edit-distance/) | M | Insert / delete / replace (**classic**) |
| ☐ | ⭐ | [97. Interleaving String](https://leetcode.com/problems/interleaving-string/) | M | dp[i][j] using s1[i] or s2[j] |
| ☐ | | [122. Best Time to Buy and Sell Stock II](https://leetcode.com/problems/best-time-to-buy-and-sell-stock-ii/) | M | Sum every rise (greedy) or 2-state DP |
| ☐ | ⭐ | [309. Best Time to Buy and Sell Stock with Cooldown](https://leetcode.com/problems/best-time-to-buy-and-sell-stock-with-cooldown/) | M | States: holding, sold, resting |
| ☐ | ⭐ | [518. Coin Change II](https://leetcode.com/problems/coin-change-ii/) | M | Count combinations: loop coins outside |
| ☐ | ⭐ | [494. Target Sum](https://leetcode.com/problems/target-sum/) | M | Memo on (index, sum) or subset-sum transform |
| ☐ | | [123. Best Time to Buy and Sell Stock III](https://leetcode.com/problems/best-time-to-buy-and-sell-stock-iii/) | H | 4 states |
| ☐ | | [188. Best Time to Buy and Sell Stock IV](https://leetcode.com/problems/best-time-to-buy-and-sell-stock-iv/) | H | Generalize to k transactions |
| ☐ | ⭐ | [329. Longest Increasing Path in a Matrix](https://leetcode.com/problems/longest-increasing-path-in-a-matrix/) | H | DFS + memo per cell |
| ☐ | ⭐ | [115. Distinct Subsequences](https://leetcode.com/problems/distinct-subsequences/) | H | Use or skip s[i] when it matches |
| ☐ | ⭐ | [312. Burst Balloons](https://leetcode.com/problems/burst-balloons/) | H | Interval DP: choose the **last** balloon to burst |
| ☐ | ⭐ | [10. Regular Expression Matching](https://leetcode.com/problems/regular-expression-matching/) | H | `*` = zero copies or one more copy |
| ☐ | | [44. Wildcard Matching](https://leetcode.com/problems/wildcard-matching/) | H | Similar to #10 |
| ☐ | | [1312. Minimum Insertion Steps to Make a String Palindrome](https://leetcode.com/problems/minimum-insertion-steps-to-make-a-string-palindrome/) | H | n − LPS |
| ☐ | | [174. Dungeon Game](https://leetcode.com/problems/dungeon-game/) | H | Fill from the bottom-right |

**DP families to recognize:** Fibonacci-style · 0/1 knapsack · unbounded knapsack · LIS · LCS / string alignment · grid paths · interval DP · stock state machines · DP on trees (#124, #337 House Robber III) · bitmask DP (advanced).

---

## §3 Greedy (Week 18)

| ☐ | Core | Problem | Diff | Hint |
|---|---|---|---|---|
| ☐ | | [455. Assign Cookies](https://leetcode.com/problems/assign-cookies/) | E | Sort both, match smallest |
| ☐ | | [860. Lemonade Change](https://leetcode.com/problems/lemonade-change/) | E | Prefer giving a 10 |
| ☐ | | [605. Can Place Flowers](https://leetcode.com/problems/can-place-flowers/) | E | Check neighbors |
| ☐ | ⭐ | [55. Jump Game](https://leetcode.com/problems/jump-game/) | M | Track farthest reachable |
| ☐ | ⭐ | [45. Jump Game II](https://leetcode.com/problems/jump-game-ii/) | M | BFS-like levels: current end, farthest |
| ☐ | ⭐ | [134. Gas Station](https://leetcode.com/problems/gas-station/) | M | Reset start when the tank goes negative |
| ☐ | ⭐ | [846. Hand of Straights](https://leetcode.com/problems/hand-of-straights/) | M | Start groups from the smallest card |
| ☐ | ⭐ | [1899. Merge Triplets to Form Target Triplet](https://leetcode.com/problems/merge-triplets-to-form-target-triplet/) | M | Use only triplets not exceeding target |
| ☐ | ⭐ | [763. Partition Labels](https://leetcode.com/problems/partition-labels/) | M | Last index of each letter |
| ☐ | ⭐ | [678. Valid Parenthesis String](https://leetcode.com/problems/valid-parenthesis-string/) | M | Track min and max open count |
| ☐ | | [452. Minimum Number of Arrows to Burst Balloons](https://leetcode.com/problems/minimum-number-of-arrows-to-burst-balloons/) | M | Sort by end |
| ☐ | | [1029. Two City Scheduling](https://leetcode.com/problems/two-city-scheduling/) | M | Sort by cost difference |
| ☐ | | [135. Candy](https://leetcode.com/problems/candy/) | H | Two passes: left → right, right → left |

---

## §4 Intervals (Week 14)

| ☐ | Core | Problem | Diff | Hint |
|---|---|---|---|---|
| ☐ | ⭐ | [252. Meeting Rooms](https://leetcode.com/problems/meeting-rooms/) 🔒 | E | Sort; check overlap with previous |
| ☐ | ⭐ | [56. Merge Intervals](https://leetcode.com/problems/merge-intervals/) | M | Sort by start, extend the last |
| ☐ | ⭐ | [57. Insert Interval](https://leetcode.com/problems/insert-interval/) | M | Before / overlapping / after |
| ☐ | ⭐ | [435. Non-overlapping Intervals](https://leetcode.com/problems/non-overlapping-intervals/) | M | Sort by end; keep earliest ending |
| ☐ | ⭐ | [253. Meeting Rooms II](https://leetcode.com/problems/meeting-rooms-ii/) 🔒 | M | Min-heap of end times, or sorted starts/ends |
| ☐ | | [1288. Remove Covered Intervals](https://leetcode.com/problems/remove-covered-intervals/) | M | Sort start asc, end desc |
| ☐ | | [729. My Calendar I](https://leetcode.com/problems/my-calendar-i/) | M | Check overlap (sorted structure for speed) |
| ☐ | ⭐ | [1851. Minimum Interval to Include Each Query](https://leetcode.com/problems/minimum-interval-to-include-each-query/) | H | Sort queries + heap by size |

---

## §5 Math and Geometry (Week 19)

| ☐ | Core | Problem | Diff | Hint |
|---|---|---|---|---|
| ☐ | | [9. Palindrome Number](https://leetcode.com/problems/palindrome-number/) | E | Reverse half the number |
| ☐ | | [13. Roman to Integer](https://leetcode.com/problems/roman-to-integer/) | E | Subtract when smaller precedes larger |
| ☐ | ⭐ | [202. Happy Number](https://leetcode.com/problems/happy-number/) | E | Cycle detection (set or fast/slow) |
| ☐ | ⭐ | [66. Plus One](https://leetcode.com/problems/plus-one/) | E | Carry from the end |
| ☐ | | [12. Integer to Roman](https://leetcode.com/problems/integer-to-roman/) | M | Greedy with value table |
| ☐ | | [7. Reverse Integer](https://leetcode.com/problems/reverse-integer/) | M | Check 32-bit overflow |
| ☐ | ⭐ | [50. Pow(x, n)](https://leetcode.com/problems/powx-n/) | M | Fast exponentiation; negative n |
| ☐ | ⭐ | [43. Multiply Strings](https://leetcode.com/problems/multiply-strings/) | M | Positions i+j and i+j+1 |
| ☐ | ⭐ | [2013. Detect Squares](https://leetcode.com/problems/detect-squares/) | M | Count points; pick diagonal |
| ☐ | | [204. Count Primes](https://leetcode.com/problems/count-primes/) | M | Sieve of Eratosthenes |
| ☐ | | [172. Factorial Trailing Zeroes](https://leetcode.com/problems/factorial-trailing-zeroes/) | M | Count factors of 5 |

Also know: GCD (Euclid), modular arithmetic `(a * b) % MOD`, nCr, sieve.

---

## §6 Bit Manipulation (Week 19)

| ☐ | Core | Problem | Diff | Hint |
|---|---|---|---|---|
| ☐ | ⭐ | [136. Single Number](https://leetcode.com/problems/single-number/) | E | XOR everything |
| ☐ | ⭐ | [191. Number of 1 Bits](https://leetcode.com/problems/number-of-1-bits/) | E | `n & (n − 1)` loop |
| ☐ | ⭐ | [338. Counting Bits](https://leetcode.com/problems/counting-bits/) | E | `dp[i] = dp[i >> 1] + (i & 1)` |
| ☐ | ⭐ | [190. Reverse Bits](https://leetcode.com/problems/reverse-bits/) | E | Shift out, shift in, 32 times |
| ☐ | ⭐ | [268. Missing Number](https://leetcode.com/problems/missing-number/) | E | XOR indices and values |
| ☐ | | [231. Power of Two](https://leetcode.com/problems/power-of-two/) | E | `n > 0 && n & (n − 1) == 0` |
| ☐ | | [461. Hamming Distance](https://leetcode.com/problems/hamming-distance/) | E | Popcount of XOR |
| ☐ | ⭐ | [371. Sum of Two Integers](https://leetcode.com/problems/sum-of-two-integers/) | M | XOR = sum without carry; AND << 1 = carry (watch 64-bit Int in Swift) |
| ☐ | | [137. Single Number II](https://leetcode.com/problems/single-number-ii/) | M | Count each bit mod 3 |
| ☐ | | [260. Single Number III](https://leetcode.com/problems/single-number-iii/) | M | Split by the lowest differing bit |

---

## §7 Strings (Week 20)

| ☐ | Core | Problem | Diff | Hint |
|---|---|---|---|---|
| ☐ | | [28. Find the Index of the First Occurrence in a String](https://leetcode.com/problems/find-the-index-of-the-first-occurrence-in-a-string/) | E | Learn KMP (LPS array) here |
| ☐ | | [459. Repeated Substring Pattern](https://leetcode.com/problems/repeated-substring-pattern/) | E | `(s + s)` without ends contains s, or KMP |
| ☐ | ⭐ | [151. Reverse Words in a String](https://leetcode.com/problems/reverse-words-in-a-string/) | M | Split, reverse, join (then try in place) |
| ☐ | | [443. String Compression](https://leetcode.com/problems/string-compression/) | M | Read and write pointers |
| ☐ | ⭐ | [8. String to Integer (atoi)](https://leetcode.com/problems/string-to-integer-atoi/) | M | Spaces, sign, digits, clamp overflow |
| ☐ | | [6. Zigzag Conversion](https://leetcode.com/problems/zigzag-conversion/) | M | Row index bouncing |
| ☐ | | [38. Count and Say](https://leetcode.com/problems/count-and-say/) | M | Run-length encoding |
| ☐ | | [214. Shortest Palindrome](https://leetcode.com/problems/shortest-palindrome/) | H | KMP on `s + "#" + reversed(s)` |

Know by name: KMP (O(n+m)), Rabin–Karp (rolling hash), Z-algorithm (advanced).

---

## §8 Design Problems (Week 22): very common in iOS interviews

| ☐ | Core | Problem | Diff | Hint |
|---|---|---|---|---|
| ☐ | | [705. Design HashSet](https://leetcode.com/problems/design-hashset/) | E | Buckets + chaining |
| ☐ | | [706. Design HashMap](https://leetcode.com/problems/design-hashmap/) | E | Same, key-value |
| ☐ | | [933. Number of Recent Calls](https://leetcode.com/problems/number-of-recent-calls/) | E | Queue of timestamps |
| ☐ | ⭐ | [359. Logger Rate Limiter](https://leetcode.com/problems/logger-rate-limiter/) 🔒 | E | Map message → last time |
| ☐ | ⭐ | [622. Design Circular Queue](https://leetcode.com/problems/design-circular-queue/) | M | Array + head + count |
| ☐ | | [641. Design Circular Deque](https://leetcode.com/problems/design-circular-deque/) | M | Same, both ends |
| ☐ | ⭐ | [1472. Design Browser History](https://leetcode.com/problems/design-browser-history/) | M | Array + current index (**like a navigation stack**) |
| ☐ | ⭐ | [1797. Design Authentication Manager](https://leetcode.com/problems/design-authentication-manager/) | M | Map token → expiry (**like token refresh**) |
| ☐ | ⭐ | [362. Design Hit Counter](https://leetcode.com/problems/design-hit-counter/) 🔒 | M | Queue or 300 circular buckets |
| ☐ | | [1396. Design Underground System](https://leetcode.com/problems/design-underground-system/) | M | Two maps |
| ☐ | | [284. Peeking Iterator](https://leetcode.com/problems/peeking-iterator/) | M | Cache the next element |
| ☐ | | [341. Flatten Nested List Iterator](https://leetcode.com/problems/flatten-nested-list-iterator/) | M | Stack of iterators |
| ☐ | ⭐ | [146. LRU Cache](https://leetcode.com/problems/lru-cache/) (re-solve) | M | Write it in under 20 minutes |
| ☐ | ⭐ | [460. LFU Cache](https://leetcode.com/problems/lfu-cache/) | H | Frequency → ordered list + minFreq |

**Swift-specific design tasks often asked in iOS rounds (no LeetCode link; write them yourself):**
- Thread-safe LRU cache (actor or lock)
- Debouncer and throttler
- Image cache with memory limit (`NSCache`-like)
- Rate limiter (token bucket)
- An event bus / observer system with weak subscribers

---

## §9 Advanced / Optional (only after the core, for top product companies)

| ☐ | Problem | Diff | Topic |
|---|---|---|---|
| ☐ | [307. Range Sum Query – Mutable](https://leetcode.com/problems/range-sum-query-mutable/) | M | Segment tree / Fenwick tree (BIT) |
| ☐ | [315. Count of Smaller Numbers After Self](https://leetcode.com/problems/count-of-smaller-numbers-after-self/) | H | BIT or merge sort |
| ☐ | [493. Reverse Pairs](https://leetcode.com/problems/reverse-pairs/) | H | Merge sort counting |
| ☐ | [218. The Skyline Problem](https://leetcode.com/problems/the-skyline-problem/) | H | Sweep line + heap |
| ☐ | [337. House Robber III](https://leetcode.com/problems/house-robber-iii/) | M | DP on trees |
| ☐ | [847. Shortest Path Visiting All Nodes](https://leetcode.com/problems/shortest-path-visiting-all-nodes/) | H | BFS + bitmask |
| ☐ | [1235. Maximum Profit in Job Scheduling](https://leetcode.com/problems/maximum-profit-in-job-scheduling/) | H | Sort + DP + binary search |

---

## Extra practice for this phase
- **HackerRank Interview Preparation Kit**: *Dynamic Programming*, *Greedy Algorithms*, *Miscellaneous*: https://www.hackerrank.com/interview/interview-preparation-kit
- **LeetCode study plan: Dynamic Programming**: https://leetcode.com/studyplan/dynamic-programming/
- **GeeksforGeeks**: DP articles on knapsack variants and the "Must Do Coding Questions for Companies" list: https://www.geeksforgeeks.org/must-do-coding-questions-for-companies-like-amazon-microsoft-adobe/

**Phase total:** about 115 problems (≈ 56 core).
