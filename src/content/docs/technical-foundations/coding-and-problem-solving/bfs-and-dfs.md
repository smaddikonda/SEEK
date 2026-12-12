---
title: "BFS and DFS"
description: "Concepts, resources, and practice for bFS and DFS."
sidebar:
  order: 17
---

## Definition

Breadth-first search (BFS) visits nodes in order of distance from a start, using a queue. It finds the shortest path in an unweighted graph and handles problems with levels, such as minimum steps or minimum moves. Depth-first search (DFS) follows one path as far as it goes before backtracking, using recursion or an explicit stack. It suits exploring everything reachable, finding connected components, detecting cycles, and enumerating paths.

Both run in time proportional to the number of nodes plus edges when each node is marked visited the first time you see it. In BFS, mark nodes when you enqueue them, not when you dequeue them, so a node is not added twice. In DFS, mark on entry, and know the iterative version for deep graphs where recursion could overflow the stack.

On grids, neighbors are the up, down, left, and right cells, with bounds checks. Flood-fill problems count or measure regions with either traversal. Multi-source BFS starts with several nodes in the queue at once, so rotting oranges and distance-to-nearest-source problems take a single pass. BFS over states, such as word-ladder transformations or lock combinations, treats each configuration as a node.

For the shortest path in a weighted graph, BFS is not enough; use Dijkstra’s algorithm or a similar method.

## Why it matters

Traversal underlies most graph, grid, and search problems.

## What to know

- [ ] BFS with a queue, and DFS with recursion or a stack
- [ ] Visited sets, and when to mark nodes
- [ ] BFS for shortest paths in unweighted graphs
- [ ] Level-by-level BFS and tracking distance
- [ ] Grid traversal and flood fill
- [ ] Multi-source BFS
- [ ] BFS over implicit state spaces
- [ ] Cycle detection and connected components with DFS
- [ ] Iterative versus recursive DFS

## Depth and priority

**Depth:** Implement. **Priority:** Core for this track. **Prerequisites:** Graphs.

## Learn

Choose a route through these resources; this is a menu, not a requirement to complete every item. Begin with an explanation, watch the two contrasting examples, then use the written material to close checklist gaps.

