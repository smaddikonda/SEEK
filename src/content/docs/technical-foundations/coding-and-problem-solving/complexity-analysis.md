---
title: "Complexity analysis"
description: "Concepts, resources, and practice for complexity analysis."
sidebar:
  order: 1
---

## Definition

Complexity analysis describes how an algorithm’s time and memory use grow as the input grows. Big-O notation gives an upper bound on that growth and ignores constant factors, so O(n) and O(n log n) describe shapes of growth rather than exact running times. Big-Theta describes a tight bound, and Big-Omega a lower bound.

You usually state complexity for the worst case, and sometimes for the average case or an amortized cost. Amortized analysis spreads an occasional expensive operation over many cheap ones, as with appending to a dynamic array. Count what the algorithm does in terms of its inputs: the length of an array, the number of nodes and edges in a graph, or the size of an alphabet. Say which variables you use.

Space complexity includes auxiliary memory such as hash tables, recursion stacks, and output buffers. Recursive code uses stack space proportional to its depth, which matters for deep recursion. In practice, constants, cache behavior, and input limits also matter, so use complexity to compare approaches and to decide whether a solution can fit the stated limits.

## Why it matters

Choosing between approaches, predicting whether a solution will pass the input limits, and explaining a solution’s cost in an interview.

## What to know

- [ ] Big-O, Big-Theta, and Big-Omega, and what each bound says
- [ ] Worst-case, average-case, and amortized cost
- [ ] Common growth rates: constant, logarithmic, linear, linearithmic, quadratic, exponential
- [ ] Analyzing loops, nested loops, and divide-and-conquer recurrences
- [ ] Space complexity, including recursion depth and auxiliary structures
- [ ] Reading input limits to infer the target complexity
- [ ] Typical costs of standard library operations in your language

## Depth and priority

**Depth:** Apply. **Priority:** Core for this track. **Prerequisites:** Basic programming.

## Learn

Choose a route through these resources; this is a menu, not a requirement to complete every item. Begin with an explanation, watch the two contrasting examples, then use the written material to close checklist gaps.

- **Video · NeetCode:** [Contains Duplicate](https://www.youtube.com/watch?v=3OamzN90kPg) — Watch the derivation and trace before the implementation; pause to explain the invariant and complexity yourself.
- **Video · NeetCode:** [Kth Largest Element in an Array](https://www.youtube.com/watch?v=XEmy13g1Qxc) — Watch the derivation and trace before the implementation; pause to explain the invariant and complexity yourself.
- **Read · tutorial:** [USACO Guide: Time Complexity](https://usaco.guide/bronze/time-comp/) — Translate input limits into feasible growth rates and account for nested loops.
- **Read · tutorial:** [Open Data Structures: ArrayStack](https://opendatastructures.org/ods-python/2_1_ArrayStack_Fast_Stack_O.html) — Read the resize analysis to distinguish amortized append from worst-case append.
- **Worked tutorial · NeetCode:** [Sort an Array](https://neetcode.io/solutions/sort-an-array) — Compare the illustrated approaches and complexity, then reconstruct the solution without the code. Some practice features may require an account.
- **Worked tutorial · NeetCode:** [Merge K Sorted Lists](https://neetcode.io/solutions/merge-k-sorted-lists) — Compare the illustrated approaches and complexity, then reconstruct the solution without the code. Some practice features may require an account.
- **Primary:** [Algorithms, 4th ed. (Sedgewick and Wayne) — 1.4 Analysis of Algorithms](https://algs4.cs.princeton.edu/14analysis/) — Learn to measure and describe growth rates, and to relate them to running time. <a class="resource-details" href="/start-here/resource-catalog/#algs4-analysis" aria-label="Resource details for Algorithms, 4th ed. (Sedgewick and Wayne) — 1.4 Analysis of Algorithms">Resource details</a>
- **Complementary:** [Big-O Cheat Sheet](https://www.bigocheatsheet.com/) — Look up the usual costs of common data structures and sorting algorithms. <a class="resource-details" href="/start-here/resource-catalog/#big-o-cheatsheet" aria-label="Resource details for Big-O Cheat Sheet">Resource details</a>

## Practice

- State the time and space complexity of three of your own solutions, naming every variable.
- Given an input limit such as n up to 100,000, list the complexities that fit and the ones that do not.

**13 problems on LeetCode**, grouped by difficulty. Each link opens in a new tab.

**Easy (7)**

- <a href="https://leetcode.com/problems/sqrtx/" target="_blank" rel="noopener noreferrer">69. Sqrt(x)</a>
- <a href="https://leetcode.com/problems/climbing-stairs/" target="_blank" rel="noopener noreferrer">70. Climbing Stairs</a>
- <a href="https://leetcode.com/problems/fibonacci-number/" target="_blank" rel="noopener noreferrer">509. Fibonacci Number</a>
- <a href="https://leetcode.com/problems/happy-number/" target="_blank" rel="noopener noreferrer">202. Happy Number</a>
- <a href="https://leetcode.com/problems/majority-element/" target="_blank" rel="noopener noreferrer">169. Majority Element</a>
- <a href="https://leetcode.com/problems/merge-sorted-array/" target="_blank" rel="noopener noreferrer">88. Merge Sorted Array</a>
- <a href="https://leetcode.com/problems/remove-duplicates-from-sorted-array/" target="_blank" rel="noopener noreferrer">26. Remove Duplicates from Sorted Array</a>

**Medium (4)**

- <a href="https://leetcode.com/problems/powx-n/" target="_blank" rel="noopener noreferrer">50. Pow(x, n)</a>
- <a href="https://leetcode.com/problems/count-primes/" target="_blank" rel="noopener noreferrer">204. Count Primes</a>
- <a href="https://leetcode.com/problems/find-the-duplicate-number/" target="_blank" rel="noopener noreferrer">287. Find the Duplicate Number</a>
- <a href="https://leetcode.com/problems/ugly-number-ii/" target="_blank" rel="noopener noreferrer">264. Ugly Number II</a>

**Hard (2)**

- <a href="https://leetcode.com/problems/first-missing-positive/" target="_blank" rel="noopener noreferrer">41. First Missing Positive</a>
- <a href="https://leetcode.com/problems/median-of-two-sorted-arrays/" target="_blank" rel="noopener noreferrer">4. Median of Two Sorted Arrays</a>

## Readiness check

Given an unfamiliar solution, derive its time and space complexity, justify each term, and say whether it fits a stated input limit.

## Related topics

[Correctness and invariants](/technical-foundations/coding-and-problem-solving/correctness-and-invariants/) · [Binary search](/technical-foundations/coding-and-problem-solving/binary-search/) · [Dynamic programming](/technical-foundations/coding-and-problem-solving/dynamic-programming/)

[Back to Coding and problem solving](/technical-foundations/coding-and-problem-solving/)

_Resources reviewed: December 12, 2026._

