---
title: "Shortest paths"
description: "Concepts, resources, and practice for shortest paths."
sidebar:
  order: 20
---

## Definition

A shortest-path problem asks for the minimum total weight between nodes. The right algorithm depends on the edge weights. For unweighted edges, BFS is enough. For non-negative weights, Dijkstra’s algorithm repeatedly takes the unvisited node with the smallest known distance from a min-heap and relaxes its outgoing edges, taking O((V + E) log V) time with a binary heap. For negative weights, Bellman-Ford relaxes all edges up to V - 1 times and can detect a negative cycle, at O(VE) time. Floyd-Warshall computes all pairs in cubic time for small graphs.

Relaxation is the core step: if the distance to a node plus the edge weight is smaller than the best known distance to its neighbor, update it. Dijkstra’s correctness depends on non-negative weights, since a finalized node can never be improved by a later path.

Many problems need a small modeling step. If a constraint limits the number of stops, include the stops in the state, or limit the rounds of Bellman-Ford. If a path’s cost is the maximum edge instead of the sum, a modified Dijkstra still works. If a grid cell’s cost depends on the move, treat cells as nodes and moves as weighted edges. Use a heap with entries of the form (distance, node) and skip stale entries when they are popped.

For a weighted grid or graph with only 0 and 1 weights, a deque-based 0-1 BFS is faster than Dijkstra.

## Why it matters

Routing, scheduling, and cost-minimization problems often reduce to shortest paths.

## What to know

- [ ] Relaxation and the distance array
- [ ] Dijkstra with a heap, and why it needs non-negative weights
- [ ] Bellman-Ford and negative-cycle detection
- [ ] Floyd-Warshall for all pairs
- [ ] 0-1 BFS
- [ ] Adding constraints to the state, such as stops or keys
- [ ] Path reconstruction with parent pointers
- [ ] Choosing an algorithm from the weights and graph size

## Depth and priority

**Depth:** Apply. **Priority:** Core for this track. **Prerequisites:** Heaps.

## Learn

Choose a route through these resources; this is a menu, not a requirement to complete every item. Begin with an explanation, watch the two contrasting examples, then use the written material to close checklist gaps.

