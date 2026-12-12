---
title: "Topological sorting"
description: "Concepts, resources, and practice for topological sorting."
sidebar:
  order: 18
---

## Definition

A topological order lists the nodes of a directed acyclic graph so that every edge points from an earlier node to a later one. It models dependencies: you need each prerequisite before the task that depends on it. A directed graph has such an order exactly when it has no cycle, so finding an order also detects impossible dependencies.

Kahn’s algorithm computes in-degrees, starts with the nodes that have none, and repeatedly removes a node, appending it to the order and reducing the in-degree of its neighbors. If fewer nodes are output than the graph contains, a cycle exists. The DFS approach records nodes in reverse order of finishing, and detects a cycle when it meets a node still on the current path. Both take time proportional to nodes plus edges.

There can be many valid orders. If a problem needs a particular one, such as the lexicographically smallest, use a heap instead of a plain queue in Kahn’s algorithm. Layered processing, where you process all zero in-degree nodes together, gives the minimum number of stages or semesters.

The technique also applies beyond explicit prerequisites, such as deriving an alphabet order from a sorted word list, or processing a DAG for longest-path and dynamic-programming computations in dependency order.

## Why it matters

Build systems, course prerequisites, and task scheduling all reduce to dependency ordering.

## What to know

- [ ] DAGs and dependency graphs
- [ ] Kahn’s algorithm and in-degrees
- [ ] DFS-based ordering and cycle detection with three states
- [ ] Detecting cycles by counting output nodes
- [ ] Level-by-level processing for minimum stages
- [ ] Heap-based lexicographic order
- [ ] Dynamic programming over a topological order

## Depth and priority

**Depth:** Apply. **Priority:** Core for this track. **Prerequisites:** BFS and DFS.

## Learn

Choose a route through these resources; this is a menu, not a requirement to complete every item. Begin with an explanation, watch the two contrasting examples, then use the written material to close checklist gaps.

- **Video · NeetCode:** [Course Schedule](https://www.youtube.com/watch?v=EgI5nU9etnU) — Watch the derivation and trace before the implementation; pause to explain the invariant and complexity yourself.
- **Video · NeetCode:** [Course Schedule II](https://www.youtube.com/watch?v=Akt3glAwyfY) — Watch the derivation and trace before the implementation; pause to explain the invariant and complexity yourself.
- **Read · tutorial:** [cp-algorithms: Topological Sorting](https://cp-algorithms.com/graph/topological-sort.html) — Read reverse finishing order, DAG assumptions, and cycle handling.
- **Read · tutorial:** [USACO Guide: Topological Sort](https://usaco.guide/gold/toposort/) — Compare indegree-based Kahn traversal with DFS ordering.
- **Worked tutorial · NeetCode:** [Alien Dictionary](https://neetcode.io/solutions/alien-dictionary) — Compare the illustrated approaches and complexity, then reconstruct the solution without the code. Some practice features may require an account.
- **Worked tutorial · NeetCode:** [Course Schedule IV](https://neetcode.io/solutions/course-schedule-iv) — Compare the illustrated approaches and complexity, then reconstruct the solution without the code. Some practice features may require an account.
- **Complementary:** [Algorithms, 4th ed. (Sedgewick and Wayne) — 4.2 Directed Graphs](https://algs4.cs.princeton.edu/42digraph/) — Study directed graphs and topological order in a university text. <a class="resource-details" href="/start-here/resource-catalog/#algs4-digraph" aria-label="Resource details for Algorithms, 4th ed. (Sedgewick and Wayne) — 4.2 Directed Graphs">Resource details</a>
- **Reference implementation · NeetCode:** [Course Schedule in Python](https://github.com/neetcode-gh/leetcode/blob/main/python/0207-course-schedule.py) — Trace variable updates on empty/minimal and adversarial inputs; justify each boundary rather than copying the implementation.

## Practice

- Run Kahn’s algorithm by hand on a small graph and show the in-degree changes.
- Explain how both algorithms report a cycle.

**13 problems on LeetCode**, grouped by difficulty. Each link opens in a new tab.

**Medium (8)**

- <a href="https://leetcode.com/problems/course-schedule/" target="_blank" rel="noopener noreferrer">207. Course Schedule</a>
- <a href="https://leetcode.com/problems/course-schedule-ii/" target="_blank" rel="noopener noreferrer">210. Course Schedule II</a>
- <a href="https://leetcode.com/problems/find-eventual-safe-states/" target="_blank" rel="noopener noreferrer">802. Find Eventual Safe States</a>
- <a href="https://leetcode.com/problems/minimum-height-trees/" target="_blank" rel="noopener noreferrer">310. Minimum Height Trees</a>
- <a href="https://leetcode.com/problems/course-schedule-iv/" target="_blank" rel="noopener noreferrer">1462. Course Schedule IV</a>
- <a href="https://leetcode.com/problems/all-ancestors-of-a-node-in-a-directed-acyclic-graph/" target="_blank" rel="noopener noreferrer">2192. All Ancestors of a Node in a Directed Acyclic Graph</a>
- <a href="https://leetcode.com/problems/find-all-possible-recipes-from-given-supplies/" target="_blank" rel="noopener noreferrer">2115. Find All Possible Recipes from Given Supplies</a>
- <a href="https://leetcode.com/problems/loud-and-rich/" target="_blank" rel="noopener noreferrer">851. Loud and Rich</a>

**Hard (5)**

- <a href="https://leetcode.com/problems/parallel-courses-iii/" target="_blank" rel="noopener noreferrer">2050. Parallel Courses III</a>
- <a href="https://leetcode.com/problems/longest-increasing-path-in-a-matrix/" target="_blank" rel="noopener noreferrer">329. Longest Increasing Path in a Matrix</a>
- <a href="https://leetcode.com/problems/largest-color-value-in-a-directed-graph/" target="_blank" rel="noopener noreferrer">1857. Largest Color Value in a Directed Graph</a>
- <a href="https://leetcode.com/problems/build-a-matrix-with-conditions/" target="_blank" rel="noopener noreferrer">2392. Build a Matrix With Conditions</a>
- <a href="https://leetcode.com/problems/sort-items-by-groups-respecting-dependencies/" target="_blank" rel="noopener noreferrer">1203. Sort Items by Groups Respecting Dependencies</a>

## Readiness check

Detect a cycle and produce an order with both Kahn’s algorithm and DFS, and adapt the approach to a minimum-stage or lexicographic requirement.

## Related topics

[Graphs](/technical-foundations/coding-and-problem-solving/graphs/) · [BFS and DFS](/technical-foundations/coding-and-problem-solving/bfs-and-dfs/) · [Dynamic programming](/technical-foundations/coding-and-problem-solving/dynamic-programming/)

[Back to Coding and problem solving](/technical-foundations/coding-and-problem-solving/)

_Resources reviewed: December 12, 2026._

