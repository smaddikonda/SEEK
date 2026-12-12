---
title: "Union-find"
description: "Concepts, resources, and practice for union-find."
sidebar:
  order: 19
---

## Definition

Union-find, also called a disjoint-set union, maintains a collection of non-overlapping groups. It supports two operations: find, which returns a representative for an item’s group, and union, which merges two groups. Each group is a tree, and the root is the representative. Two items are in the same group when they have the same root.

Two optimizations make the structure fast. Path compression flattens the tree during find by pointing nodes directly at the root. Union by size or rank attaches the smaller tree under the larger one. Together they make each operation take nearly constant amortized time, formally the inverse Ackermann function.

Use union-find when connections only get added and you ask whether two items are connected, how many groups exist, or how large a group is. Typical problems include counting connected components, detecting a cycle when adding an edge to an undirected graph (the two ends already share a root), merging accounts with shared emails, and building a minimum spanning tree with Kruskal’s algorithm.

It does not support removing edges efficiently. If connections are removed, process the operations in reverse order, or choose a different approach. For one-time connectivity on a fixed graph, a DFS or BFS is simpler.

## Why it matters

Dynamic connectivity and grouping problems become short and fast with union-find.

## What to know

- [ ] Find and union operations
- [ ] Path compression and union by size or rank
- [ ] Amortized near-constant cost
- [ ] Counting components and tracking group sizes
- [ ] Cycle detection in undirected graphs
- [ ] Kruskal’s minimum spanning tree
- [ ] Mapping items such as strings or coordinates to indices
- [ ] Offline reversal for deletions

## Depth and priority

**Depth:** Implement. **Priority:** Core for this track. **Prerequisites:** Graphs.

## Learn

Choose a route through these resources; this is a menu, not a requirement to complete every item. Begin with an explanation, watch the two contrasting examples, then use the written material to close checklist gaps.

- **Video · NeetCode:** [Redundant Connection](https://www.youtube.com/watch?v=FXWRE67PLL0) — Watch the derivation and trace before the implementation; pause to explain the invariant and complexity yourself.
- **Video · NeetCode:** [Accounts Merge](https://www.youtube.com/watch?v=6st4IxEF-90) — Watch the derivation and trace before the implementation; pause to explain the invariant and complexity yourself.
- **Read · tutorial:** [VisuAlgo: Union-Find Disjoint Sets](https://visualgo.net/en/ufds) — Trace parent links, rank, and path compression on a small forest.
- **Read · tutorial:** [cp-algorithms: Kruskal with Disjoint Set Union](https://cp-algorithms.com/graph/mst_kruskal_with_dsu.html) — Connect cycle detection, sorting edges, and union-find into an MST algorithm.
- **Worked tutorial · NeetCode:** [Number of Connected Components in an Undirected Graph](https://neetcode.io/solutions/number-of-connected-components-in-an-undirected-graph) — Compare the illustrated approaches and complexity, then reconstruct the solution without the code. Some practice features may require an account.
- **Worked tutorial · NeetCode:** [Graph Valid Tree](https://neetcode.io/solutions/graph-valid-tree) — Compare the illustrated approaches and complexity, then reconstruct the solution without the code. Some practice features may require an account.
- **Primary:** [Algorithms, 4th ed. (Sedgewick and Wayne) — 1.5 Case Study: Union-Find](https://algs4.cs.princeton.edu/15uf/) — Study the union-find problem, its implementations, and their analysis. <a class="resource-details" href="/start-here/resource-catalog/#algs4-uf" aria-label="Resource details for Algorithms, 4th ed. (Sedgewick and Wayne) — 1.5 Case Study: Union-Find">Resource details</a>
- **Complementary:** [Disjoint Set Union — cp-algorithms](https://cp-algorithms.com/data_structures/disjoint_set_union.html) — Study the optimizations and applications of disjoint set union. <a class="resource-details" href="/start-here/resource-catalog/#cp-dsu" aria-label="Resource details for Disjoint Set Union — cp-algorithms">Resource details</a>

## Practice

- Implement union-find with path compression and union by size, and test it on a chain of unions.
- Show why the edge that closes a cycle in an undirected graph has two endpoints with the same root.

**16 problems on LeetCode**, grouped by difficulty. Each link opens in a new tab.

**Easy (1)**

- <a href="https://leetcode.com/problems/find-if-path-exists-in-graph/" target="_blank" rel="noopener noreferrer">1971. Find if Path Exists in Graph</a>

**Medium (11)**

- <a href="https://leetcode.com/problems/number-of-provinces/" target="_blank" rel="noopener noreferrer">547. Number of Provinces</a>
- <a href="https://leetcode.com/problems/redundant-connection/" target="_blank" rel="noopener noreferrer">684. Redundant Connection</a>
- <a href="https://leetcode.com/problems/satisfiability-of-equality-equations/" target="_blank" rel="noopener noreferrer">990. Satisfiability of Equality Equations</a>
- <a href="https://leetcode.com/problems/number-of-operations-to-make-network-connected/" target="_blank" rel="noopener noreferrer">1319. Number of Operations to Make Network Connected</a>
- <a href="https://leetcode.com/problems/longest-consecutive-sequence/" target="_blank" rel="noopener noreferrer">128. Longest Consecutive Sequence</a>
- <a href="https://leetcode.com/problems/most-stones-removed-with-same-row-or-column/" target="_blank" rel="noopener noreferrer">947. Most Stones Removed with Same Row or Column</a>
- <a href="https://leetcode.com/problems/accounts-merge/" target="_blank" rel="noopener noreferrer">721. Accounts Merge</a>
- <a href="https://leetcode.com/problems/evaluate-division/" target="_blank" rel="noopener noreferrer">399. Evaluate Division</a>
- <a href="https://leetcode.com/problems/smallest-string-with-swaps/" target="_blank" rel="noopener noreferrer">1202. Smallest String With Swaps</a>
- <a href="https://leetcode.com/problems/regions-cut-by-slashes/" target="_blank" rel="noopener noreferrer">959. Regions Cut By Slashes</a>
- <a href="https://leetcode.com/problems/min-cost-to-connect-all-points/" target="_blank" rel="noopener noreferrer">1584. Min Cost to Connect All Points</a>

**Hard (4)**

- <a href="https://leetcode.com/problems/swim-in-rising-water/" target="_blank" rel="noopener noreferrer">778. Swim in Rising Water</a>
- <a href="https://leetcode.com/problems/making-a-large-island/" target="_blank" rel="noopener noreferrer">827. Making A Large Island</a>
- <a href="https://leetcode.com/problems/redundant-connection-ii/" target="_blank" rel="noopener noreferrer">685. Redundant Connection II</a>
- <a href="https://leetcode.com/problems/remove-max-number-of-edges-to-keep-graph-fully-traversable/" target="_blank" rel="noopener noreferrer">1579. Remove Max Number of Edges to Keep Graph Fully Traversable</a>

## Readiness check

Implement union-find with both optimizations, and explain which problems in a set suit it and which need a traversal.

## Related topics

[Graphs](/technical-foundations/coding-and-problem-solving/graphs/) · [BFS and DFS](/technical-foundations/coding-and-problem-solving/bfs-and-dfs/) · [Shortest paths](/technical-foundations/coding-and-problem-solving/shortest-paths/)

[Back to Coding and problem solving](/technical-foundations/coding-and-problem-solving/)

_Resources reviewed: December 12, 2026._

