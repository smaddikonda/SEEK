---
title: "Two pointers"
description: "Concepts, resources, and practice for two pointers."
sidebar:
  order: 5
---

## Definition

The two-pointer technique keeps two indices into a sequence and moves them according to a rule, replacing a nested loop with a single pass. It appears in three common forms. Opposite ends: one pointer starts at each end and they move toward each other, as in checking a palindrome or finding a pair in a sorted array. Same direction: a fast pointer scans and a slow pointer marks where the next result goes, as in removing duplicates in place. Two sequences: one pointer per input, as in merging sorted arrays.

The technique works because of an ordering or a monotonic property that tells you which pointer to move. In a sorted array, if the sum is too large, moving the right pointer left is the only move that can reduce it, so you can discard whole groups of pairs without checking them. State that argument; it is the proof of correctness.

Sorting the input first often makes the technique available, at a cost of O(n log n). Three-sum, for example, sorts and then fixes one element while two pointers search the rest. Watch for duplicates and for pointers crossing, and define clearly whether ranges include their endpoints.

## Why it matters

It cuts quadratic scans to linear time and many in-place rewrites to constant space.

## What to know

- [ ] Opposite-end, same-direction, and two-sequence variants
- [ ] The monotonic argument that justifies moving a pointer
- [ ] Sorting first to enable the technique
- [ ] Skipping duplicates in pair, triple, and quadruple sums
- [ ] In-place read/write pointers
- [ ] Fast and slow pointers on arrays and linked lists
- [ ] Loop conditions: when pointers meet, cross, or reach the end

## Depth and priority

**Depth:** Implement. **Priority:** Core for this track. **Prerequisites:** Arrays and strings.

## Learn

Choose a route through these resources; this is a menu, not a requirement to complete every item. Begin with an explanation, watch the two contrasting examples, then use the written material to close checklist gaps.

