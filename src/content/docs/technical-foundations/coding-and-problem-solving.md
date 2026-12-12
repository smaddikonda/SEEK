---
title: "Coding and problem solving"
description: "Data structures, algorithms, and the habits that make solutions correct and explainable."
sidebar:
  order: 0
---

Data structures, algorithms, and the habits that make solutions correct and explainable.

## How to use this track

Use the topic pages to learn a data structure or algorithm, then practice it on real problems.

The **Practice** section of each topic lists problems on [LeetCode](/start-here/resource-catalog/#leetcode-problems), grouped by difficulty: Easy, Medium, and Hard. Start with the Easy group to build the pattern, move to Medium to apply it, and use the Hard group to test depth. The lists total about 613 problem links across 29 topics, and some problems appear under more than one topic because they combine ideas. Problem numbers and difficulty labels follow LeetCode at the time of review and can change. The [NeetCode roadmap](/start-here/resource-catalog/#neetcode-roadmap) offers a complementary ordering of problems by pattern.

Core means foundational to this track. Role-dependent topics matter mostly for particular roles or interview loops.

## Topics

| Topic | Focus | Depth / priority |
|---|---|---|
| [Complexity analysis](/technical-foundations/coding-and-problem-solving/complexity-analysis/) | Estimating how running time and memory grow with input size. | Apply / Core |
| [Correctness and invariants](/technical-foundations/coding-and-problem-solving/correctness-and-invariants/) | Showing that a solution is right, and reasoning about loops through what stays true. | Defend / Core |
| [Arrays and strings](/technical-foundations/coding-and-problem-solving/arrays-and-strings/) | Working fluently with contiguous sequences and the traps they hold. | Implement / Core |
| [Hashing](/technical-foundations/coding-and-problem-solving/hashing/) | Trading memory for constant-time lookup, counting, and grouping. | Implement / Core |
| [Two pointers](/technical-foundations/coding-and-problem-solving/two-pointers/) | Scanning a sequence from two positions to avoid nested loops. | Implement / Core |
| [Sliding windows](/technical-foundations/coding-and-problem-solving/sliding-windows/) | Maintaining a moving range of a sequence while keeping its summary up to date. | Implement / Core |
| [Prefix sums](/technical-foundations/coding-and-problem-solving/prefix-sums/) | Precomputing cumulative totals so any range query takes constant time. | Implement / Core |
| [Intervals](/technical-foundations/coding-and-problem-solving/intervals/) | Merging, scheduling, and querying ranges on a line. | Implement / Core |
| [Linked lists](/technical-foundations/coding-and-problem-solving/linked-lists/) | Manipulating nodes and pointers without losing the rest of the list. | Implement / Core |
| [Stacks and queues](/technical-foundations/coding-and-problem-solving/stacks-and-queues/) | Using last-in-first-out and first-in-first-out order to process nested and sequential work. | Implement / Core |
| [Monotonic structures](/technical-foundations/coding-and-problem-solving/monotonic-structures/) | Keeping a stack or deque in sorted order to answer “next greater” and window-extreme questions. | Implement / Core |
| [Binary search](/technical-foundations/coding-and-problem-solving/binary-search/) | Halving a search space, in sorted data or on the answer itself. | Implement / Core |
| [Sorting and selection](/technical-foundations/coding-and-problem-solving/sorting-and-selection/) | Ordering data, and finding the k-th item without sorting everything. | Implement / Core |
| [Trees and BSTs](/technical-foundations/coding-and-problem-solving/trees-and-bsts/) | Traversing, building, and querying hierarchical structures. | Implement / Core |
| [Heaps](/technical-foundations/coding-and-problem-solving/heaps/) | Repeatedly getting the smallest or largest item from a changing collection. | Implement / Core |
| [Graphs](/technical-foundations/coding-and-problem-solving/graphs/) | Modeling relationships as nodes and edges, and choosing a representation. | Apply / Core |
| [BFS and DFS](/technical-foundations/coding-and-problem-solving/bfs-and-dfs/) | Exploring graphs, grids, and state spaces systematically. | Implement / Core |
| [Topological sorting](/technical-foundations/coding-and-problem-solving/topological-sorting/) | Ordering tasks that depend on each other. | Apply / Core |
| [Union-find](/technical-foundations/coding-and-problem-solving/union-find/) | Tracking which items belong to the same group as groups merge. | Implement / Core |
| [Shortest paths](/technical-foundations/coding-and-problem-solving/shortest-paths/) | Finding minimum-cost routes in weighted graphs. | Apply / Core |
| [Recursion](/technical-foundations/coding-and-problem-solving/recursion/) | Solving a problem by solving smaller instances of itself. | Implement / Core |
| [Backtracking](/technical-foundations/coding-and-problem-solving/backtracking/) | Exploring choices, undoing them, and pruning branches that cannot work. | Implement / Core |
| [Greedy algorithms](/technical-foundations/coding-and-problem-solving/greedy-algorithms/) | Making the locally best choice, and proving that it is also globally best. | Defend / Core |
| [Dynamic programming](/technical-foundations/coding-and-problem-solving/dynamic-programming/) | Solving overlapping subproblems once and reusing the results. | Implement / Core |
| [Tries](/technical-foundations/coding-and-problem-solving/tries/) | Storing strings by shared prefixes for fast prefix queries. | Implement / Role-dependent |
| [Bit manipulation](/technical-foundations/coding-and-problem-solving/bit-manipulation/) | Working with the binary representation of numbers. | Apply / Role-dependent |
| [Testing](/technical-foundations/coding-and-problem-solving/testing/) | Checking your own solution before anyone else does. | Implement / Core |
| [Explaining solutions](/technical-foundations/coding-and-problem-solving/explaining-solutions/) | Communicating your reasoning clearly while you solve. | Defend / Core |
| [Timed practice](/technical-foundations/coding-and-problem-solving/timed-practice/) | Building speed and composure under realistic time limits. | Apply / Core |

## Suggested route

Start with complexity analysis and correctness, then arrays, strings, hashing, two pointers, sliding windows, and prefix sums. Continue with linked lists, stacks, queues, binary search, sorting, and trees. Add heaps and graphs, then BFS, DFS, topological sorting, union-find, and shortest paths. Finish with recursion, backtracking, greedy algorithms, and dynamic programming, and use tries and bit manipulation as role-dependent additions. Practice testing, explaining your solutions, and timed practice throughout, not only at the end.

## Track self-assessment

- **Conceptual understanding:** Explain each structure and algorithm, its cost, and when it applies.
- **Hands-on ability:** Solve unseen problems in each family within a time limit, with tested code and stated complexity.
- **Experience evidence:** Keep a log of problems with dates, patterns, and the cause of each failure. Label practice problems separately from production experience.

## Books for deeper study

Choose one main text and use the others for gaps; these are sustained learning resources rather than extra requirements for each topic.

| Book | Best use | Access |
|---|---|---|
| [Algorithms, 4th edition — Robert Sedgewick and Kevin Wayne](https://algs4.cs.princeton.edu/home/) | A practical first text for sorting, searching, graphs, strings, and analysis, with Java implementations and visual examples. | Book is paid; substantial companion explanations and code are free. |
| [Algorithms — Jeff Erickson](https://jeffe.cs.illinois.edu/teaching/algorithms/) | Develop proofs, recurrences, backtracking, greedy arguments, dynamic programming, and graph reasoning after basic data structures. | Free author-provided text and chapters. |
| [Open Data Structures — Pat Morin](https://opendatastructures.org/) | Understand why list, hash table, heap, tree, and graph implementations achieve their bounds; choose the Java, C++, or pseudocode version. | Free online. |
| [Competitive Programmer’s Handbook — Antti Laaksonen](https://cses.fi/book/book.pdf) | A concise second pass through algorithm patterns and analysis, with C++ examples; advanced contest topics are optional. | Free author-provided PDF. |
| [Introduction to Algorithms — Cormen, Leiserson, Rivest, and Stein](https://mitpress.mit.edu/9780262046305/introduction-to-algorithms/) | A rigorous reference for correctness and asymptotic analysis; select relevant chapters after building intuition. | Paid book; check library access. |

## Overarching courses and practice

- [MIT 6.006: Introduction to Algorithms](https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/) — Free lectures, notes, assignments, and solutions; follow the data-structures, graphs, and dynamic-programming sequence for a structured course.
- [Princeton Algorithms companion](https://algs4.cs.princeton.edu/home/) — Free topic explanations, visualizations, source code, and exercises paired with the Sedgewick/Wayne book.
- [USACO Guide](https://usaco.guide/) — Free explanations and progressively harder exercises. Begin with Bronze/Silver fundamentals; contest-specific advanced topics are optional.
- [NeetCode roadmap](https://neetcode.io/roadmap) — A pattern-organized practice menu with free video walkthroughs; some courses and features are paid. Re-solve without the walkthrough to measure learning.
- [CSES Problem Set](https://cses.fi/problemset/) — Free mixed-topic problems for deliberate and timed practice; an account is needed to submit.