- **Video · NeetCode:** [Number of Islands](https://www.youtube.com/watch?v=pV2kpPD66nE) — Watch the derivation and trace before the implementation; pause to explain the invariant and complexity yourself.
- **Video · NeetCode:** [Rotting Oranges](https://www.youtube.com/watch?v=y704fEOx0s0) — Watch the derivation and trace before the implementation; pause to explain the invariant and complexity yourself.
- **Read · tutorial:** [Princeton: Undirected graphs](https://algs4.cs.princeton.edu/41graph/) — Trace queue-based BFS, recursive DFS, connected components, and path reconstruction.
- **Read · tutorial:** [USACO Guide: Flood Fill](https://usaco.guide/silver/flood-fill/) — Turn a grid into an implicit graph and track visited cells.
- **Worked tutorial · NeetCode:** [Pacific Atlantic Water Flow](https://neetcode.io/solutions/pacific-atlantic-water-flow) — Compare the illustrated approaches and complexity, then reconstruct the solution without the code. Some practice features may require an account.
- **Worked tutorial · NeetCode:** [Open the Lock](https://neetcode.io/solutions/open-the-lock) — Compare the illustrated approaches and complexity, then reconstruct the solution without the code. Some practice features may require an account.
- **Primary:** [Breadth First Search — cp-algorithms](https://cp-algorithms.com/graph/breadth-first-search.html) — Study BFS, shortest paths on unweighted graphs, and its applications. <a class="resource-details" href="/start-here/resource-catalog/#cp-bfs" aria-label="Resource details for Breadth First Search — cp-algorithms">Resource details</a>
- **Complementary:** [Depth First Search — cp-algorithms](https://cp-algorithms.com/graph/depth-first-search.html) — Study DFS, its traversal order, and its applications. <a class="resource-details" href="/start-here/resource-catalog/#cp-dfs" aria-label="Resource details for Depth First Search — cp-algorithms">Resource details</a>
- **Complementary:** [Algorithms (Jeff Erickson) — Basic Graph Algorithms](https://jeffe.cs.illinois.edu/teaching/algorithms/book/05-graphs.pdf) — Read the textbook treatment of graph traversal and its analysis. <a class="resource-details" href="/start-here/resource-catalog/#jeffe-graphs" aria-label="Resource details for Algorithms (Jeff Erickson) — Basic Graph Algorithms">Resource details</a>

## Practice

- Implement BFS and DFS on a grid and print the visit order for the same small input.
- Explain why BFS marks nodes when enqueued, and what goes wrong if you mark them when dequeued.

**25 problems on LeetCode**, grouped by difficulty. Each link opens in a new tab.

**Easy (1)**

- <a href="https://leetcode.com/problems/flood-fill/" target="_blank" rel="noopener noreferrer">733. Flood Fill</a>

**Medium (20)**

- <a href="https://leetcode.com/problems/number-of-islands/" target="_blank" rel="noopener noreferrer">200. Number of Islands</a>
- <a href="https://leetcode.com/problems/max-area-of-island/" target="_blank" rel="noopener noreferrer">695. Max Area of Island</a>
- <a href="https://leetcode.com/problems/binary-tree-level-order-traversal/" target="_blank" rel="noopener noreferrer">102. Binary Tree Level Order Traversal</a>
- <a href="https://leetcode.com/problems/rotting-oranges/" target="_blank" rel="noopener noreferrer">994. Rotting Oranges</a>
- <a href="https://leetcode.com/problems/01-matrix/" target="_blank" rel="noopener noreferrer">542. 01 Matrix</a>
- <a href="https://leetcode.com/problems/shortest-path-in-binary-matrix/" target="_blank" rel="noopener noreferrer">1091. Shortest Path in Binary Matrix</a>
- <a href="https://leetcode.com/problems/open-the-lock/" target="_blank" rel="noopener noreferrer">752. Open the Lock</a>
- <a href="https://leetcode.com/problems/minimum-genetic-mutation/" target="_blank" rel="noopener noreferrer">433. Minimum Genetic Mutation</a>
- <a href="https://leetcode.com/problems/jump-game-iii/" target="_blank" rel="noopener noreferrer">1306. Jump Game III</a>
- <a href="https://leetcode.com/problems/nearest-exit-from-entrance-in-maze/" target="_blank" rel="noopener noreferrer">1926. Nearest Exit from Entrance in Maze</a>
- <a href="https://leetcode.com/problems/perfect-squares/" target="_blank" rel="noopener noreferrer">279. Perfect Squares</a>
- <a href="https://leetcode.com/problems/snakes-and-ladders/" target="_blank" rel="noopener noreferrer">909. Snakes and Ladders</a>
- <a href="https://leetcode.com/problems/as-far-from-land-as-possible/" target="_blank" rel="noopener noreferrer">1162. As Far from Land as Possible</a>
- <a href="https://leetcode.com/problems/clone-graph/" target="_blank" rel="noopener noreferrer">133. Clone Graph</a>
- <a href="https://leetcode.com/problems/pacific-atlantic-water-flow/" target="_blank" rel="noopener noreferrer">417. Pacific Atlantic Water Flow</a>
- <a href="https://leetcode.com/problems/surrounded-regions/" target="_blank" rel="noopener noreferrer">130. Surrounded Regions</a>
- <a href="https://leetcode.com/problems/number-of-closed-islands/" target="_blank" rel="noopener noreferrer">1254. Number of Closed Islands</a>
- <a href="https://leetcode.com/problems/is-graph-bipartite/" target="_blank" rel="noopener noreferrer">785. Is Graph Bipartite?</a>
- <a href="https://leetcode.com/problems/course-schedule/" target="_blank" rel="noopener noreferrer">207. Course Schedule</a>
- <a href="https://leetcode.com/problems/shortest-bridge/" target="_blank" rel="noopener noreferrer">934. Shortest Bridge</a>

**Hard (4)**

- <a href="https://leetcode.com/problems/word-ladder/" target="_blank" rel="noopener noreferrer">127. Word Ladder</a>
- <a href="https://leetcode.com/problems/longest-increasing-path-in-a-matrix/" target="_blank" rel="noopener noreferrer">329. Longest Increasing Path in a Matrix</a>
- <a href="https://leetcode.com/problems/making-a-large-island/" target="_blank" rel="noopener noreferrer">827. Making A Large Island</a>
- <a href="https://leetcode.com/problems/word-ladder-ii/" target="_blank" rel="noopener noreferrer">126. Word Ladder II</a>

## Readiness check

Choose between BFS and DFS for a new problem, implement either iteratively, and explain where visited marking goes and why.

## Related topics

[Graphs](/technical-foundations/coding-and-problem-solving/graphs/) · [Topological sorting](/technical-foundations/coding-and-problem-solving/topological-sorting/) · [Shortest paths](/technical-foundations/coding-and-problem-solving/shortest-paths/) · [Recursion](/technical-foundations/coding-and-problem-solving/recursion/)

[Back to Coding and problem solving](/technical-foundations/coding-and-problem-solving/)

_Resources reviewed: December 12, 2026._

