# Pattern Recognition and Swift Templates

## 1. Constraints → expected complexity

Read the constraints **first**. They tell you which algorithm the interviewer expects.

| Input size n | Acceptable complexity | Typical approach |
|---|---|---|
| n ≤ 10 | O(n!) | Permutations, brute force |
| n ≤ 20 | O(2ⁿ) | Backtracking, bitmask |
| n ≤ 500 | O(n³) | Triple loops, interval DP, Floyd–Warshall |
| n ≤ 5,000 | O(n²) | Double loops, 2D DP |
| n ≤ 10⁵–10⁶ | O(n log n) or O(n) | Sorting, heap, binary search, two pointers, sliding window, hashing |
| n ≥ 10⁹ (value ranges) | O(log n) or O(1) | Binary search on answer, math |

## 2. Keyword → pattern cheat sheet

| If the problem says... | Think of |
|---|---|
| Sorted array, find pair/target | Two pointers, binary search |
| Contiguous subarray/substring, longest/shortest with a condition | Sliding window |
| Subarray sum equals K (negatives allowed) | Prefix sum + hashmap |
| "Find minimum X such that condition holds" / "maximize the minimum" | Binary search on the answer |
| Top K, K-th largest, K closest, merge K sorted | Heap |
| Next greater/smaller element, histogram, span | Monotonic stack |
| Matching brackets, undo, nested structure, expression evaluation | Stack |
| Cycle in linked list, middle of list | Fast and slow pointers |
| All combinations / subsets / permutations / "generate all" | Backtracking |
| Tree problems | DFS (recursion) for depth/paths; BFS for levels |
| Grid with islands/regions, connected components | DFS/BFS or Union-Find |
| Shortest path, unweighted | BFS |
| Shortest path, weighted non-negative | Dijkstra |
| Dependencies, ordering, prerequisites | Topological sort |
| Connectivity with dynamic merges, "redundant edge" | Union-Find |
| Prefix search, autocomplete, word dictionary | Trie |
| Count ways / min cost / max profit with choices, overlapping subproblems | Dynamic programming |
| Two strings compared (LCS, edit distance) | 2D DP |
| Intervals, meetings, overlap | Sort by start (or end), sweep |
| Local best choice provably gives global best | Greedy |
| "Each element appears twice except one", subsets via bits | Bit manipulation |
| Design a data structure with O(1) ops | HashMap + doubly linked list / array |

---

## 3. Templates in Swift

### 3.1 Two pointers (opposite ends)
```swift
var l = 0, r = nums.count - 1
while l < r {
    let sum = nums[l] + nums[r]
    if sum == target { return [l, r] }
    else if sum < target { l += 1 }
    else { r -= 1 }
}
```

### 3.2 Sliding window (variable size)
```swift
var count = [Character: Int]()
var left = 0, best = 0
for right in 0..<chars.count {
    count[chars[right], default: 0] += 1             // 1. expand
    while /* window is invalid */ count[chars[right]]! > 1 {
        count[chars[left]]! -= 1                     // 2. shrink until valid
        left += 1
    }
    best = max(best, right - left + 1)               // 3. update answer
}
```

### 3.3 Prefix sum + hashmap
```swift
var seen = [0: 1]          // prefix sum 0 seen once
var prefix = 0, result = 0
for x in nums {
    prefix += x
    result += seen[prefix - k, default: 0]
    seen[prefix, default: 0] += 1
}
```

### 3.4 Binary search: first index where condition is true (lower bound)
```swift
var lo = 0, hi = nums.count          // search space [lo, hi)
while lo < hi {
    let mid = lo + (hi - lo) / 2
    if nums[mid] >= target { hi = mid } else { lo = mid + 1 }
}
return lo                            // first index with nums[i] >= target (may be nums.count)
```

### 3.5 Binary search on the answer
```swift
func canFinish(_ speed: Int) -> Bool { /* greedy check */ true }
var lo = 1, hi = piles.max()!
while lo < hi {
    let mid = lo + (hi - lo) / 2
    if canFinish(mid) { hi = mid } else { lo = mid + 1 }   // find the minimum feasible value
}
return lo
```

### 3.6 Monotonic stack (next greater element)
```swift
var result = [Int](repeating: -1, count: nums.count)
var stack = [Int]()                   // indices; values are decreasing
for i in 0..<nums.count {
    while let top = stack.last, nums[top] < nums[i] {
        result[top] = nums[i]
        stack.removeLast()
    }
    stack.append(i)
}
```

### 3.7 Fast and slow pointers
```swift
var slow = head, fast = head
while fast != nil && fast?.next != nil {
    slow = slow?.next
    fast = fast?.next?.next
    if slow === fast { return true }   // cycle
}
// when the loop ends without a cycle, slow is the middle
```

### 3.8 Reverse a linked list
```swift
var prev: ListNode? = nil, curr = head
while let node = curr {
    let next = node.next
    node.next = prev
    prev = node
    curr = next
}
return prev
```

