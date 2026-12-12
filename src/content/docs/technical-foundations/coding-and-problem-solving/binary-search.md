---
title: "Binary search"
description: "Concepts, resources, and practice for binary search."
sidebar:
  order: 12
---

## Definition

Binary search finds a target in sorted data by comparing with the middle element and discarding half of the range, so it takes logarithmic time. The idea is wider than lookup: it applies whenever a yes-or-no test on a candidate is monotonic, meaning that once it becomes true it stays true. Then you can search for the boundary between false and true.

The standard approach is to maintain an invariant on a range, for example that the first true value lies in the half-open range [lo, hi). Compute the middle as lo + (hi - lo) / 2 to avoid overflow, test it, and move one end to the middle or past it so the range always shrinks. Decide in advance whether you want the first true value or the last false value, because mixing conventions causes infinite loops and off-by-one errors.

There are three common forms. Searching a sorted array for a value or an insertion point. Searching a rotated or partially ordered array by deciding which half is sorted. Searching on the answer, such as the smallest speed, capacity, or distance that satisfies a feasibility check, where the sorted structure is the range of possible answers.

Language libraries provide lower-bound and upper-bound functions that return insertion points; learn them for your language.

## Why it matters

Logarithmic search appears in direct lookups and in optimization problems that ask for a minimum or maximum value.

## What to know

- [ ] Search ranges and the loop invariant
- [ ] Lower bound and upper bound, and insertion points
- [ ] Overflow-safe midpoint
- [ ] Rotated and partially sorted arrays
- [ ] Searching on the answer with a feasibility check
- [ ] Monotonic predicates and finding the first true value
- [ ] Floating-point binary search and termination
- [ ] Library routines for binary search

## Depth and priority

**Depth:** Implement. **Priority:** Core for this track. **Prerequisites:** Correctness and invariants.

## Learn

Choose a route through these resources; this is a menu, not a requirement to complete every item. Begin with an explanation, watch the two contrasting examples, then use the written material to close checklist gaps.

