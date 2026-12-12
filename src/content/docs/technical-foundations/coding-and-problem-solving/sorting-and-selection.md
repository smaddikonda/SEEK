---
title: "Sorting and selection"
description: "Concepts, resources, and practice for sorting and selection."
sidebar:
  order: 13
---

## Definition

Sorting arranges elements in order so later steps can use that order. Comparison sorts such as merge sort, heap sort, and quicksort take O(n log n) time in the typical or worst case, and no comparison sort can do better in general. Merge sort is stable and uses extra memory. Quicksort is usually fast and in place, but a poor pivot choice degrades it to quadratic time. Simple sorts such as insertion sort are fast on small or nearly sorted inputs.

When keys are integers in a small range, non-comparison sorts such as counting sort and radix sort run in linear time. Stability, which keeps equal elements in their original order, matters when you sort by several keys in turn. Library sorts, such as Timsort in Python and for objects in Java, are stable and highly tuned, so you usually call them with a key or a comparator.

Selection problems ask for the k-th smallest element or the top k without full sorting. Quickselect partitions around a pivot and recurses into one side, with linear average time. A heap of size k gives O(n log k). Counting and bucket approaches work when values are bounded.

Many problems become easier after sorting, such as pairing, merging intervals, or detecting duplicates. State the cost of the sort, and whether you are allowed to modify the input.

## Why it matters

Sorting is the first step of many solutions, and you should know when to sort and when a cheaper selection suffices.

## What to know

- [ ] Merge sort, quicksort, heap sort, and insertion sort, with their costs
- [ ] Stability and why it matters
- [ ] Counting sort, radix sort, and bucket sort
- [ ] Quickselect and the heap-based top-k approach
- [ ] Custom comparators and sort keys
- [ ] The Dutch national flag partition
- [ ] The O(n log n) bound for comparison sorts
- [ ] Sorting costs in your language’s library

## Depth and priority

**Depth:** Implement. **Priority:** Core for this track. **Prerequisites:** Complexity analysis.

## Learn

Choose a route through these resources; this is a menu, not a requirement to complete every item. Begin with an explanation, watch the two contrasting examples, then use the written material to close checklist gaps.

