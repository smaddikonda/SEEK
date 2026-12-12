---
title: "Graphs"
description: "Concepts, resources, and practice for graphs."
sidebar:
  order: 16
---

## Definition

A graph is a set of nodes connected by edges. Edges can be directed or undirected, and weighted or unweighted. A graph may contain cycles, may be disconnected, and may be sparse or dense. Trees are connected graphs without cycles, and a directed acyclic graph (DAG) is a directed graph without cycles.

The two standard representations are the adjacency list, which stores each node’s neighbors and uses space proportional to nodes plus edges, and the adjacency matrix, which stores a grid of edge flags and uses space proportional to the square of the node count. Use lists for sparse graphs and matrices for dense graphs or constant-time edge checks. Grids and implicit graphs, such as word transformations or puzzle states, are graphs whose edges are generated from rules instead of stored.

Much of the skill is modeling. Identify what the nodes are, what the edges mean, whether they are directed, and what you are asking: reachability, shortest distance, connected components, cycles, or an ordering. That choice points to the algorithm: traversal, shortest path, union-find, or topological sorting.

Always handle disconnected components by looping over all nodes, track visited nodes to avoid infinite loops, and check for self-loops and duplicate edges when the input may contain them.

## Why it matters

Many problems that do not look like graphs, such as dependencies, networks, and puzzle states, are graph problems.

## What to know

- [ ] Directed and undirected, weighted and unweighted graphs
- [ ] Adjacency lists and matrices, and their costs
- [ ] Grids and implicit graphs
- [ ] Connected components and cycles
- [ ] DAGs, trees, and bipartite graphs
- [ ] Modeling a problem as nodes and edges
- [ ] Visited sets and handling disconnected graphs
- [ ] Mapping a question to the right algorithm

## Depth and priority

**Depth:** Apply. **Priority:** Core for this track. **Prerequisites:** Trees and BSTs.

## Learn

Choose a route through these resources; this is a menu, not a requirement to complete every item. Begin with an explanation, watch the two contrasting examples, then use the written material to close checklist gaps.

