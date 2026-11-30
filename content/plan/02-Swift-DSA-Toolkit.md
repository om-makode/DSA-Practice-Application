# Swift DSA Toolkit

Swift is a great interview language, but it has **traps** (string indexing, no built-in heap or queue) that cost time if you meet them for the first time in an interview. Learn this file in week 0.

---

## 1. Strings: the #1 Swift trap

```swift
let s = "hello"
// s[0]  ❌ does not compile: String is not indexed by Int

// ✅ Convert once, then index in O(1)
let chars = Array(s)               // [Character]
let bytes = Array(s.utf8)          // [UInt8], fastest for ASCII-only problems
let first = chars[0]

// Character ↔ number (lowercase letters)
let a = Character("a").asciiValue!            // 97
let index = Int(chars[1].asciiValue! - a)     // 'e' → 4
let back = Character(UnicodeScalar(UInt8(index) + a))  // 4 → "e"

// Frequency of 26 letters
var freq = [Int](repeating: 0, count: 26)
for b in s.utf8 { freq[Int(b - 97)] += 1 }

// Building strings
var result = [Character]()
result.append("x")
let str = String(result)

// Useful
c.isLetter; c.isNumber; c.isUppercase; c.lowercased()   // lowercased() returns a String
s.split(separator: " ")    // [Substring], skips empty pieces
s.components(separatedBy: " ")  // [String], keeps empty pieces (needs Foundation)
String(s.reversed())
Int("42")                  // Int? (nil if invalid)
String(repeating: "ab", count: 3)
```

**Rules:** `s.count` is O(n). Don't use `s.index(s.startIndex, offsetBy: i)` inside loops (O(n) each time). Convert to an array at the start.

---

## 2. Arrays and collections

```swift
var arr = [Int](repeating: 0, count: n)
var grid = Array(repeating: Array(repeating: 0, count: cols), count: rows)
var visited = Array(repeating: Array(repeating: false, count: cols), count: rows)

arr.append(5)          // amortized O(1)
arr.removeLast()       // O(1)
arr.removeFirst()      // ❌ O(n): don't use as a queue
arr.insert(1, at: 0)   // O(n)
arr.swapAt(i, j)
arr.reverse()          // in place
arr.sort()             // in place, O(n log n)
arr.sort { $0[0] < $1[0] }          // sort intervals by start
let sorted = arr.sorted(by: >)      // descending copy
arr.max(); arr.min()                // Optional
arr.firstIndex(of: 3)               // O(n)
arr.reduce(0, +)
Array(arr[1..<3])                   // ArraySlice → Array (slices keep original indices!)

// Iteration
for (i, x) in arr.enumerated() { }
for i in stride(from: n - 1, through: 0, by: -1) { }   // reverse loop
for i in (0..<n).reversed() { }
// ⚠️ 0..<n crashes if n < 0; 0...n-1 crashes if n == 0
```

---

## 3. Dictionary and Set

```swift
var count = [Int: Int]()
count[x, default: 0] += 1              // frequency counting
if let v = count[key] { }              // lookup returns Optional
count[key] = nil                       // remove
for (k, v) in count { }                // order NOT guaranteed

var groups = [String: [String]]()
groups[key, default: []].append(word)  // group anagrams

var seen = Set<Int>()
seen.insert(x)                         // returns (inserted: Bool, memberAfterInsert:)
if seen.contains(x) { }
seen.remove(x)

// Keys must be Hashable: tuples are NOT Hashable → use a struct or encode as a string/int
struct Point: Hashable { let r: Int; let c: Int }
let key = r * cols + c                 // fast grid key
```

---

## 4. Numbers and overflow

```swift
Int.max, Int.min        // 64-bit on all modern devices
// Swift traps (crashes) on overflow!  Int.max + 1 → crash
let mid = lo + (hi - lo) / 2           // safe midpoint
a &+ b                                 // wrapping add (rarely needed)
abs(x); max(a, b); min(a, b, c)
x % m                                  // can be negative for negative x → ((x % m) + m) % m
Double(a) / Double(b)
Int(Double(x).squareRoot())
let MOD = 1_000_000_007
```

