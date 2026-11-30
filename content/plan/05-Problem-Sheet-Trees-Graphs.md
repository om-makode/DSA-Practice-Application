# Problem Sheet 2: Backtracking, Trees, Tries, Heaps, Graphs (Weeks 8–14, 17, 21)

**Legend:** ⭐ core · E/M/H · 🔒 Premium (free version on [NeetCode practice](https://neetcode.io/practice) / LintCode) · Status ☐ → ✅ / 🔁 / ⭐✅

---

## §1 Recursion and Backtracking (Week 8)

**Warm-up first:** write recursive factorial, power(x, n), reverse a string, and print all binary strings of length n. Draw the recursion tree for each.

| ☐ | Core | Problem | Diff | Hint |
|---|---|---|---|---|
| ☐ | ⭐ | [78. Subsets](https://leetcode.com/problems/subsets/) | M | Include / exclude each element |
| ☐ | ⭐ | [90. Subsets II](https://leetcode.com/problems/subsets-ii/) | M | Sort; skip `nums[i] == nums[i-1]` when `i > start` |
| ☐ | ⭐ | [46. Permutations](https://leetcode.com/problems/permutations/) | M | `used` array |
| ☐ | | [47. Permutations II](https://leetcode.com/problems/permutations-ii/) | M | Sort + skip if previous duplicate is unused |
| ☐ | | [77. Combinations](https://leetcode.com/problems/combinations/) | M | Choose from start; prune when not enough left |
| ☐ | ⭐ | [39. Combination Sum](https://leetcode.com/problems/combination-sum/) | M | Recurse with `i` (reuse allowed) |
| ☐ | ⭐ | [40. Combination Sum II](https://leetcode.com/problems/combination-sum-ii/) | M | Recurse with `i + 1`, skip duplicates |
| ☐ | | [216. Combination Sum III](https://leetcode.com/problems/combination-sum-iii/) | M | Numbers 1–9 |
| ☐ | ⭐ | [17. Letter Combinations of a Phone Number](https://leetcode.com/problems/letter-combinations-of-a-phone-number/) | M | One digit per level |
| ☐ | ⭐ | [79. Word Search](https://leetcode.com/problems/word-search/) | M | DFS on grid; mark/unmark the cell |
| ☐ | ⭐ | [131. Palindrome Partitioning](https://leetcode.com/problems/palindrome-partitioning/) | M | Cut where the prefix is a palindrome |
| ☐ | | [93. Restore IP Addresses](https://leetcode.com/problems/restore-ip-addresses/) | M | 4 parts, each 0–255, no leading zeros |
| ☐ | | [698. Partition to K Equal Sum Subsets](https://leetcode.com/problems/partition-to-k-equal-sum-subsets/) | M | Sort desc; fill buckets; prune |
| ☐ | | [1239. Maximum Length of a Concatenated String with Unique Characters](https://leetcode.com/problems/maximum-length-of-a-concatenated-string-with-unique-characters/) | M | Bitmask of letters |
| ☐ | ⭐ | [51. N-Queens](https://leetcode.com/problems/n-queens/) | H | Sets for cols, `r+c`, `r−c` |
| ☐ | | [52. N-Queens II](https://leetcode.com/problems/n-queens-ii/) | H | Count only |
| ☐ | | [37. Sudoku Solver](https://leetcode.com/problems/sudoku-solver/) | H | Try 1–9 in each empty cell |

---

## §2 Binary Trees and BST (Weeks 9–10)

**Warm-up:** write preorder, inorder, postorder **recursively and iteratively** (with an explicit stack), and level order.

| ☐ | Core | Problem | Diff | Hint |
|---|---|---|---|---|
| ☐ | | [94. Binary Tree Inorder Traversal](https://leetcode.com/problems/binary-tree-inorder-traversal/) | E | Do the iterative version too |
| ☐ | | [144. Binary Tree Preorder Traversal](https://leetcode.com/problems/binary-tree-preorder-traversal/) | E | Stack: push right then left |
| ☐ | | [145. Binary Tree Postorder Traversal](https://leetcode.com/problems/binary-tree-postorder-traversal/) | E | Reverse of (root, right, left) |
| ☐ | ⭐ | [226. Invert Binary Tree](https://leetcode.com/problems/invert-binary-tree/) | E | Swap children recursively |
| ☐ | ⭐ | [104. Maximum Depth of Binary Tree](https://leetcode.com/problems/maximum-depth-of-binary-tree/) | E | 1 + max(left, right) |
| ☐ | | [111. Minimum Depth of Binary Tree](https://leetcode.com/problems/minimum-depth-of-binary-tree/) | E | Careful with one-child nodes; BFS is cleaner |
| ☐ | ⭐ | [543. Diameter of Binary Tree](https://leetcode.com/problems/diameter-of-binary-tree/) | E | Height function + global best |
| ☐ | ⭐ | [110. Balanced Binary Tree](https://leetcode.com/problems/balanced-binary-tree/) | E | Return −1 for unbalanced |
| ☐ | ⭐ | [100. Same Tree](https://leetcode.com/problems/same-tree/) | E | Compare recursively |
| ☐ | | [101. Symmetric Tree](https://leetcode.com/problems/symmetric-tree/) | E | Mirror compare (left.left vs right.right) |
| ☐ | ⭐ | [572. Subtree of Another Tree](https://leetcode.com/problems/subtree-of-another-tree/) | E | sameTree at every node |
| ☐ | | [112. Path Sum](https://leetcode.com/problems/path-sum/) | E | Subtract as you go down |
| ☐ | | [257. Binary Tree Paths](https://leetcode.com/problems/binary-tree-paths/) | E | Backtracking on path |
| ☐ | | [108. Convert Sorted Array to Binary Search Tree](https://leetcode.com/problems/convert-sorted-array-to-binary-search-tree/) | E | Middle as root |
| ☐ | | [222. Count Complete Tree Nodes](https://leetcode.com/problems/count-complete-tree-nodes/) | E | Compare left/right heights for O(log² n) |
| ☐ | ⭐ | [102. Binary Tree Level Order Traversal](https://leetcode.com/problems/binary-tree-level-order-traversal/) | M | BFS by level |
| ☐ | ⭐ | [199. Binary Tree Right Side View](https://leetcode.com/problems/binary-tree-right-side-view/) | M | Last node of each level |
| ☐ | | [103. Binary Tree Zigzag Level Order Traversal](https://leetcode.com/problems/binary-tree-zigzag-level-order-traversal/) | M | Reverse every other level |
| ☐ | | [662. Maximum Width of Binary Tree](https://leetcode.com/problems/maximum-width-of-binary-tree/) | M | Index nodes 2i, 2i+1 (normalize per level to avoid overflow) |
| ☐ | ⭐ | [1448. Count Good Nodes in Binary Tree](https://leetcode.com/problems/count-good-nodes-in-binary-tree/) | M | Pass max-so-far down |
| ☐ | ⭐ | [98. Validate Binary Search Tree](https://leetcode.com/problems/validate-binary-search-tree/) | M | Pass (min, max) bounds down |
| ☐ | ⭐ | [230. Kth Smallest Element in a BST](https://leetcode.com/problems/kth-smallest-element-in-a-bst/) | M | Inorder, stop at k |
| ☐ | ⭐ | [235. Lowest Common Ancestor of a Binary Search Tree](https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-search-tree/) | M | Split point by value |
| ☐ | ⭐ | [236. Lowest Common Ancestor of a Binary Tree](https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-tree/) | M | Return node if found in both sides |
| ☐ | ⭐ | [105. Construct Binary Tree from Preorder and Inorder Traversal](https://leetcode.com/problems/construct-binary-tree-from-preorder-and-inorder-traversal/) | M | Map value → inorder index |
| ☐ | | [106. Construct Binary Tree from Inorder and Postorder Traversal](https://leetcode.com/problems/construct-binary-tree-from-inorder-and-postorder-traversal/) | M | Build right subtree first |
| ☐ | | [113. Path Sum II](https://leetcode.com/problems/path-sum-ii/) | M | Backtracking |
| ☐ | | [437. Path Sum III](https://leetcode.com/problems/path-sum-iii/) | M | Prefix sum on the root-to-node path |
| ☐ | | [129. Sum Root to Leaf Numbers](https://leetcode.com/problems/sum-root-to-leaf-numbers/) | M | Pass number × 10 + val |
| ☐ | | [114. Flatten Binary Tree to Linked List](https://leetcode.com/problems/flatten-binary-tree-to-linked-list/) | M | Reverse preorder with `prev` |
| ☐ | | [116. Populating Next Right Pointers in Each Node](https://leetcode.com/problems/populating-next-right-pointers-in-each-node/) | M | Use existing next links level by level |
| ☐ | | [863. All Nodes Distance K in Binary Tree](https://leetcode.com/problems/all-nodes-distance-k-in-binary-tree/) | M | Add parent links → BFS |
| ☐ | | [450. Delete Node in a BST](https://leetcode.com/problems/delete-node-in-a-bst/) | M | Replace with inorder successor |
| ☐ | | [701. Insert into a Binary Search Tree](https://leetcode.com/problems/insert-into-a-binary-search-tree/) | M | Walk down |
| ☐ | | [173. Binary Search Tree Iterator](https://leetcode.com/problems/binary-search-tree-iterator/) | M | Controlled inorder with a stack |
| ☐ | ⭐ | [124. Binary Tree Maximum Path Sum](https://leetcode.com/problems/binary-tree-maximum-path-sum/) | H | Return best single branch; drop negatives |
| ☐ | ⭐ | [297. Serialize and Deserialize Binary Tree](https://leetcode.com/problems/serialize-and-deserialize-binary-tree/) | H | Preorder with `#` for nil |
| ☐ | | [987. Vertical Order Traversal of a Binary Tree](https://leetcode.com/problems/vertical-order-traversal-of-a-binary-tree/) | H | Sort by (col, row, value) |

---

## §3 Tries (Week 17)

| ☐ | Core | Problem | Diff | Hint |
|---|---|---|---|---|
| ☐ | ⭐ | [208. Implement Trie (Prefix Tree)](https://leetcode.com/problems/implement-trie-prefix-tree/) | M | Template in file 02 |
| ☐ | ⭐ | [211. Design Add and Search Words Data Structure](https://leetcode.com/problems/design-add-and-search-words-data-structure/) | M | DFS on `.` |
| ☐ | ⭐ | [1268. Search Suggestions System](https://leetcode.com/problems/search-suggestions-system/) | M | Trie or sort + binary search (**autocomplete: great iOS discussion**) |
| ☐ | | [648. Replace Words](https://leetcode.com/problems/replace-words/) | M | Shortest root prefix |
| ☐ | | [720. Longest Word in Dictionary](https://leetcode.com/problems/longest-word-in-dictionary/) | M | Each prefix must be a word |
| ☐ | | [421. Maximum XOR of Two Numbers in an Array](https://leetcode.com/problems/maximum-xor-of-two-numbers-in-an-array/) | M | Bitwise trie; choose opposite bit |
| ☐ | ⭐ | [212. Word Search II](https://leetcode.com/problems/word-search-ii/) | H | Trie of words + grid DFS; prune found words |

---

## §4 Heap / Priority Queue (Week 11)

Use the `Heap` from file 02.

| ☐ | Core | Problem | Diff | Hint |
|---|---|---|---|---|
| ☐ | ⭐ | [703. Kth Largest Element in a Stream](https://leetcode.com/problems/kth-largest-element-in-a-stream/) | E | Min-heap of size k |
| ☐ | ⭐ | [1046. Last Stone Weight](https://leetcode.com/problems/last-stone-weight/) | E | Max-heap |
| ☐ | ⭐ | [973. K Closest Points to Origin](https://leetcode.com/problems/k-closest-points-to-origin/) | M | Max-heap of size k by distance² |
| ☐ | ⭐ | [215. Kth Largest Element in an Array](https://leetcode.com/problems/kth-largest-element-in-an-array/) | M | Heap O(n log k) or Quickselect O(n) avg |
| ☐ | ⭐ | [621. Task Scheduler](https://leetcode.com/problems/task-scheduler/) | M | Formula with max frequency, or heap + cooldown queue |
| ☐ | ⭐ | [355. Design Twitter](https://leetcode.com/problems/design-twitter/) | M | Merge k recent lists with heap (**feed design!**) |
| ☐ | | [692. Top K Frequent Words](https://leetcode.com/problems/top-k-frequent-words/) | M | Heap with custom tie-break |
| ☐ | | [451. Sort Characters By Frequency](https://leetcode.com/problems/sort-characters-by-frequency/) | M | Count + sort or buckets |
| ☐ | | [767. Reorganize String](https://leetcode.com/problems/reorganize-string/) | M | Place most frequent, hold back previous |
| ☐ | | [658. Find K Closest Elements](https://leetcode.com/problems/find-k-closest-elements/) | M | Binary search window start |
| ☐ | | [373. Find K Pairs with Smallest Sums](https://leetcode.com/problems/find-k-pairs-with-smallest-sums/) | M | Heap seeded with (i, 0) |
| ☐ | | [378. Kth Smallest Element in a Sorted Matrix](https://leetcode.com/problems/kth-smallest-element-in-a-sorted-matrix/) | M | Heap of row heads, or binary search on value |
| ☐ | | [1642. Furthest Building You Can Reach](https://leetcode.com/problems/furthest-building-you-can-reach/) | M | Ladders for largest climbs (min-heap) |
| ☐ | | [1834. Single-Threaded CPU](https://leetcode.com/problems/single-threaded-cpu/) | M | Sort by time + heap (scheduler simulation) |
| ☐ | ⭐ | [295. Find Median from Data Stream](https://leetcode.com/problems/find-median-from-data-stream/) | H | Max-heap (low half) + min-heap (high half) |
| ☐ | | [502. IPO](https://leetcode.com/problems/ipo/) | H | Sort by capital; max-heap of profits |

---

## §5 Graphs: BFS, DFS, Topological Sort, Union-Find (Weeks 12–13)

**Warm-up:** build an adjacency list from an edge list; write recursive DFS, iterative DFS, BFS, and count connected components.

| ☐ | Core | Problem | Diff | Hint |
|---|---|---|---|---|
| ☐ | | [733. Flood Fill](https://leetcode.com/problems/flood-fill/) | E | Grid DFS (check `newColor == oldColor`) |
| ☐ | | [1971. Find if Path Exists in Graph](https://leetcode.com/problems/find-if-path-exists-in-graph/) | E | BFS/DFS or union-find |
| ☐ | | [997. Find the Town Judge](https://leetcode.com/problems/find-the-town-judge/) | E | In-degree − out-degree = n − 1 |
| ☐ | ⭐ | [200. Number of Islands](https://leetcode.com/problems/number-of-islands/) | M | DFS sink each island |
| ☐ | ⭐ | [695. Max Area of Island](https://leetcode.com/problems/max-area-of-island/) | M | DFS returns size |
| ☐ | ⭐ | [133. Clone Graph](https://leetcode.com/problems/clone-graph/) | M | Map old → new during DFS |
| ☐ | ⭐ | [286. Walls and Gates](https://leetcode.com/problems/walls-and-gates/) 🔒 | M | Multi-source BFS from gates |
| ☐ | ⭐ | [994. Rotting Oranges](https://leetcode.com/problems/rotting-oranges/) | M | Multi-source BFS, count minutes |
| ☐ | ⭐ | [417. Pacific Atlantic Water Flow](https://leetcode.com/problems/pacific-atlantic-water-flow/) | M | DFS from both oceans inward |
| ☐ | ⭐ | [130. Surrounded Regions](https://leetcode.com/problems/surrounded-regions/) | M | Mark border-connected `O`s first |
| ☐ | | [542. 01 Matrix](https://leetcode.com/problems/01-matrix/) | M | Multi-source BFS from zeros |
| ☐ | | [1091. Shortest Path in Binary Matrix](https://leetcode.com/problems/shortest-path-in-binary-matrix/) | M | BFS with 8 directions |
| ☐ | | [1020. Number of Enclaves](https://leetcode.com/problems/number-of-enclaves/) | M | Remove border-connected land |
| ☐ | | [1162. As Far from Land as Possible](https://leetcode.com/problems/as-far-from-land-as-possible/) | M | Multi-source BFS |
| ☐ | | [547. Number of Provinces](https://leetcode.com/problems/number-of-provinces/) | M | DFS on adjacency matrix or union-find |
| ☐ | | [841. Keys and Rooms](https://leetcode.com/problems/keys-and-rooms/) | M | DFS reachability |
| ☐ | | [785. Is Graph Bipartite?](https://leetcode.com/problems/is-graph-bipartite/) | M | 2-coloring with BFS |
| ☐ | ⭐ | [207. Course Schedule](https://leetcode.com/problems/course-schedule/) | M | Topological sort; cycle → false |
| ☐ | ⭐ | [210. Course Schedule II](https://leetcode.com/problems/course-schedule-ii/) | M | Return the topological order |
| ☐ | | [802. Find Eventual Safe States](https://leetcode.com/problems/find-eventual-safe-states/) | M | Reverse graph + Kahn, or DFS colors |
| ☐ | ⭐ | [261. Graph Valid Tree](https://leetcode.com/problems/graph-valid-tree/) 🔒 | M | n−1 edges and connected (union-find) |
| ☐ | ⭐ | [323. Number of Connected Components in an Undirected Graph](https://leetcode.com/problems/number-of-connected-components-in-an-undirected-graph/) 🔒 | M | Union-find components |
| ☐ | ⭐ | [684. Redundant Connection](https://leetcode.com/problems/redundant-connection/) | M | First union that returns false |
| ☐ | ⭐ | [721. Accounts Merge](https://leetcode.com/problems/accounts-merge/) | M | Union-find on emails |
| ☐ | | [399. Evaluate Division](https://leetcode.com/problems/evaluate-division/) | M | Weighted graph + DFS |
| ☐ | | [947. Most Stones Removed with Same Row or Column](https://leetcode.com/problems/most-stones-removed-with-same-row-or-column/) | M | Stones − components |
| ☐ | ⭐ | [127. Word Ladder](https://leetcode.com/problems/word-ladder/) | H | BFS; wildcard pattern buckets (`h*t`) |
| ☐ | | [827. Making A Large Island](https://leetcode.com/problems/making-a-large-island/) | H | Label islands with sizes, try each 0 |
| ☐ | | [269. Alien Dictionary](https://leetcode.com/problems/alien-dictionary/) 🔒 | H | Edges from adjacent words + topological sort |

---

## §6 Advanced Graphs (Week 14)

| ☐ | Core | Problem | Diff | Hint |
|---|---|---|---|---|
| ☐ | ⭐ | [743. Network Delay Time](https://leetcode.com/problems/network-delay-time/) | M | Dijkstra |
| ☐ | ⭐ | [1584. Min Cost to Connect All Points](https://leetcode.com/problems/min-cost-to-connect-all-points/) | M | Prim's (heap) or Kruskal (union-find) |
| ☐ | ⭐ | [787. Cheapest Flights Within K Stops](https://leetcode.com/problems/cheapest-flights-within-k-stops/) | M | Bellman–Ford for k+1 rounds |
| ☐ | | [1631. Path With Minimum Effort](https://leetcode.com/problems/path-with-minimum-effort/) | M | Dijkstra on max edge |
| ☐ | | [1514. Path with Maximum Probability](https://leetcode.com/problems/path-with-maximum-probability/) | M | Dijkstra with a max-heap |
| ☐ | | [1334. Find the City With the Smallest Number of Neighbors at a Threshold Distance](https://leetcode.com/problems/find-the-city-with-the-smallest-number-of-neighbors-at-a-threshold-distance/) | M | Floyd–Warshall |
| ☐ | ⭐ | [778. Swim in Rising Water](https://leetcode.com/problems/swim-in-rising-water/) | H | Dijkstra on max height |
| ☐ | ⭐ | [332. Reconstruct Itinerary](https://leetcode.com/problems/reconstruct-itinerary/) | H | Hierholzer (Eulerian path), sorted edges |
| ☐ | | [1192. Critical Connections in a Network](https://leetcode.com/problems/critical-connections-in-a-network/) | H | Tarjan's bridges (low-link) |

**Algorithms to know by name and complexity:** BFS/DFS O(V+E) · Dijkstra O(E log V) · Bellman–Ford O(V·E) · Floyd–Warshall O(V³) · Prim/Kruskal O(E log V) · Topological sort O(V+E) · Union-Find ~O(α(n)).

---

## Extra practice for this phase
- **HackerRank Interview Preparation Kit**: *Recursion and Backtracking*, *Trees*, *Graphs*: https://www.hackerrank.com/interview/interview-preparation-kit
- **LeetCode Explore cards**: Binary Tree, Binary Search Tree, Recursion I & II, Graph: https://leetcode.com/explore/learn/
- **VisuAlgo** (see algorithms animated): https://visualgo.net/
- **GeeksforGeeks**: graph theory articles (e.g. search "Tarjan bridges GeeksforGeeks", "Bellman-Ford GeeksforGeeks")

**Phase total:** about 115 problems (≈ 55 core).