- **Video · NeetCode:** [Sort an Array](https://www.youtube.com/watch?v=MsYZSinhuFo) — Watch the derivation and trace before the implementation; pause to explain the invariant and complexity yourself.
- **Video · NeetCode:** [Kth Largest Element in an Array](https://www.youtube.com/watch?v=XEmy13g1Qxc) — Watch the derivation and trace before the implementation; pause to explain the invariant and complexity yourself.
- **Read · tutorial:** [Princeton: Quicksort](https://algs4.cs.princeton.edu/23quicksort/) — Focus on partition invariants, duplicates, and selection; compare expected and worst-case cost.
- **Read · tutorial:** [Python: Sorting HOW TO](https://docs.python.org/3/howto/sorting.html) — Read stability, key functions, tuple keys, and in-place versus copied output.
- **Worked tutorial · NeetCode:** [Sort Colors](https://neetcode.io/solutions/sort-colors) — Compare the illustrated approaches and complexity, then reconstruct the solution without the code. Some practice features may require an account.
- **Worked tutorial · NeetCode:** [Merge K Sorted Lists](https://neetcode.io/solutions/merge-k-sorted-lists) — Compare the illustrated approaches and complexity, then reconstruct the solution without the code. Some practice features may require an account.
- **Primary:** [Algorithms, 4th ed. (Sedgewick and Wayne) — 2.2 Mergesort](https://algs4.cs.princeton.edu/22mergesort/) — Study mergesort and its analysis, including stability and the sorting lower bound. <a class="resource-details" href="/start-here/resource-catalog/#algs4-mergesort" aria-label="Resource details for Algorithms, 4th ed. (Sedgewick and Wayne) — 2.2 Mergesort">Resource details</a>
- **Complementary:** [USACO Guide — Custom Comparators and Coordinate Compression](https://usaco.guide/silver/sorting-custom/) — Practice sorting with custom comparators. <a class="resource-details" href="/start-here/resource-catalog/#usaco-sorting-custom" aria-label="Resource details for USACO Guide — Custom Comparators and Coordinate Compression">Resource details</a>

## Practice

- Implement quickselect and explain how a random pivot avoids the worst case.
- Sort records by two keys in two passes using a stable sort, and explain why the order of passes matters.

**19 problems on LeetCode**, grouped by difficulty. Each link opens in a new tab.

**Easy (2)**

- <a href="https://leetcode.com/problems/merge-sorted-array/" target="_blank" rel="noopener noreferrer">88. Merge Sorted Array</a>
- <a href="https://leetcode.com/problems/relative-sort-array/" target="_blank" rel="noopener noreferrer">1122. Relative Sort Array</a>

**Medium (15)**

- <a href="https://leetcode.com/problems/sort-an-array/" target="_blank" rel="noopener noreferrer">912. Sort an Array</a>
- <a href="https://leetcode.com/problems/sort-colors/" target="_blank" rel="noopener noreferrer">75. Sort Colors</a>
- <a href="https://leetcode.com/problems/sort-characters-by-frequency/" target="_blank" rel="noopener noreferrer">451. Sort Characters By Frequency</a>
- <a href="https://leetcode.com/problems/h-index/" target="_blank" rel="noopener noreferrer">274. H-Index</a>
- <a href="https://leetcode.com/problems/largest-number/" target="_blank" rel="noopener noreferrer">179. Largest Number</a>
- <a href="https://leetcode.com/problems/top-k-frequent-elements/" target="_blank" rel="noopener noreferrer">347. Top K Frequent Elements</a>
- <a href="https://leetcode.com/problems/k-closest-points-to-origin/" target="_blank" rel="noopener noreferrer">973. K Closest Points to Origin</a>
- <a href="https://leetcode.com/problems/kth-largest-element-in-an-array/" target="_blank" rel="noopener noreferrer">215. Kth Largest Element in an Array</a>
- <a href="https://leetcode.com/problems/merge-intervals/" target="_blank" rel="noopener noreferrer">56. Merge Intervals</a>
- <a href="https://leetcode.com/problems/sort-list/" target="_blank" rel="noopener noreferrer">148. Sort List</a>
- <a href="https://leetcode.com/problems/reorder-data-in-log-files/" target="_blank" rel="noopener noreferrer">937. Reorder Data in Log Files</a>
- <a href="https://leetcode.com/problems/wiggle-sort-ii/" target="_blank" rel="noopener noreferrer">324. Wiggle Sort II</a>
- <a href="https://leetcode.com/problems/find-k-closest-elements/" target="_blank" rel="noopener noreferrer">658. Find K Closest Elements</a>
- <a href="https://leetcode.com/problems/insertion-sort-list/" target="_blank" rel="noopener noreferrer">147. Insertion Sort List</a>
- <a href="https://leetcode.com/problems/maximum-gap/" target="_blank" rel="noopener noreferrer">164. Maximum Gap</a>

**Hard (2)**

- <a href="https://leetcode.com/problems/count-of-smaller-numbers-after-self/" target="_blank" rel="noopener noreferrer">315. Count of Smaller Numbers After Self</a>
- <a href="https://leetcode.com/problems/reverse-pairs/" target="_blank" rel="noopener noreferrer">493. Reverse Pairs</a>

## Readiness check

Choose a sort or selection method for a new problem, justify its cost and stability, and implement quickselect or merge sort from memory.

## Related topics

[Heaps](/technical-foundations/coding-and-problem-solving/heaps/) · [Two pointers](/technical-foundations/coding-and-problem-solving/two-pointers/) · [Intervals](/technical-foundations/coding-and-problem-solving/intervals/)

[Back to Coding and problem solving](/technical-foundations/coding-and-problem-solving/)

_Resources reviewed: December 12, 2026._