---

## 5. Things Swift doesn't have built in (write your own)

`swift-collections` has `Heap` and `Deque`, but **online judges and interviewers may not allow it**. Be able to write these in 3–5 minutes.

### Queue (O(1) amortized dequeue)
```swift
struct Queue<T> {
    private var items: [T] = []
    private var head = 0
    var isEmpty: Bool { head >= items.count }
    var count: Int { items.count - head }
    mutating func push(_ x: T) { items.append(x) }
    mutating func pop() -> T? {
        guard head < items.count else { return nil }
        let x = items[head]
        head += 1
        if head > 64 && head * 2 > items.count {   // occasionally compact memory
            items.removeFirst(head); head = 0
        }
        return x
    }
}
```
For BFS, a simpler approach often works: process level by level with arrays.
```swift
var current = [start]
while !current.isEmpty {
    var next: [Node] = []
    for node in current { /* push neighbors to next */ }
    current = next
}
```

### Heap / priority queue
```swift
struct Heap<T> {
    private var items: [T] = []
    private let higherPriority: (T, T) -> Bool   // `<` = min-heap, `>` = max-heap

    init(_ higherPriority: @escaping (T, T) -> Bool) { self.higherPriority = higherPriority }

    var isEmpty: Bool { items.isEmpty }
    var count: Int { items.count }
    var peek: T? { items.first }

    mutating func push(_ x: T) {
        items.append(x)
        var child = items.count - 1
        while child > 0 {
            let parent = (child - 1) / 2
            guard higherPriority(items[child], items[parent]) else { break }
            items.swapAt(child, parent)
            child = parent
        }
    }

    mutating func pop() -> T? {
        guard !items.isEmpty else { return nil }
        items.swapAt(0, items.count - 1)
        let top = items.removeLast()
        var parent = 0
        while true {
            let left = 2 * parent + 1, right = left + 1
            var best = parent
            if left < items.count && higherPriority(items[left], items[best]) { best = left }
            if right < items.count && higherPriority(items[right], items[best]) { best = right }
            if best == parent { break }
            items.swapAt(parent, best)
            parent = best
        }
        return top
    }
}

var minHeap = Heap<Int>(<)
var maxHeap = Heap<Int>(>)
var byDistance = Heap<(dist: Int, node: Int)> { $0.dist < $1.dist }   // Dijkstra
```

### Deque (for sliding window maximum)
A monotonic deque can be an array + head index (as in `Queue`) where you also `removeLast()` from the back.
```swift
var dq = [Int]()   // stores indices
var head = 0
// push back:  while dq.count > head && nums[dq.last!] <= x { dq.removeLast() }; dq.append(i)
// pop front:  if dq[head] <= i - k { head += 1 }
// front:      dq[head]
```

### Union-Find (disjoint set)
```swift
struct UnionFind {
    private var parent: [Int]
    private var rank: [Int]
    private(set) var components: Int

    init(_ n: Int) {
        parent = Array(0..<n)
        rank = Array(repeating: 0, count: n)
        components = n
    }

    mutating func find(_ x: Int) -> Int {
        if parent[x] != x { parent[x] = find(parent[x]) }   // path compression
        return parent[x]
    }

    @discardableResult
    mutating func union(_ a: Int, _ b: Int) -> Bool {
        let ra = find(a), rb = find(b)
        if ra == rb { return false }            // already connected → a cycle
        if rank[ra] < rank[rb] { parent[ra] = rb }
        else if rank[ra] > rank[rb] { parent[rb] = ra }
        else { parent[rb] = ra; rank[ra] += 1 }
        components -= 1
        return true
    }
}
```