- **Video · NeetCode:** [Binary Search](https://www.youtube.com/watch?v=s4DPM8ct1pI) — Watch the derivation and trace before the implementation; pause to explain the invariant and complexity yourself.
- **Video · NeetCode:** [Koko Eating Bananas](https://www.youtube.com/watch?v=U2SozAs9RzA) — Watch the derivation and trace before the implementation; pause to explain the invariant and complexity yourself.
- **Read · tutorial:** [Python bisect: Bisection Algorithm](https://docs.python.org/3/library/bisect.html) — Study left/right insertion points and the distinction between searching and inserting.
- **Read · tutorial:** [Google Research: Nearly All Binary Searches and Mergesorts are Broken](https://research.google/blog/extra-extra-read-all-about-it-nearly-all-binary-searches-and-mergesorts-are-broken/) — See how an overflowing midpoint invalidates a seemingly correct search.
- **Worked tutorial · NeetCode:** [Search in Rotated Sorted Array](https://neetcode.io/solutions/search-in-rotated-sorted-array) — Compare the illustrated approaches and complexity, then reconstruct the solution without the code. Some practice features may require an account.
- **Worked tutorial · NeetCode:** [Find First and Last Position of Element in Sorted Array](https://neetcode.io/solutions/find-first-and-last-position-of-element-in-sorted-array) — Compare the illustrated approaches and complexity, then reconstruct the solution without the code. Some practice features may require an account.
- **Primary:** [Binary Search — cp-algorithms](https://cp-algorithms.com/num_methods/binary_search.html) — Study binary search on arrays and on monotonic functions. <a class="resource-details" href="/start-here/resource-catalog/#cp-binary-search" aria-label="Resource details for Binary Search — cp-algorithms">Resource details</a>
- **Complementary:** [USACO Guide — Binary Search](https://usaco.guide/silver/binary-search/) — Practice binary searching on the answer with worked examples. <a class="resource-details" href="/start-here/resource-catalog/#usaco-binary-search" aria-label="Resource details for USACO Guide — Binary Search">Resource details</a>

## Practice

- Write a lower-bound function with a half-open range, and state its invariant.
- Convert a minimization problem into a feasibility check and identify why it is monotonic.

**25 problems on LeetCode**, grouped by difficulty. Each link opens in a new tab.

**Easy (5)**

- <a href="https://leetcode.com/problems/binary-search/" target="_blank" rel="noopener noreferrer">704. Binary Search</a>
- <a href="https://leetcode.com/problems/search-insert-position/" target="_blank" rel="noopener noreferrer">35. Search Insert Position</a>
- <a href="https://leetcode.com/problems/sqrtx/" target="_blank" rel="noopener noreferrer">69. Sqrt(x)</a>
- <a href="https://leetcode.com/problems/first-bad-version/" target="_blank" rel="noopener noreferrer">278. First Bad Version</a>
- <a href="https://leetcode.com/problems/guess-number-higher-or-lower/" target="_blank" rel="noopener noreferrer">374. Guess Number Higher or Lower</a>

**Medium (17)**

- <a href="https://leetcode.com/problems/peak-index-in-a-mountain-array/" target="_blank" rel="noopener noreferrer">852. Peak Index in a Mountain Array</a>
- <a href="https://leetcode.com/problems/single-element-in-a-sorted-array/" target="_blank" rel="noopener noreferrer">540. Single Element in a Sorted Array</a>
- <a href="https://leetcode.com/problems/search-a-2d-matrix/" target="_blank" rel="noopener noreferrer">74. Search a 2D Matrix</a>
- <a href="https://leetcode.com/problems/find-first-and-last-position-of-element-in-sorted-array/" target="_blank" rel="noopener noreferrer">34. Find First and Last Position of Element in Sorted Array</a>
- <a href="https://leetcode.com/problems/find-minimum-in-rotated-sorted-array/" target="_blank" rel="noopener noreferrer">153. Find Minimum in Rotated Sorted Array</a>
- <a href="https://leetcode.com/problems/search-in-rotated-sorted-array/" target="_blank" rel="noopener noreferrer">33. Search in Rotated Sorted Array</a>
- <a href="https://leetcode.com/problems/search-in-rotated-sorted-array-ii/" target="_blank" rel="noopener noreferrer">81. Search in Rotated Sorted Array II</a>
- <a href="https://leetcode.com/problems/find-peak-element/" target="_blank" rel="noopener noreferrer">162. Find Peak Element</a>
- <a href="https://leetcode.com/problems/koko-eating-bananas/" target="_blank" rel="noopener noreferrer">875. Koko Eating Bananas</a>
- <a href="https://leetcode.com/problems/capacity-to-ship-packages-within-d-days/" target="_blank" rel="noopener noreferrer">1011. Capacity To Ship Packages Within D Days</a>
- <a href="https://leetcode.com/problems/minimum-number-of-days-to-make-m-bouquets/" target="_blank" rel="noopener noreferrer">1482. Minimum Number of Days to Make m Bouquets</a>
- <a href="https://leetcode.com/problems/successful-pairs-of-spells-and-potions/" target="_blank" rel="noopener noreferrer">2300. Successful Pairs of Spells and Potions</a>
- <a href="https://leetcode.com/problems/magnetic-force-between-two-balls/" target="_blank" rel="noopener noreferrer">1552. Magnetic Force Between Two Balls</a>
- <a href="https://leetcode.com/problems/find-k-closest-elements/" target="_blank" rel="noopener noreferrer">658. Find K Closest Elements</a>
- <a href="https://leetcode.com/problems/time-based-key-value-store/" target="_blank" rel="noopener noreferrer">981. Time Based Key-Value Store</a>
- <a href="https://leetcode.com/problems/search-a-2d-matrix-ii/" target="_blank" rel="noopener noreferrer">240. Search a 2D Matrix II</a>
- <a href="https://leetcode.com/problems/kth-smallest-element-in-a-sorted-matrix/" target="_blank" rel="noopener noreferrer">378. Kth Smallest Element in a Sorted Matrix</a>

**Hard (3)**

- <a href="https://leetcode.com/problems/split-array-largest-sum/" target="_blank" rel="noopener noreferrer">410. Split Array Largest Sum</a>
- <a href="https://leetcode.com/problems/median-of-two-sorted-arrays/" target="_blank" rel="noopener noreferrer">4. Median of Two Sorted Arrays</a>
- <a href="https://leetcode.com/problems/find-k-th-smallest-pair-distance/" target="_blank" rel="noopener noreferrer">719. Find K-th Smallest Pair Distance</a>

## Readiness check

Implement binary search for the first true value without an infinite loop, and convert an optimization problem into a feasibility check.

## Related topics

[Correctness and invariants](/technical-foundations/coding-and-problem-solving/correctness-and-invariants/) · [Sorting and selection](/technical-foundations/coding-and-problem-solving/sorting-and-selection/) · [Dynamic programming](/technical-foundations/coding-and-problem-solving/dynamic-programming/)

[Back to Coding and problem solving](/technical-foundations/coding-and-problem-solving/)

_Resources reviewed: December 12, 2026._

