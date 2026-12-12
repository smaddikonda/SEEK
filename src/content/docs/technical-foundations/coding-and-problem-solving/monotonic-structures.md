---
title: "Monotonic structures"
description: "Concepts, resources, and practice for monotonic structures."
sidebar:
  order: 11
---

## Definition

A monotonic stack keeps its elements in increasing or decreasing order. When a new element arrives, you pop every element that would break the order before pushing it. Each element is pushed and popped at most once, so a whole pass takes linear time, even though a single step may pop many elements.

The popped elements are the ones whose question the new element answers. In “next greater element”, an element waits on the stack until a larger one arrives, and that arrival is its answer. The same pattern finds the nearest smaller value on either side, the span of days a price was highest, and the widest rectangle in a histogram. Decide whether to store values or indices, and whether equal values should be popped.

A monotonic deque applies the idea to a sliding window. It keeps candidates in decreasing order of value, removes indices that have left the window from the front, and removes dominated candidates from the back, so the front always holds the window maximum. A monotonic queue gives the minimum in the same way.

To choose the orientation, ask which elements can never be the answer once the new one arrives: those are the ones to pop.

## Why it matters

Many “nearest larger or smaller” and window-extreme problems drop from quadratic to linear time.

## What to know

- [ ] Increasing and decreasing monotonic stacks
- [ ] Why each element is pushed and popped once
- [ ] Next and previous greater or smaller element
- [ ] Choosing between storing values and indices
- [ ] Handling equal values
- [ ] Monotonic deques for sliding-window maximum and minimum
- [ ] Using sentinels to flush the stack at the end

## Depth and priority

**Depth:** Implement. **Priority:** Core for this track. **Prerequisites:** Stacks and queues.

## Learn

Choose a route through these resources; this is a menu, not a requirement to complete every item. Begin with an explanation, watch the two contrasting examples, then use the written material to close checklist gaps.

- **Video · NeetCode:** [Daily Temperatures](https://www.youtube.com/watch?v=cTBiBSnjO3c) — Watch the derivation and trace before the implementation; pause to explain the invariant and complexity yourself.
- **Video · NeetCode:** [Sliding Window Maximum](https://www.youtube.com/watch?v=DfljaUwZsOk) — Watch the derivation and trace before the implementation; pause to explain the invariant and complexity yourself.
- **Read · tutorial:** [cp-algorithms: Minimum Stack / Minimum Queue](https://cp-algorithms.com/data_structures/stack_queue_modification.html) — Derive the monotonic queue and amortized argument rather than memorizing a template.
- **Read · tutorial:** [USACO Guide: Sliding Window](https://usaco.guide/gold/sliding-window/) — Contrast monotonic deque minima/maxima with ordered-set windows.
- **Read · tutorial:** [USACO Guide: Stacks](https://usaco.guide/gold/stacks/) — Read nearest-smaller-element scans and the invariant behind popping.
- **Worked tutorial · NeetCode:** [Online Stock Span](https://neetcode.io/solutions/online-stock-span) — Compare the illustrated approaches and complexity, then reconstruct the solution without the code. Some practice features may require an account.
- **Worked tutorial · NeetCode:** [Largest Rectangle in Histogram](https://neetcode.io/solutions/largest-rectangle-in-histogram) — Compare the illustrated approaches and complexity, then reconstruct the solution without the code. Some practice features may require an account.
- **Reference implementation · NeetCode:** [Daily Temperatures in Python](https://github.com/neetcode-gh/leetcode/blob/main/python/0739-daily-temperatures.py) — Trace variable updates on empty/minimal and adversarial inputs; justify each boundary rather than copying the implementation.

## Practice

- Trace a monotonic stack on a small array and mark when each element’s answer is found.
- Explain how the deque in sliding-window maximum discards candidates and why that is safe.

**19 problems on LeetCode**, grouped by difficulty. Each link opens in a new tab.

**Easy (1)**

- <a href="https://leetcode.com/problems/next-greater-element-i/" target="_blank" rel="noopener noreferrer">496. Next Greater Element I</a>

**Medium (13)**

- <a href="https://leetcode.com/problems/daily-temperatures/" target="_blank" rel="noopener noreferrer">739. Daily Temperatures</a>
- <a href="https://leetcode.com/problems/next-greater-element-ii/" target="_blank" rel="noopener noreferrer">503. Next Greater Element II</a>
- <a href="https://leetcode.com/problems/online-stock-span/" target="_blank" rel="noopener noreferrer">901. Online Stock Span</a>
- <a href="https://leetcode.com/problems/remove-k-digits/" target="_blank" rel="noopener noreferrer">402. Remove K Digits</a>
- <a href="https://leetcode.com/problems/remove-duplicate-letters/" target="_blank" rel="noopener noreferrer">316. Remove Duplicate Letters</a>
- <a href="https://leetcode.com/problems/car-fleet/" target="_blank" rel="noopener noreferrer">853. Car Fleet</a>
- <a href="https://leetcode.com/problems/shortest-unsorted-continuous-subarray/" target="_blank" rel="noopener noreferrer">581. Shortest Unsorted Continuous Subarray</a>
- <a href="https://leetcode.com/problems/132-pattern/" target="_blank" rel="noopener noreferrer">456. 132 Pattern</a>
- <a href="https://leetcode.com/problems/sum-of-subarray-minimums/" target="_blank" rel="noopener noreferrer">907. Sum of Subarray Minimums</a>
- <a href="https://leetcode.com/problems/maximum-width-ramp/" target="_blank" rel="noopener noreferrer">962. Maximum Width Ramp</a>
- <a href="https://leetcode.com/problems/longest-continuous-subarray-with-absolute-diff-less-than-or-equal-to-limit/" target="_blank" rel="noopener noreferrer">1438. Longest Continuous Subarray With Absolute Diff Less Than or Equal to Limit</a>
- <a href="https://leetcode.com/problems/jump-game-vi/" target="_blank" rel="noopener noreferrer">1696. Jump Game VI</a>
- <a href="https://leetcode.com/problems/steps-to-make-array-non-decreasing/" target="_blank" rel="noopener noreferrer">2289. Steps to Make Array Non-decreasing</a>

**Hard (5)**

- <a href="https://leetcode.com/problems/largest-rectangle-in-histogram/" target="_blank" rel="noopener noreferrer">84. Largest Rectangle in Histogram</a>
- <a href="https://leetcode.com/problems/trapping-rain-water/" target="_blank" rel="noopener noreferrer">42. Trapping Rain Water</a>
- <a href="https://leetcode.com/problems/maximal-rectangle/" target="_blank" rel="noopener noreferrer">85. Maximal Rectangle</a>
- <a href="https://leetcode.com/problems/sliding-window-maximum/" target="_blank" rel="noopener noreferrer">239. Sliding Window Maximum</a>
- <a href="https://leetcode.com/problems/constrained-subsequence-sum/" target="_blank" rel="noopener noreferrer">1425. Constrained Subsequence Sum</a>

## Readiness check

For a “next greater” style problem, state what the stack holds, when elements are popped, and why each element is processed once.

## Related topics

[Stacks and queues](/technical-foundations/coding-and-problem-solving/stacks-and-queues/) · [Sliding windows](/technical-foundations/coding-and-problem-solving/sliding-windows/) · [Two pointers](/technical-foundations/coding-and-problem-solving/two-pointers/)

[Back to Coding and problem solving](/technical-foundations/coding-and-problem-solving/)

_Resources reviewed: December 12, 2026._