### Trie
```swift
final class TrieNode {
    var children: [Character: TrieNode] = [:]
    var isEnd = false
}

final class Trie {
    private let root = TrieNode()

    func insert(_ word: String) {
        var node = root
        for c in word {
            if node.children[c] == nil { node.children[c] = TrieNode() }
            node = node.children[c]!
        }
        node.isEnd = true
    }

    func search(_ word: String) -> Bool { find(word)?.isEnd ?? false }
    func startsWith(_ prefix: String) -> Bool { find(prefix) != nil }

    private func find(_ s: String) -> TrieNode? {
        var node = root
        for c in s {
            guard let next = node.children[c] else { return nil }
            node = next
        }
        return node
    }
}
```

---

## 6. LeetCode's node classes in Swift

```swift
public class ListNode {
    public var val: Int
    public var next: ListNode?
    public init(_ val: Int) { self.val = val; self.next = nil }
}

public class TreeNode {
    public var val: Int
    public var left: TreeNode?
    public var right: TreeNode?
    public init(_ val: Int) { self.val = val; self.left = nil; self.right = nil }
}

// Dummy head trick for linked lists
let dummy = ListNode(0)
var tail = dummy
// ... tail.next = node; tail = node
return dummy.next

// Compare node identity (not value)
if slow === fast { }
// Use a class as a dictionary key (e.g. copy list with random pointer)
var map = [ObjectIdentifier: ListNode]()
map[ObjectIdentifier(node)] = copy
```

---

## 7. Recursion and closures in Swift

```swift
func solve(_ nums: [Int]) -> [[Int]] {
    var result: [[Int]] = []
    var path: [Int] = []

    func backtrack(_ start: Int) {          // nested function captures result/path
        result.append(path)
        for i in start..<nums.count {
            path.append(nums[i])
            backtrack(i + 1)
            path.removeLast()
        }
    }

    backtrack(0)
    return result
}

// Memoization
var memo = [Int: Int]()
func dp(_ i: Int) -> Int {
    if let cached = memo[i] { return cached }
    let ans = /* ... */ 0
    memo[i] = ans
    return ans
}
// For 2 parameters, an array is faster than a dictionary:
var memo2 = Array(repeating: Array(repeating: -1, count: m), count: n)
```

`inout` parameters and nested functions are fine in interviews. Say "I'm using a nested function so it can share state with the outer scope."

---

## 8. Sorting with custom rules

```swift
intervals.sort { $0[0] < $1[0] }
people.sort { ($0.age, $0.name) < ($1.age, $1.name) }   // tuple comparison (up to 6 elements)
words.sort { $0.count != $1.count ? $0.count > $1.count : $0 < $1 }  // by length desc, then alphabetical
```

---

## 9. Swift performance tips for judges
- Use `Array(s.utf8)` instead of `Array(s)` when the input is ASCII (much faster)
- Prefer arrays over dictionaries when keys are small integers
- Avoid creating `String`s inside hot loops
- Avoid `removeFirst()`, `insert(at: 0)` and `contains` on arrays inside loops
- Reserve capacity for large arrays: `arr.reserveCapacity(n)`
- Deep recursion (e.g. 10⁵ levels on a skewed tree or long linked list) can overflow the stack; mention an iterative version if asked

---

## 10. Big-O of common Swift operations

| Operation | Complexity |
|---|---|
| `Array` index access, `append`, `removeLast`, `count` | O(1) (append amortized) |
| `Array` `insert(at:)`, `remove(at:)`, `removeFirst`, `contains`, `firstIndex` | O(n) |
| `sort()` / `sorted()` | O(n log n) |
| `Dictionary` / `Set` insert, lookup, remove | O(1) average |
| `String.count`, `String` index offset | O(n) |
| `Array(string)` | O(n) |
| `Heap` push/pop (above) | O(log n) |
| Union-Find `find`/`union` | ~O(1) amortized (inverse Ackermann) |