- **Video · NeetCode:** [Two Sum II Input Array Is Sorted](https://www.youtube.com/watch?v=cQ1Oz4ckceM) — Watch the derivation and trace before the implementation; pause to explain the invariant and complexity yourself.
- **Video · NeetCode:** [Container With Most Water](https://www.youtube.com/watch?v=UuiTKBwPgAo) — Watch the derivation and trace before the implementation; pause to explain the invariant and complexity yourself.
- **Read · tutorial:** [Princeton: Analysis of Algorithms](https://algs4.cs.princeton.edu/14analysis/) — Read the 3-sum discussion to compare brute force, sorting, and pointer-based improvements.
- **Read · tutorial:** [Python: itertools.pairwise](https://docs.python.org/3/library/itertools.html#itertools.pairwise) — Contrast fixed adjacent pairs with a two-pointer window whose bounds move independently.
- **Worked tutorial · NeetCode:** [3Sum](https://neetcode.io/solutions/3sum) — Compare the illustrated approaches and complexity, then reconstruct the solution without the code. Some practice features may require an account.
- **Worked tutorial · NeetCode:** [Remove Duplicates From Sorted Array](https://neetcode.io/solutions/remove-duplicates-from-sorted-array) — Compare the illustrated approaches and complexity, then reconstruct the solution without the code. Some practice features may require an account.
- **Primary:** [USACO Guide — Two Pointers](https://usaco.guide/silver/two-pointers/) — Work through the explanation and examples of the technique. <a class="resource-details" href="/start-here/resource-catalog/#usaco-two-pointers" aria-label="Resource details for USACO Guide — Two Pointers">Resource details</a>
- **Reference implementation · NeetCode:** [Two Sum II Input Array Is Sorted in Python](https://github.com/neetcode-gh/leetcode/blob/main/python/0167-two-sum-ii-input-array-is-sorted.py) — Trace variable updates on empty/minimal and adversarial inputs; justify each boundary rather than copying the implementation.

## Practice

- Explain in one sentence why moving the left pointer cannot skip the answer in a sorted pair-sum problem.
- Rewrite a nested-loop solution to pairs with a target sum using two pointers.

**21 problems on LeetCode**, grouped by difficulty. Each link opens in a new tab.

**Easy (9)**

- <a href="https://leetcode.com/problems/valid-palindrome/" target="_blank" rel="noopener noreferrer">125. Valid Palindrome</a>
- <a href="https://leetcode.com/problems/valid-palindrome-ii/" target="_blank" rel="noopener noreferrer">680. Valid Palindrome II</a>
- <a href="https://leetcode.com/problems/reverse-string/" target="_blank" rel="noopener noreferrer">344. Reverse String</a>
- <a href="https://leetcode.com/problems/merge-sorted-array/" target="_blank" rel="noopener noreferrer">88. Merge Sorted Array</a>
- <a href="https://leetcode.com/problems/move-zeroes/" target="_blank" rel="noopener noreferrer">283. Move Zeroes</a>
- <a href="https://leetcode.com/problems/remove-duplicates-from-sorted-array/" target="_blank" rel="noopener noreferrer">26. Remove Duplicates from Sorted Array</a>
- <a href="https://leetcode.com/problems/remove-element/" target="_blank" rel="noopener noreferrer">27. Remove Element</a>
- <a href="https://leetcode.com/problems/squares-of-a-sorted-array/" target="_blank" rel="noopener noreferrer">977. Squares of a Sorted Array</a>
- <a href="https://leetcode.com/problems/backspace-string-compare/" target="_blank" rel="noopener noreferrer">844. Backspace String Compare</a>

**Medium (10)**

- <a href="https://leetcode.com/problems/two-sum-ii-input-array-is-sorted/" target="_blank" rel="noopener noreferrer">167. Two Sum II - Input Array Is Sorted</a>
- <a href="https://leetcode.com/problems/sort-colors/" target="_blank" rel="noopener noreferrer">75. Sort Colors</a>
- <a href="https://leetcode.com/problems/boats-to-save-people/" target="_blank" rel="noopener noreferrer">881. Boats to Save People</a>
- <a href="https://leetcode.com/problems/3sum/" target="_blank" rel="noopener noreferrer">15. 3Sum</a>
- <a href="https://leetcode.com/problems/3sum-closest/" target="_blank" rel="noopener noreferrer">16. 3Sum Closest</a>
- <a href="https://leetcode.com/problems/container-with-most-water/" target="_blank" rel="noopener noreferrer">11. Container With Most Water</a>
- <a href="https://leetcode.com/problems/4sum/" target="_blank" rel="noopener noreferrer">18. 4Sum</a>
- <a href="https://leetcode.com/problems/remove-duplicates-from-sorted-array-ii/" target="_blank" rel="noopener noreferrer">80. Remove Duplicates from Sorted Array II</a>
- <a href="https://leetcode.com/problems/partition-labels/" target="_blank" rel="noopener noreferrer">763. Partition Labels</a>
- <a href="https://leetcode.com/problems/linked-list-cycle-ii/" target="_blank" rel="noopener noreferrer">142. Linked List Cycle II</a>

**Hard (2)**

- <a href="https://leetcode.com/problems/trapping-rain-water/" target="_blank" rel="noopener noreferrer">42. Trapping Rain Water</a>
- <a href="https://leetcode.com/problems/minimum-window-substring/" target="_blank" rel="noopener noreferrer">76. Minimum Window Substring</a>

## Readiness check

For a new problem, identify whether two pointers apply, state the rule for moving each pointer, and prove why no candidate is skipped.

## Related topics

[Sliding windows](/technical-foundations/coding-and-problem-solving/sliding-windows/) · [Binary search](/technical-foundations/coding-and-problem-solving/binary-search/) · [Sorting and selection](/technical-foundations/coding-and-problem-solving/sorting-and-selection/)

[Back to Coding and problem solving](/technical-foundations/coding-and-problem-solving/)

_Resources reviewed: December 12, 2026._

