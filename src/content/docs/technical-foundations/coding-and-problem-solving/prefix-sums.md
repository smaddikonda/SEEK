---
title: "Prefix sums"
description: "Concepts, resources, and practice for prefix sums."
sidebar:
  order: 7
---

## Definition

A prefix-sum array stores, at each index, the sum of all elements before it. The sum of any range then equals the difference between two prefix values, so after a linear precomputation each range-sum query takes constant time. The same idea extends to two dimensions, where a prefix table answers rectangle queries by inclusion and exclusion.

Prefix sums are also a way to think about subarrays. A subarray’s sum is the difference of two prefixes, so “find subarrays with sum k” becomes “find pairs of prefixes that differ by k”, and a hash map of previously seen prefix values counts them in one pass. The same approach handles sums divisible by k, using prefix values modulo k, and balanced counts by mapping elements to plus and minus one.

The difference array is the inverse tool. To add a value over many ranges, record the change at the start and the end, then take a prefix sum once to apply all updates. Use these when updates come first and queries come at the end. If the array changes between queries, a Fenwick tree or segment tree is the right structure.

## Why it matters

Range queries and subarray counting appear often, and prefix sums remove repeated work.

## What to know

- [ ] One-dimensional and two-dimensional prefix sums
- [ ] Range-sum queries from the difference of two prefixes
- [ ] Prefix sums with a hash map to count subarrays with a target sum
- [ ] Prefix sums modulo k and balanced-count mappings
- [ ] Difference arrays for batched range updates
- [ ] Overflow and the choice of integer type
- [ ] When to move to a Fenwick or segment tree

## Depth and priority

**Depth:** Implement. **Priority:** Core for this track. **Prerequisites:** Arrays and strings.

## Learn

Choose a route through these resources; this is a menu, not a requirement to complete every item. Begin with an explanation, watch the two contrasting examples, then use the written material to close checklist gaps.

