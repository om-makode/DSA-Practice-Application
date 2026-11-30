# Problem Sheet 1: Foundations (Weeks 1–8)

**Legend:** ⭐ core (mandatory) · E/M/H = Easy/Medium/Hard · 🔒 = LeetCode Premium (free version: search the name on [NeetCode practice](https://neetcode.io/practice) or LintCode)
**Status:** change `☐` to `✅` (solved alone), `🔁` (needed help, re-solve on day 3/10/30) or `⭐✅` (re-solved from blank).
**Hint column:** read it only after 20–25 minutes of being stuck.

Pattern videos: [NeetCode Roadmap](https://neetcode.io/roadmap) (click a topic node to see its problems and videos).

---

## §1 Arrays and Hashing (Weeks 1–2)

| ☐ | Core | Problem | Diff | Hint |
|---|---|---|---|---|
| ☐ | ⭐ | [1. Two Sum](https://leetcode.com/problems/two-sum/) | E | Map value → index; look up `target - x` |
| ☐ | ⭐ | [217. Contains Duplicate](https://leetcode.com/problems/contains-duplicate/) | E | Set |
| ☐ | ⭐ | [242. Valid Anagram](https://leetcode.com/problems/valid-anagram/) | E | Count 26 letters |
| ☐ | | [1929. Concatenation of Array](https://leetcode.com/problems/concatenation-of-array/) | E | Warm-up |
| ☐ | | [14. Longest Common Prefix](https://leetcode.com/problems/longest-common-prefix/) | E | Compare column by column |
| ☐ | | [169. Majority Element](https://leetcode.com/problems/majority-element/) | E | Boyer–Moore voting |
| ☐ | | [205. Isomorphic Strings](https://leetcode.com/problems/isomorphic-strings/) | E | Two maps (both directions) |
| ☐ | | [290. Word Pattern](https://leetcode.com/problems/word-pattern/) | E | Same as above with words |
| ☐ | | [383. Ransom Note](https://leetcode.com/problems/ransom-note/) | E | Letter counts |
| ☐ | | [448. Find All Numbers Disappeared in an Array](https://leetcode.com/problems/find-all-numbers-disappeared-in-an-array/) | E | Mark index `abs(x)-1` negative |
| ☐ | | [88. Merge Sorted Array](https://leetcode.com/problems/merge-sorted-array/) | E | Fill from the back |
| ☐ | | [26. Remove Duplicates from Sorted Array](https://leetcode.com/problems/remove-duplicates-from-sorted-array/) | E | Write pointer |
| ☐ | | [27. Remove Element](https://leetcode.com/problems/remove-element/) | E | Write pointer |
| ☐ | | [283. Move Zeroes](https://leetcode.com/problems/move-zeroes/) | E | Write pointer, then fill zeros |
| ☐ | ⭐ | [49. Group Anagrams](https://leetcode.com/problems/group-anagrams/) | M | Key = sorted word or 26-count signature |
| ☐ | ⭐ | [347. Top K Frequent Elements](https://leetcode.com/problems/top-k-frequent-elements/) | M | Bucket sort by frequency (O(n)) |
| ☐ | ⭐ | [238. Product of Array Except Self](https://leetcode.com/problems/product-of-array-except-self/) | M | Prefix products × suffix products |
| ☐ | ⭐ | [36. Valid Sudoku](https://leetcode.com/problems/valid-sudoku/) | M | Sets for rows, cols, boxes (`r/3*3 + c/3`) |
| ☐ | ⭐ | [128. Longest Consecutive Sequence](https://leetcode.com/problems/longest-consecutive-sequence/) | M | Only start counting when `x-1` isn't in the set |
| ☐ | ⭐ | [271. Encode and Decode Strings](https://leetcode.com/problems/encode-and-decode-strings/) 🔒 | M | Length + `#` + string |
| ☐ | ⭐ | [53. Maximum Subarray](https://leetcode.com/problems/maximum-subarray/) | M | Kadane: `cur = max(x, cur + x)` |
| ☐ | | [918. Maximum Sum Circular Subarray](https://leetcode.com/problems/maximum-sum-circular-subarray/) | M | max(Kadane, total − min subarray) |
| ☐ | | [152. Maximum Product Subarray](https://leetcode.com/problems/maximum-product-subarray/) | M | Track max and min (negatives flip) |
| ☐ | ⭐ | [75. Sort Colors](https://leetcode.com/problems/sort-colors/) | M | Dutch national flag (3 pointers) |
| ☐ | | [189. Rotate Array](https://leetcode.com/problems/rotate-array/) | M | Reverse all, reverse parts |
| ☐ | | [229. Majority Element II](https://leetcode.com/problems/majority-element-ii/) | M | Voting with 2 candidates |
| ☐ | | [380. Insert Delete GetRandom O(1)](https://leetcode.com/problems/insert-delete-getrandom-o1/) | M | Array + map; swap with last to delete |
| ☐ | | [31. Next Permutation](https://leetcode.com/problems/next-permutation/) | M | Find dip from the right, swap, reverse suffix |
| ☐ | | [41. First Missing Positive](https://leetcode.com/problems/first-missing-positive/) | H | Place each x at index x−1 (cyclic sort) |

### Prefix sums and matrix (Week 2)

| ☐ | Core | Problem | Diff | Hint |
|---|---|---|---|---|
| ☐ | | [303. Range Sum Query – Immutable](https://leetcode.com/problems/range-sum-query-immutable/) | E | Prefix array of size n+1 |
| ☐ | | [724. Find Pivot Index](https://leetcode.com/problems/find-pivot-index/) | E | Left sum vs. total − left − x |
| ☐ | ⭐ | [560. Subarray Sum Equals K](https://leetcode.com/problems/subarray-sum-equals-k/) | M | Prefix sum + count map, seed `[0: 1]` |
| ☐ | | [525. Contiguous Array](https://leetcode.com/problems/contiguous-array/) | M | Treat 0 as −1; first index of each prefix |
| ☐ | | [974. Subarray Sums Divisible by K](https://leetcode.com/problems/subarray-sums-divisible-by-k/) | M | Count prefix mod k (fix negative mod) |
| ☐ | | [304. Range Sum Query 2D – Immutable](https://leetcode.com/problems/range-sum-query-2d-immutable/) | M | 2D prefix, inclusion–exclusion |
| ☐ | ⭐ | [48. Rotate Image](https://leetcode.com/problems/rotate-image/) | M | Transpose, then reverse rows |
| ☐ | ⭐ | [54. Spiral Matrix](https://leetcode.com/problems/spiral-matrix/) | M | Four boundaries shrinking |
| ☐ | ⭐ | [73. Set Matrix Zeroes](https://leetcode.com/problems/set-matrix-zeroes/) | M | Use first row/col as markers |
| ☐ | | [289. Game of Life](https://leetcode.com/problems/game-of-life/) | M | Encode old/new state in the same cell |

---

## §2 Two Pointers (Week 3)

| ☐ | Core | Problem | Diff | Hint |
|---|---|---|---|---|
| ☐ | ⭐ | [125. Valid Palindrome](https://leetcode.com/problems/valid-palindrome/) | E | Skip non-alphanumerics from both ends |
| ☐ | | [680. Valid Palindrome II](https://leetcode.com/problems/valid-palindrome-ii/) | E | On mismatch, try skipping left or right |
| ☐ | | [344. Reverse String](https://leetcode.com/problems/reverse-string/) | E | Swap ends |
| ☐ | | [977. Squares of a Sorted Array](https://leetcode.com/problems/squares-of-a-sorted-array/) | E | Larger absolute value from either end |
| ☐ | | [392. Is Subsequence](https://leetcode.com/problems/is-subsequence/) | E | Advance pointer in s on match |
| ☐ | | [844. Backspace String Compare](https://leetcode.com/problems/backspace-string-compare/) | E | Walk from the end counting skips |
| ☐ | ⭐ | [167. Two Sum II – Input Array Is Sorted](https://leetcode.com/problems/two-sum-ii-input-array-is-sorted/) | M | Opposite pointers |
| ☐ | ⭐ | [15. 3Sum](https://leetcode.com/problems/3sum/) | M | Sort; fix one; two-sum on the rest; skip duplicates |
| ☐ | | [16. 3Sum Closest](https://leetcode.com/problems/3sum-closest/) | M | Same as 3Sum, track closest |
| ☐ | | [18. 4Sum](https://leetcode.com/problems/4sum/) | M | Two fixed + two pointers |
| ☐ | ⭐ | [11. Container With Most Water](https://leetcode.com/problems/container-with-most-water/) | M | Move the shorter wall |
| ☐ | | [881. Boats to Save People](https://leetcode.com/problems/boats-to-save-people/) | M | Sort; pair heaviest with lightest |
| ☐ | | [986. Interval List Intersections](https://leetcode.com/problems/interval-list-intersections/) | M | Advance the interval that ends first |
| ☐ | ⭐ | [42. Trapping Rain Water](https://leetcode.com/problems/trapping-rain-water/) | H | Two pointers with leftMax/rightMax |

---

## §3 Sliding Window (Week 6)

| ☐ | Core | Problem | Diff | Hint |
|---|---|---|---|---|
| ☐ | ⭐ | [121. Best Time to Buy and Sell Stock](https://leetcode.com/problems/best-time-to-buy-and-sell-stock/) | E | Track min price so far |
| ☐ | | [643. Maximum Average Subarray I](https://leetcode.com/problems/maximum-average-subarray-i/) | E | Fixed window |
| ☐ | | [219. Contains Duplicate II](https://leetcode.com/problems/contains-duplicate-ii/) | E | Set of last k elements |
| ☐ | ⭐ | [3. Longest Substring Without Repeating Characters](https://leetcode.com/problems/longest-substring-without-repeating-characters/) | M | Shrink while duplicate exists |
| ☐ | ⭐ | [424. Longest Repeating Character Replacement](https://leetcode.com/problems/longest-repeating-character-replacement/) | M | Valid while `len − maxFreq ≤ k` |
| ☐ | ⭐ | [567. Permutation in String](https://leetcode.com/problems/permutation-in-string/) | M | Fixed window, compare 26 counts |
| ☐ | | [438. Find All Anagrams in a String](https://leetcode.com/problems/find-all-anagrams-in-a-string/) | M | Same as 567, collect indices |
| ☐ | | [209. Minimum Size Subarray Sum](https://leetcode.com/problems/minimum-size-subarray-sum/) | M | Shrink while sum ≥ target |
| ☐ | | [1004. Max Consecutive Ones III](https://leetcode.com/problems/max-consecutive-ones-iii/) | M | At most k zeros in window |
| ☐ | | [904. Fruit Into Baskets](https://leetcode.com/problems/fruit-into-baskets/) | M | At most 2 distinct |
| ☐ | | [1423. Maximum Points You Can Obtain from Cards](https://leetcode.com/problems/maximum-points-you-can-obtain-from-cards/) | M | Minimize middle window of n−k |
| ☐ | | [713. Subarray Product Less Than K](https://leetcode.com/problems/subarray-product-less-than-k/) | M | Count `right − left + 1` each step |
| ☐ | | [1358. Number of Substrings Containing All Three Characters](https://leetcode.com/problems/number-of-substrings-containing-all-three-characters/) | M | Count valid starts |
| ☐ | ⭐ | [76. Minimum Window Substring](https://leetcode.com/problems/minimum-window-substring/) | H | `have`/`need` counters |
| ☐ | ⭐ | [239. Sliding Window Maximum](https://leetcode.com/problems/sliding-window-maximum/) | H | Monotonic decreasing deque of indices |
| ☐ | | [992. Subarrays with K Different Integers](https://leetcode.com/problems/subarrays-with-k-different-integers/) | H | atMost(k) − atMost(k−1) |

---

## §4 Stack (Week 4)

| ☐ | Core | Problem | Diff | Hint |
|---|---|---|---|---|
| ☐ | ⭐ | [20. Valid Parentheses](https://leetcode.com/problems/valid-parentheses/) | E | Map closing → opening |
| ☐ | | [232. Implement Queue using Stacks](https://leetcode.com/problems/implement-queue-using-stacks/) | E | In-stack and out-stack (amortized O(1)) |
| ☐ | | [225. Implement Stack using Queues](https://leetcode.com/problems/implement-stack-using-queues/) | E | Rotate after push |
| ☐ | | [496. Next Greater Element I](https://leetcode.com/problems/next-greater-element-i/) | E | Monotonic stack + map |
| ☐ | ⭐ | [155. Min Stack](https://leetcode.com/problems/min-stack/) | M | Store (value, minSoFar) |
| ☐ | ⭐ | [150. Evaluate Reverse Polish Notation](https://leetcode.com/problems/evaluate-reverse-polish-notation/) | M | Pop 2, push result (order matters for − and /) |
| ☐ | ⭐ | [22. Generate Parentheses](https://leetcode.com/problems/generate-parentheses/) | M | Backtrack with open/close counts |
| ☐ | ⭐ | [739. Daily Temperatures](https://leetcode.com/problems/daily-temperatures/) | M | Decreasing stack of indices |
| ☐ | ⭐ | [853. Car Fleet](https://leetcode.com/problems/car-fleet/) | M | Sort by position desc; compare arrival times |
| ☐ | | [503. Next Greater Element II](https://leetcode.com/problems/next-greater-element-ii/) | M | Loop 2n with `i % n` |
| ☐ | | [901. Online Stock Span](https://leetcode.com/problems/online-stock-span/) | M | Stack of (price, span) |
| ☐ | | [71. Simplify Path](https://leetcode.com/problems/simplify-path/) | M | Split by `/`, handle `..` |
| ☐ | ⭐ | [394. Decode String](https://leetcode.com/problems/decode-string/) | M | Stack of (string so far, repeat count) |
| ☐ | | [735. Asteroid Collision](https://leetcode.com/problems/asteroid-collision/) | M | Collide only when top > 0 and new < 0 |
| ☐ | | [402. Remove K Digits](https://leetcode.com/problems/remove-k-digits/) | M | Increasing stack; pop while bigger |
| ☐ | | [227. Basic Calculator II](https://leetcode.com/problems/basic-calculator-ii/) | M | Push ± numbers; apply × ÷ immediately |
| ☐ | | [907. Sum of Subarray Minimums](https://leetcode.com/problems/sum-of-subarray-minimums/) | M | Previous/next smaller → contribution |
| ☐ | ⭐ | [84. Largest Rectangle in Histogram](https://leetcode.com/problems/largest-rectangle-in-histogram/) | H | Increasing stack; compute width on pop |
| ☐ | | [85. Maximal Rectangle](https://leetcode.com/problems/maximal-rectangle/) | H | Histogram per row |
| ☐ | | [224. Basic Calculator](https://leetcode.com/problems/basic-calculator/) | H | Stack of (result, sign) at each `(` |

---

## §5 Binary Search (Week 5)

| ☐ | Core | Problem | Diff | Hint |
|---|---|---|---|---|
| ☐ | ⭐ | [704. Binary Search](https://leetcode.com/problems/binary-search/) | E | Write it bug-free, 3 times |
| ☐ | | [35. Search Insert Position](https://leetcode.com/problems/search-insert-position/) | E | Lower bound |
| ☐ | | [69. Sqrt(x)](https://leetcode.com/problems/sqrtx/) | E | Largest m with m·m ≤ x |
| ☐ | | [278. First Bad Version](https://leetcode.com/problems/first-bad-version/) | E | First true |
| ☐ | | [374. Guess Number Higher or Lower](https://leetcode.com/problems/guess-number-higher-or-lower/) | E | Classic |
| ☐ | ⭐ | [74. Search a 2D Matrix](https://leetcode.com/problems/search-a-2d-matrix/) | M | Treat as 1D: `mid / cols`, `mid % cols` |
| ☐ | ⭐ | [875. Koko Eating Bananas](https://leetcode.com/problems/koko-eating-bananas/) | M | Search on speed; hours = Σ ceil(p/k) |
| ☐ | ⭐ | [153. Find Minimum in Rotated Sorted Array](https://leetcode.com/problems/find-minimum-in-rotated-sorted-array/) | M | Compare mid with right end |
| ☐ | ⭐ | [33. Search in Rotated Sorted Array](https://leetcode.com/problems/search-in-rotated-sorted-array/) | M | One half is always sorted |
| ☐ | | [81. Search in Rotated Sorted Array II](https://leetcode.com/problems/search-in-rotated-sorted-array-ii/) | M | Duplicates: shrink both ends when equal |
| ☐ | ⭐ | [34. Find First and Last Position of Element in Sorted Array](https://leetcode.com/problems/find-first-and-last-position-of-element-in-sorted-array/) | M | Lower bound twice |
| ☐ | ⭐ | [981. Time Based Key-Value Store](https://leetcode.com/problems/time-based-key-value-store/) | M | Map key → sorted [(time, value)]; upper bound |
| ☐ | | [162. Find Peak Element](https://leetcode.com/problems/find-peak-element/) | M | Move toward the bigger neighbor |
| ☐ | | [852. Peak Index in a Mountain Array](https://leetcode.com/problems/peak-index-in-a-mountain-array/) | M | Same idea |
| ☐ | | [540. Single Element in a Sorted Array](https://leetcode.com/problems/single-element-in-a-sorted-array/) | M | Pair parity of mid |
| ☐ | | [1011. Capacity To Ship Packages Within D Days](https://leetcode.com/problems/capacity-to-ship-packages-within-d-days/) | M | Search on capacity |
| ☐ | | [1482. Minimum Number of Days to Make m Bouquets](https://leetcode.com/problems/minimum-number-of-days-to-make-m-bouquets/) | M | Search on day |
| ☐ | | [410. Split Array Largest Sum](https://leetcode.com/problems/split-array-largest-sum/) | H | Search on max sum; greedy split count |
| ☐ | ⭐ | [4. Median of Two Sorted Arrays](https://leetcode.com/problems/median-of-two-sorted-arrays/) | H | Binary search the partition of the smaller array |

---

## §6 Linked List (Week 7)

| ☐ | Core | Problem | Diff | Hint |
|---|---|---|---|---|
| ☐ | ⭐ | [206. Reverse Linked List](https://leetcode.com/problems/reverse-linked-list/) | E | Iterative + recursive, both |
| ☐ | ⭐ | [21. Merge Two Sorted Lists](https://leetcode.com/problems/merge-two-sorted-lists/) | E | Dummy head |
| ☐ | ⭐ | [141. Linked List Cycle](https://leetcode.com/problems/linked-list-cycle/) | E | Fast/slow |
| ☐ | | [876. Middle of the Linked List](https://leetcode.com/problems/middle-of-the-linked-list/) | E | Fast/slow |
| ☐ | | [234. Palindrome Linked List](https://leetcode.com/problems/palindrome-linked-list/) | E | Middle → reverse second half → compare |
| ☐ | | [160. Intersection of Two Linked Lists](https://leetcode.com/problems/intersection-of-two-linked-lists/) | E | Switch heads at the end |
| ☐ | | [203. Remove Linked List Elements](https://leetcode.com/problems/remove-linked-list-elements/) | E | Dummy head |
| ☐ | | [83. Remove Duplicates from Sorted List](https://leetcode.com/problems/remove-duplicates-from-sorted-list/) | E | Skip equal next |
| ☐ | ⭐ | [143. Reorder List](https://leetcode.com/problems/reorder-list/) | M | Middle → reverse → merge alternately |
| ☐ | ⭐ | [19. Remove Nth Node From End of List](https://leetcode.com/problems/remove-nth-node-from-end-of-list/) | M | Gap of n between two pointers |
| ☐ | ⭐ | [138. Copy List with Random Pointer](https://leetcode.com/problems/copy-list-with-random-pointer/) | M | Map old → new (`ObjectIdentifier`) |
| ☐ | ⭐ | [2. Add Two Numbers](https://leetcode.com/problems/add-two-numbers/) | M | Carry; loop while either list or carry |
| ☐ | ⭐ | [287. Find the Duplicate Number](https://leetcode.com/problems/find-the-duplicate-number/) | M | Floyd cycle on index → value |
| ☐ | | [142. Linked List Cycle II](https://leetcode.com/problems/linked-list-cycle-ii/) | M | After meeting, restart one pointer at head |
| ☐ | | [92. Reverse Linked List II](https://leetcode.com/problems/reverse-linked-list-ii/) | M | Reverse sublist with dummy |
| ☐ | | [24. Swap Nodes in Pairs](https://leetcode.com/problems/swap-nodes-in-pairs/) | M | Dummy + careful rewiring |
| ☐ | | [328. Odd Even Linked List](https://leetcode.com/problems/odd-even-linked-list/) | M | Two chains, join |
| ☐ | | [61. Rotate List](https://leetcode.com/problems/rotate-list/) | M | Make a ring, cut at n − k % n |
| ☐ | | [82. Remove Duplicates from Sorted List II](https://leetcode.com/problems/remove-duplicates-from-sorted-list-ii/) | M | Skip whole duplicate runs |
| ☐ | | [148. Sort List](https://leetcode.com/problems/sort-list/) | M | Merge sort on lists |
| ☐ | | [707. Design Linked List](https://leetcode.com/problems/design-linked-list/) | M | Implement fully once |
| ☐ | ⭐ | [146. LRU Cache](https://leetcode.com/problems/lru-cache/) | M | Hash map + doubly linked list (**asked very often in iOS interviews**) |
| ☐ | ⭐ | [23. Merge k Sorted Lists](https://leetcode.com/problems/merge-k-sorted-lists/) | H | Heap or divide and conquer |
| ☐ | ⭐ | [25. Reverse Nodes in k-Group](https://leetcode.com/problems/reverse-nodes-in-k-group/) | H | Check k nodes exist, reverse, reconnect |

---

## Extra practice for this phase
- **HackerRank Interview Preparation Kit**: sections *Arrays*, *Dictionaries and Hashmaps*, *String Manipulation*, *Search*, *Stacks and Queues*, *Linked Lists*: https://www.hackerrank.com/interview/interview-preparation-kit
- **LeetCode Explore cards** (free): Arrays 101, Linked List, Binary Search, Queue & Stack: https://leetcode.com/explore/learn/
- **GeeksforGeeks**: read the article for any concept you don't understand (search "<topic> GeeksforGeeks"), and solve the [GfG Problem of the Day](https://www.geeksforgeeks.org/problem-of-the-day) when you have spare time.

**Phase total:** about 130 problems (≈ 53 core).