### 3.9 Backtracking
```swift
var result = [[Int]]()
var path = [Int]()
func backtrack(_ start: Int) {
    if /* goal reached */ path.count == k { result.append(path); return }
    for i in start..<nums.count {
        if i > start && nums[i] == nums[i - 1] { continue }   // skip duplicates (sorted input)
        path.append(nums[i])                                  // choose
        backtrack(i + 1)                                      // explore (i for reuse allowed)
        path.removeLast()                                     // un-choose
    }
}
```

### 3.10 Tree DFS returning a value (height / diameter style)
```swift
var best = 0
func height(_ node: TreeNode?) -> Int {
    guard let node else { return 0 }
    let l = height(node.left), r = height(node.right)
    best = max(best, l + r)          // answer through this node
    return 1 + max(l, r)             // value returned to parent
}
```

### 3.11 Tree BFS (level order)
```swift
var result = [[Int]]()
var level = [TreeNode]()
if let root { level = [root] }
while !level.isEmpty {
    result.append(level.map { $0.val })
    level = level.flatMap { [$0.left, $0.right].compactMap { $0 } }
}
```

### 3.12 Grid DFS (islands)
```swift
let dirs = [(1, 0), (-1, 0), (0, 1), (0, -1)]
func dfs(_ r: Int, _ c: Int) {
    guard r >= 0, r < rows, c >= 0, c < cols, grid[r][c] == "1" else { return }
    grid[r][c] = "0"                   // mark visited
    for (dr, dc) in dirs { dfs(r + dr, c + dc) }
}
```

### 3.13 Grid BFS (shortest path / multi-source)
```swift
var queue = [(Int, Int)]()             // add all sources first for multi-source BFS
var head = 0, steps = 0
while head < queue.count {
    let levelEnd = queue.count
    while head < levelEnd {
        let (r, c) = queue[head]; head += 1
        for (dr, dc) in dirs {
            let nr = r + dr, nc = c + dc
            guard nr >= 0, nr < rows, nc >= 0, nc < cols, !visited[nr][nc] else { continue }
            visited[nr][nc] = true
            queue.append((nr, nc))
        }
    }
    steps += 1
}
```

### 3.14 Topological sort (Kahn's algorithm)
```swift
var graph = [[Int]](repeating: [], count: n)
var indegree = [Int](repeating: 0, count: n)
for e in edges { graph[e[1]].append(e[0]); indegree[e[0]] += 1 }   // e[1] → e[0]
var queue = (0..<n).filter { indegree[$0] == 0 }
var head = 0
var order = [Int]()
while head < queue.count {
    let node = queue[head]; head += 1
    order.append(node)
    for next in graph[node] {
        indegree[next] -= 1
        if indegree[next] == 0 { queue.append(next) }
    }
}
return order.count == n ? order : []   // fewer than n → cycle
```

### 3.15 Dijkstra
```swift
var dist = [Int](repeating: Int.max, count: n)
dist[src] = 0
var heap = Heap<(Int, Int)> { $0.0 < $1.0 }    // (distance, node)
heap.push((0, src))
while let (d, node) = heap.pop() {
    if d > dist[node] { continue }             // stale entry
    for (next, w) in adj[node] where d + w < dist[next] {
        dist[next] = d + w
        heap.push((dist[next], next))
    }
}
```

### 3.16 DP: top-down → bottom-up
```swift
// Top-down (memoization): easiest to write first
var memo = [Int: Int]()
func dp(_ i: Int) -> Int {
    if i >= n { return 0 }
    if let m = memo[i] { return m }
    let ans = max(nums[i] + dp(i + 2), dp(i + 1))    // house robber
    memo[i] = ans
    return ans
}

// Bottom-up (tabulation): same recurrence, filled in reverse
var table = [Int](repeating: 0, count: n + 2)
for i in stride(from: n - 1, through: 0, by: -1) {
    table[i] = max(nums[i] + table[i + 2], table[i + 1])
}
// Then optimize space: keep only the last 2 values
```

**How to solve any DP problem:**
1. Define the state: "dp(i) = best answer for the suffix starting at i"
2. Write the recurrence (choices at state i)
3. Base cases
4. Order of computation (which states depend on which)
5. Optimize space if only the previous row/values are needed

### 3.17 Intervals (merge)
```swift
let sorted = intervals.sorted { $0[0] < $1[0] }
var merged = [[Int]]()
for iv in sorted {
    if let last = merged.last, iv[0] <= last[1] {
        merged[merged.count - 1][1] = max(last[1], iv[1])
    } else {
        merged.append(iv)
    }
}
```

### 3.18 Bit tricks
```swift
x & 1                 // odd?
x & (x - 1)           // drop lowest set bit (count bits, power of two check)
x & -x                // lowest set bit
a ^ a == 0, a ^ 0 == a   // find the single number
x.nonzeroBitCount     // popcount in Swift
(mask >> i) & 1       // is bit i set
mask | (1 << i)       // set bit i
```