- **Video · NeetCode:** [Range Sum Query - Immutable](https://www.youtube.com/watch?v=2pndAmo_sMA) — Watch the derivation and trace before the implementation; pause to explain the invariant and complexity yourself.
- **Video · NeetCode:** [Subarray Sum Equals K](https://www.youtube.com/watch?v=fFVZt-6sgyo) — Watch the derivation and trace before the implementation; pause to explain the invariant and complexity yourself.
- **Read · tutorial:** [USACO Guide: Prefix Sums](https://usaco.guide/silver/prefix-sums/) — Build one- and two-dimensional sums and get half-open range boundaries right.
- **Read · tutorial:** [USACO Guide: More on Prefix Sums](https://usaco.guide/silver/more-prefix-sums/) — Read difference arrays and frequency-based range reasoning.
- **Worked tutorial · NeetCode:** [Range Sum Query 2D Immutable](https://neetcode.io/solutions/range-sum-query-2d-immutable) — Compare the illustrated approaches and complexity, then reconstruct the solution without the code. Some practice features may require an account.
- **Worked tutorial · NeetCode:** [Product of Array Except Self](https://neetcode.io/solutions/product-of-array-except-self) — Compare the illustrated approaches and complexity, then reconstruct the solution without the code. Some practice features may require an account.
- **Reference implementation · NeetCode:** [Range Sum Query - Immutable in Python](https://github.com/neetcode-gh/leetcode/blob/main/python/0303-range-sum-query-immutable.py) — Trace variable updates on empty/minimal and adversarial inputs; justify each boundary rather than copying the implementation.
- **Reference implementation · NeetCode:** [Subarray Sum Equals K in Java](https://github.com/neetcode-gh/leetcode/blob/main/java/0560-subarray-sum-equals-k.java) — Compare ownership, integer, and collection behavior with the walkthrough; transfer the algorithm to your working language.

## Practice

- Explain why the hash map needs an initial entry for a prefix sum of zero.
- Use a difference array to apply a thousand range increments in linear time.

**19 problems on LeetCode**, grouped by difficulty. Each link opens in a new tab.

**Easy (4)**

- <a href="https://leetcode.com/problems/running-sum-of-1d-array/" target="_blank" rel="noopener noreferrer">1480. Running Sum of 1d Array</a>
- <a href="https://leetcode.com/problems/range-sum-query-immutable/" target="_blank" rel="noopener noreferrer">303. Range Sum Query - Immutable</a>
- <a href="https://leetcode.com/problems/find-pivot-index/" target="_blank" rel="noopener noreferrer">724. Find Pivot Index</a>
- <a href="https://leetcode.com/problems/minimum-value-to-get-positive-step-by-step-sum/" target="_blank" rel="noopener noreferrer">1413. Minimum Value to Get Positive Step by Step Sum</a>

**Medium (12)**

- <a href="https://leetcode.com/problems/range-sum-query-2d-immutable/" target="_blank" rel="noopener noreferrer">304. Range Sum Query 2D - Immutable</a>
- <a href="https://leetcode.com/problems/product-of-array-except-self/" target="_blank" rel="noopener noreferrer">238. Product of Array Except Self</a>
- <a href="https://leetcode.com/problems/subarray-sum-equals-k/" target="_blank" rel="noopener noreferrer">560. Subarray Sum Equals K</a>
- <a href="https://leetcode.com/problems/continuous-subarray-sum/" target="_blank" rel="noopener noreferrer">523. Continuous Subarray Sum</a>
- <a href="https://leetcode.com/problems/contiguous-array/" target="_blank" rel="noopener noreferrer">525. Contiguous Array</a>
- <a href="https://leetcode.com/problems/subarray-sums-divisible-by-k/" target="_blank" rel="noopener noreferrer">974. Subarray Sums Divisible by K</a>
- <a href="https://leetcode.com/problems/binary-subarrays-with-sum/" target="_blank" rel="noopener noreferrer">930. Binary Subarrays With Sum</a>
- <a href="https://leetcode.com/problems/count-number-of-nice-subarrays/" target="_blank" rel="noopener noreferrer">1248. Count Number of Nice Subarrays</a>
- <a href="https://leetcode.com/problems/make-sum-divisible-by-p/" target="_blank" rel="noopener noreferrer">1590. Make Sum Divisible by P</a>
- <a href="https://leetcode.com/problems/corporate-flight-bookings/" target="_blank" rel="noopener noreferrer">1109. Corporate Flight Bookings</a>
- <a href="https://leetcode.com/problems/car-pooling/" target="_blank" rel="noopener noreferrer">1094. Car Pooling</a>
- <a href="https://leetcode.com/problems/range-sum-query-mutable/" target="_blank" rel="noopener noreferrer">307. Range Sum Query - Mutable</a>

**Hard (3)**

- <a href="https://leetcode.com/problems/number-of-submatrices-that-sum-to-target/" target="_blank" rel="noopener noreferrer">1074. Number of Submatrices That Sum to Target</a>
- <a href="https://leetcode.com/problems/shortest-subarray-with-sum-at-least-k/" target="_blank" rel="noopener noreferrer">862. Shortest Subarray with Sum at Least K</a>
- <a href="https://leetcode.com/problems/maximum-sum-of-3-non-overlapping-subarrays/" target="_blank" rel="noopener noreferrer">689. Maximum Sum of 3 Non-Overlapping Subarrays</a>

## Readiness check

Convert a subarray-counting problem into a prefix-difference problem, and explain why the hash map must be updated after the lookup.

## Related topics

[Hashing](/technical-foundations/coding-and-problem-solving/hashing/) · [Sliding windows](/technical-foundations/coding-and-problem-solving/sliding-windows/) · [Arrays and strings](/technical-foundations/coding-and-problem-solving/arrays-and-strings/)

[Back to Coding and problem solving](/technical-foundations/coding-and-problem-solving/)

_Resources reviewed: December 12, 2026._