- **Video · NeetCode:** [Network Delay Time](https://www.youtube.com/watch?v=EaphyqKU4PQ) — Watch the derivation and trace before the implementation; pause to explain the invariant and complexity yourself.
- **Video · NeetCode:** [Cheapest Flights Within K Stops](https://www.youtube.com/watch?v=5eIK3zUdYmE) — Watch the derivation and trace before the implementation; pause to explain the invariant and complexity yourself.
- **Read · tutorial:** [cp-algorithms: Dijkstra on Sparse Graphs](https://cp-algorithms.com/graph/dijkstra_sparse.html) — Study the priority queue and stale-entry guard.
- **Read · tutorial:** [cp-algorithms: Bellman–Ford](https://cp-algorithms.com/graph/bellman_ford.html) — Read relaxation, unreachable nodes, and negative-cycle detection.
- **Worked tutorial · NeetCode:** [Shortest Path in Binary Matrix](https://neetcode.io/solutions/shortest-path-in-binary-matrix) — Compare the illustrated approaches and complexity, then reconstruct the solution without the code. Some practice features may require an account.
- **Worked tutorial · NeetCode:** [Path with Minimum Effort](https://neetcode.io/solutions/path-with-minimum-effort) — Compare the illustrated approaches and complexity, then reconstruct the solution without the code. Some practice features may require an account.
- **Primary:** [Algorithms, 4th ed. (Sedgewick and Wayne) — 4.4 Shortest Paths](https://algs4.cs.princeton.edu/44sp/) — Study edge-weighted digraphs, Dijkstra’s algorithm, and Bellman-Ford. <a class="resource-details" href="/start-here/resource-catalog/#algs4-sp" aria-label="Resource details for Algorithms, 4th ed. (Sedgewick and Wayne) — 4.4 Shortest Paths">Resource details</a>
- **Complementary:** [Dijkstra — cp-algorithms](https://cp-algorithms.com/graph/dijkstra.html) — Study Dijkstra’s algorithm and its implementations. <a class="resource-details" href="/start-here/resource-catalog/#cp-dijkstra" aria-label="Resource details for Dijkstra — cp-algorithms">Resource details</a>

## Practice

- Run Dijkstra by hand on a small graph and show the heap contents after each pop.
- Explain with a counterexample why Dijkstra fails with a negative edge.

**16 problems on LeetCode**, grouped by difficulty. Each link opens in a new tab.

**Medium (9)**

- <a href="https://leetcode.com/problems/network-delay-time/" target="_blank" rel="noopener noreferrer">743. Network Delay Time</a>
- <a href="https://leetcode.com/problems/path-with-maximum-probability/" target="_blank" rel="noopener noreferrer">1514. Path with Maximum Probability</a>
- <a href="https://leetcode.com/problems/path-with-minimum-effort/" target="_blank" rel="noopener noreferrer">1631. Path With Minimum Effort</a>
- <a href="https://leetcode.com/problems/cheapest-flights-within-k-stops/" target="_blank" rel="noopener noreferrer">787. Cheapest Flights Within K Stops</a>
- <a href="https://leetcode.com/problems/shortest-path-in-binary-matrix/" target="_blank" rel="noopener noreferrer">1091. Shortest Path in Binary Matrix</a>
- <a href="https://leetcode.com/problems/find-the-city-with-the-smallest-number-of-neighbors-at-a-threshold-distance/" target="_blank" rel="noopener noreferrer">1334. Find the City With the Smallest Number of Neighbors at a Threshold Distance</a>
- <a href="https://leetcode.com/problems/number-of-ways-to-arrive-at-destination/" target="_blank" rel="noopener noreferrer">1976. Number of Ways to Arrive at Destination</a>
- <a href="https://leetcode.com/problems/shortest-path-with-alternating-colors/" target="_blank" rel="noopener noreferrer">1129. Shortest Path with Alternating Colors</a>
- <a href="https://leetcode.com/problems/min-cost-to-connect-all-points/" target="_blank" rel="noopener noreferrer">1584. Min Cost to Connect All Points</a>

**Hard (7)**

- <a href="https://leetcode.com/problems/swim-in-rising-water/" target="_blank" rel="noopener noreferrer">778. Swim in Rising Water</a>
- <a href="https://leetcode.com/problems/minimum-cost-to-make-at-least-one-valid-path-in-a-grid/" target="_blank" rel="noopener noreferrer">1368. Minimum Cost to Make at Least One Valid Path in a Grid</a>
- <a href="https://leetcode.com/problems/minimum-obstacle-removal-to-reach-corner/" target="_blank" rel="noopener noreferrer">2290. Minimum Obstacle Removal to Reach Corner</a>
- <a href="https://leetcode.com/problems/shortest-path-visiting-all-nodes/" target="_blank" rel="noopener noreferrer">847. Shortest Path Visiting All Nodes</a>
- <a href="https://leetcode.com/problems/minimum-cost-to-reach-destination-in-time/" target="_blank" rel="noopener noreferrer">1928. Minimum Cost to Reach Destination in Time</a>
- <a href="https://leetcode.com/problems/reachable-nodes-in-subdivided-graph/" target="_blank" rel="noopener noreferrer">882. Reachable Nodes In Subdivided Graph</a>
- <a href="https://leetcode.com/problems/word-ladder/" target="_blank" rel="noopener noreferrer">127. Word Ladder</a>

## Readiness check

Pick the right shortest-path algorithm from the edge weights, implement Dijkstra with a heap, and explain how a constraint changes the state.

## Related topics

[Heaps](/technical-foundations/coding-and-problem-solving/heaps/) · [BFS and DFS](/technical-foundations/coding-and-problem-solving/bfs-and-dfs/) · [Union-find](/technical-foundations/coding-and-problem-solving/union-find/)

[Back to Coding and problem solving](/technical-foundations/coding-and-problem-solving/)

_Resources reviewed: December 12, 2026._