- **Video · NeetCode:** [Clone Graph](https://www.youtube.com/watch?v=mQeF6bN8hMk) — Watch the derivation and trace before the implementation; pause to explain the invariant and complexity yourself.
- **Video · NeetCode:** [Is Graph Bipartite?](https://www.youtube.com/watch?v=mev55LTubBY) — Watch the derivation and trace before the implementation; pause to explain the invariant and complexity yourself.
- **Read · tutorial:** [cp-algorithms: Bipartite Graph Check](https://cp-algorithms.com/graph/bipartite-check.html) — Model two-color constraints and detect conflicts across disconnected components.
- **Read · tutorial:** [cp-algorithms: Connected Components](https://cp-algorithms.com/graph/search-for-connected-components.html) — See why one traversal is insufficient for disconnected inputs.
- **Worked tutorial · NeetCode:** [Graph Valid Tree](https://neetcode.io/solutions/graph-valid-tree) — Compare the illustrated approaches and complexity, then reconstruct the solution without the code. Some practice features may require an account.
- **Worked tutorial · NeetCode:** [Number of Connected Components in an Undirected Graph](https://neetcode.io/solutions/number-of-connected-components-in-an-undirected-graph) — Compare the illustrated approaches and complexity, then reconstruct the solution without the code. Some practice features may require an account.
- **Primary:** [Algorithms, 4th ed. (Sedgewick and Wayne) — 4.1 Undirected Graphs](https://algs4.cs.princeton.edu/41graph/) — Study undirected graphs, their representations, and basic search. <a class="resource-details" href="/start-here/resource-catalog/#algs4-graph" aria-label="Resource details for Algorithms, 4th ed. (Sedgewick and Wayne) — 4.1 Undirected Graphs">Resource details</a>
- **Complementary:** [Algorithms, 4th ed. (Sedgewick and Wayne) — 4.2 Directed Graphs](https://algs4.cs.princeton.edu/42digraph/) — Study directed graphs, reachability, and DAGs. <a class="resource-details" href="/start-here/resource-catalog/#algs4-digraph" aria-label="Resource details for Algorithms, 4th ed. (Sedgewick and Wayne) — 4.2 Directed Graphs">Resource details</a>

## Practice

- Build an adjacency list from an edge list in both directed and undirected forms.
- Describe three problems that are graph problems in disguise, and name their nodes and edges.

**19 problems on LeetCode**, grouped by difficulty. Each link opens in a new tab.

**Easy (3)**

- <a href="https://leetcode.com/problems/find-the-town-judge/" target="_blank" rel="noopener noreferrer">997. Find the Town Judge</a>
- <a href="https://leetcode.com/problems/find-center-of-star-graph/" target="_blank" rel="noopener noreferrer">1791. Find Center of Star Graph</a>
- <a href="https://leetcode.com/problems/find-if-path-exists-in-graph/" target="_blank" rel="noopener noreferrer">1971. Find if Path Exists in Graph</a>

**Medium (13)**

- <a href="https://leetcode.com/problems/number-of-provinces/" target="_blank" rel="noopener noreferrer">547. Number of Provinces</a>
- <a href="https://leetcode.com/problems/keys-and-rooms/" target="_blank" rel="noopener noreferrer">841. Keys and Rooms</a>
- <a href="https://leetcode.com/problems/all-paths-from-source-to-target/" target="_blank" rel="noopener noreferrer">797. All Paths From Source to Target</a>
- <a href="https://leetcode.com/problems/is-graph-bipartite/" target="_blank" rel="noopener noreferrer">785. Is Graph Bipartite?</a>
- <a href="https://leetcode.com/problems/possible-bipartition/" target="_blank" rel="noopener noreferrer">886. Possible Bipartition</a>
- <a href="https://leetcode.com/problems/clone-graph/" target="_blank" rel="noopener noreferrer">133. Clone Graph</a>
- <a href="https://leetcode.com/problems/evaluate-division/" target="_blank" rel="noopener noreferrer">399. Evaluate Division</a>
- <a href="https://leetcode.com/problems/minimum-height-trees/" target="_blank" rel="noopener noreferrer">310. Minimum Height Trees</a>
- <a href="https://leetcode.com/problems/number-of-islands/" target="_blank" rel="noopener noreferrer">200. Number of Islands</a>
- <a href="https://leetcode.com/problems/surrounded-regions/" target="_blank" rel="noopener noreferrer">130. Surrounded Regions</a>
- <a href="https://leetcode.com/problems/pacific-atlantic-water-flow/" target="_blank" rel="noopener noreferrer">417. Pacific Atlantic Water Flow</a>
- <a href="https://leetcode.com/problems/shortest-path-in-binary-matrix/" target="_blank" rel="noopener noreferrer">1091. Shortest Path in Binary Matrix</a>
- <a href="https://leetcode.com/problems/min-cost-to-connect-all-points/" target="_blank" rel="noopener noreferrer">1584. Min Cost to Connect All Points</a>

**Hard (3)**

- <a href="https://leetcode.com/problems/word-ladder/" target="_blank" rel="noopener noreferrer">127. Word Ladder</a>
- <a href="https://leetcode.com/problems/reconstruct-itinerary/" target="_blank" rel="noopener noreferrer">332. Reconstruct Itinerary</a>
- <a href="https://leetcode.com/problems/critical-connections-in-a-network/" target="_blank" rel="noopener noreferrer">1192. Critical Connections in a Network</a>

## Readiness check

Model a new problem as a graph by naming its nodes, edges, and direction, and choose a representation and an algorithm with reasons.

## Related topics

[BFS and DFS](/technical-foundations/coding-and-problem-solving/bfs-and-dfs/) · [Topological sorting](/technical-foundations/coding-and-problem-solving/topological-sorting/) · [Union-find](/technical-foundations/coding-and-problem-solving/union-find/) · [Shortest paths](/technical-foundations/coding-and-problem-solving/shortest-paths/)

[Back to Coding and problem solving](/technical-foundations/coding-and-problem-solving/)

_Resources reviewed: December 12, 2026._

