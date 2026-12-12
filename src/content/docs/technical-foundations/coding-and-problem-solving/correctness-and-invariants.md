---
title: "Correctness and invariants"
description: "Concepts, resources, and practice for correctness and invariants."
sidebar:
  order: 2
---

## Definition

A solution is correct when it produces the right result for every valid input. Testing finds defects, but only reasoning shows that none remain. The most useful tool is the invariant: a statement that is true before a loop starts, remains true after each iteration, and, combined with the loop’s exit condition, implies the result you want.

To use an invariant, write down three things. Initialization: why it holds before the first iteration. Maintenance: why one iteration preserves it. Termination: what it tells you when the loop ends. In binary search, for example, the invariant may be that the answer, if it exists, lies within the current range. In the Dutch national flag partition, it is that regions of the array have a known content.

Recursive solutions use the same idea through induction: assume the recursive call is correct for smaller inputs and show the current step builds a correct answer from it. Pair the argument with a measure that decreases so you know the process ends.

The same habit helps with boundaries. Think about empty input, a single element, duplicates, extreme values, and whether ranges include or exclude their endpoints. Most off-by-one errors come from an invariant that was never stated.

## Why it matters

Writing loops that work the first time, debugging boundary errors, and convincing an interviewer that your solution is correct.

## What to know

- [ ] Loop invariants: initialization, maintenance, and termination
- [ ] Correctness of recursion through induction
- [ ] Progress measures that guarantee termination
- [ ] Inclusive versus exclusive bounds, and half-open ranges
- [ ] Edge cases: empty, single, duplicate, sorted, extreme values
- [ ] Preconditions, postconditions, and what a function promises
- [ ] Using small examples to test an invariant before coding

## Depth and priority

**Depth:** Defend. **Priority:** Core for this track. **Prerequisites:** Basic programming.

## Learn

Choose a route through these resources; this is a menu, not a requirement to complete every item. Begin with an explanation, watch the two contrasting examples, then use the written material to close checklist gaps.

- **Video · NeetCode:** [Binary Search](https://www.youtube.com/watch?v=s4DPM8ct1pI) — Watch the derivation and trace before the implementation; pause to explain the invariant and complexity yourself.
- **Video · NeetCode:** [Sort Colors](https://www.youtube.com/watch?v=4xbWSRZHqac) — Watch the derivation and trace before the implementation; pause to explain the invariant and complexity yourself.
- **Read · tutorial:** [Cornell: Loop Invariants](https://www.cs.cornell.edu/courses/cs2112/2012fa/lectures/lec20.html) — Practice initialization, preservation, postcondition, and termination on binary search.
- **Read · tutorial:** [Dafny: Loop Invariants](https://dafny.org/dafny/OnlineTutorial/guide) — Read the loop-invariant and termination sections; make preconditions and postconditions explicit.
- **Worked tutorial · NeetCode:** [Remove Duplicates From Sorted Array](https://neetcode.io/solutions/remove-duplicates-from-sorted-array) — Compare the illustrated approaches and complexity, then reconstruct the solution without the code. Some practice features may require an account.
- **Worked tutorial · NeetCode:** [Merge Two Sorted Lists](https://neetcode.io/solutions/merge-two-sorted-lists) — Compare the illustrated approaches and complexity, then reconstruct the solution without the code. Some practice features may require an account.
- **Primary:** [Loop invariant — Wikipedia](https://en.wikipedia.org/wiki/Loop_invariant) — Review the definition and a worked example of an invariant. <a class="resource-details" href="/start-here/resource-catalog/#loop-invariant" aria-label="Resource details for Loop invariant — Wikipedia">Resource details</a>
- **Complementary:** [Algorithms (Jeff Erickson) — Introduction](https://jeffe.cs.illinois.edu/teaching/algorithms/book/00-intro.pdf) — See how algorithms are specified and argued correct in a university text. <a class="resource-details" href="/start-here/resource-catalog/#jeffe-intro" aria-label="Resource details for Algorithms (Jeff Erickson) — Introduction">Resource details</a>

## Practice

- Write the invariant for a binary search and a two-pointer partition, then prove each of the three parts.
- Take a solution that fails on some input and find the invariant it violates.

**15 problems on LeetCode**, grouped by difficulty. Each link opens in a new tab.

**Easy (5)**

- <a href="https://leetcode.com/problems/search-insert-position/" target="_blank" rel="noopener noreferrer">35. Search Insert Position</a>
- <a href="https://leetcode.com/problems/first-bad-version/" target="_blank" rel="noopener noreferrer">278. First Bad Version</a>
- <a href="https://leetcode.com/problems/move-zeroes/" target="_blank" rel="noopener noreferrer">283. Move Zeroes</a>
- <a href="https://leetcode.com/problems/remove-element/" target="_blank" rel="noopener noreferrer">27. Remove Element</a>
- <a href="https://leetcode.com/problems/linked-list-cycle/" target="_blank" rel="noopener noreferrer">141. Linked List Cycle</a>

**Medium (9)**

- <a href="https://leetcode.com/problems/sort-colors/" target="_blank" rel="noopener noreferrer">75. Sort Colors</a>
- <a href="https://leetcode.com/problems/find-first-and-last-position-of-element-in-sorted-array/" target="_blank" rel="noopener noreferrer">34. Find First and Last Position of Element in Sorted Array</a>
- <a href="https://leetcode.com/problems/search-a-2d-matrix/" target="_blank" rel="noopener noreferrer">74. Search a 2D Matrix</a>
- <a href="https://leetcode.com/problems/find-peak-element/" target="_blank" rel="noopener noreferrer">162. Find Peak Element</a>
- <a href="https://leetcode.com/problems/partition-list/" target="_blank" rel="noopener noreferrer">86. Partition List</a>
- <a href="https://leetcode.com/problems/single-element-in-a-sorted-array/" target="_blank" rel="noopener noreferrer">540. Single Element in a Sorted Array</a>
- <a href="https://leetcode.com/problems/next-permutation/" target="_blank" rel="noopener noreferrer">31. Next Permutation</a>
- <a href="https://leetcode.com/problems/rotate-array/" target="_blank" rel="noopener noreferrer">189. Rotate Array</a>
- <a href="https://leetcode.com/problems/find-minimum-in-rotated-sorted-array/" target="_blank" rel="noopener noreferrer">153. Find Minimum in Rotated Sorted Array</a>

**Hard (1)**

- <a href="https://leetcode.com/problems/trapping-rain-water/" target="_blank" rel="noopener noreferrer">42. Trapping Rain Water</a>

## Readiness check

For any loop in your solution, state its invariant and explain why it holds at initialization, after each iteration, and at termination.

## Related topics

[Complexity analysis](/technical-foundations/coding-and-problem-solving/complexity-analysis/) · [Binary search](/technical-foundations/coding-and-problem-solving/binary-search/) · [Two pointers](/technical-foundations/coding-and-problem-solving/two-pointers/) · [Testing](/technical-foundations/coding-and-problem-solving/testing/)

[Back to Coding and problem solving](/technical-foundations/coding-and-problem-solving/)

_Resources reviewed: December 12, 2026._

