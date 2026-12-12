---
title: "Sliding windows"
description: "Concepts, resources, and practice for sliding windows."
sidebar:
  order: 6
---

## Definition

A sliding window is a contiguous range of an array or string that moves across the input. You grow it by advancing the right edge and shrink it by advancing the left edge, updating a summary such as a sum, a count, or a frequency map as elements enter and leave. Each element enters and leaves at most once, so the total work is linear.

There are two shapes. A fixed-size window keeps its length constant and slides one position at a time, as in the maximum sum of k consecutive elements. A variable-size window expands until a condition fails or holds, then shrinks from the left to restore it, as in the longest substring without repeating characters or the shortest subarray with a sum at least a target.

The technique depends on a monotonic property: moving the left edge right can only help restore the condition, and moving the right edge right can only break it or extend it. With negative numbers, a sum-based window loses this property, and a prefix sum with a hash map is the usual alternative. Some problems need an additional structure inside the window, such as a deque for the window maximum.

Define precisely what the window represents, what is stored for it, and when it is valid. Most bugs come from updating the summary in the wrong order or from an unclear validity condition.

## Why it matters

Substring and subarray problems with a constraint are common, and windows solve them in linear time.

## What to know

- [ ] Fixed-size and variable-size windows
- [ ] Window state: sums, counts, frequency maps, and distinct counts
- [ ] Expand-then-shrink loops and validity conditions
- [ ] Why each element enters and leaves once, giving linear time
- [ ] When negative values break a window, and the prefix-sum alternative
- [ ] A deque inside the window for maximum or minimum
- [ ] Counting windows “at most k” and deriving “exactly k”

## Depth and priority

**Depth:** Implement. **Priority:** Core for this track. **Prerequisites:** Two pointers.

## Learn

- **Primary:** [USACO Guide — Two Pointers](https://usaco.guide/silver/two-pointers/) — Read the sliding-window section of the two-pointers guide. <a class="resource-details" href="/start-here/resource-catalog/#usaco-two-pointers" aria-label="Resource details for USACO Guide — Two Pointers">Resource details</a>
- **Complementary:** [NeetCode roadmap](https://neetcode.io/roadmap) — Follow the sliding-window problem sequence in a curated roadmap. <a class="resource-details" href="/start-here/resource-catalog/#neetcode-roadmap" aria-label="Resource details for NeetCode roadmap">Resource details</a>

## Practice

- State the invariant for the window in the longest substring without repeating characters.
- Derive “exactly k distinct” from two “at most” counts and explain the subtraction.

**19 problems on LeetCode**, grouped by difficulty. Each link opens in a new tab.

**Easy (2)**

- <a href="https://leetcode.com/problems/maximum-average-subarray-i/" target="_blank" rel="noopener noreferrer">643. Maximum Average Subarray I</a>
- <a href="https://leetcode.com/problems/best-time-to-buy-and-sell-stock/" target="_blank" rel="noopener noreferrer">121. Best Time to Buy and Sell Stock</a>

**Medium (13)**

- <a href="https://leetcode.com/problems/longest-substring-without-repeating-characters/" target="_blank" rel="noopener noreferrer">3. Longest Substring Without Repeating Characters</a>
- <a href="https://leetcode.com/problems/longest-repeating-character-replacement/" target="_blank" rel="noopener noreferrer">424. Longest Repeating Character Replacement</a>
- <a href="https://leetcode.com/problems/permutation-in-string/" target="_blank" rel="noopener noreferrer">567. Permutation in String</a>
- <a href="https://leetcode.com/problems/find-all-anagrams-in-a-string/" target="_blank" rel="noopener noreferrer">438. Find All Anagrams in a String</a>
- <a href="https://leetcode.com/problems/minimum-size-subarray-sum/" target="_blank" rel="noopener noreferrer">209. Minimum Size Subarray Sum</a>
- <a href="https://leetcode.com/problems/max-consecutive-ones-iii/" target="_blank" rel="noopener noreferrer">1004. Max Consecutive Ones III</a>
- <a href="https://leetcode.com/problems/fruit-into-baskets/" target="_blank" rel="noopener noreferrer">904. Fruit Into Baskets</a>
- <a href="https://leetcode.com/problems/maximum-points-you-can-obtain-from-cards/" target="_blank" rel="noopener noreferrer">1423. Maximum Points You Can Obtain from Cards</a>
- <a href="https://leetcode.com/problems/longest-subarray-of-1s-after-deleting-one-element/" target="_blank" rel="noopener noreferrer">1493. Longest Subarray of 1's After Deleting One Element</a>
- <a href="https://leetcode.com/problems/get-equal-substrings-within-budget/" target="_blank" rel="noopener noreferrer">1208. Get Equal Substrings Within Budget</a>
- <a href="https://leetcode.com/problems/grumpy-bookstore-owner/" target="_blank" rel="noopener noreferrer">1052. Grumpy Bookstore Owner</a>
- <a href="https://leetcode.com/problems/count-number-of-nice-subarrays/" target="_blank" rel="noopener noreferrer">1248. Count Number of Nice Subarrays</a>
- <a href="https://leetcode.com/problems/binary-subarrays-with-sum/" target="_blank" rel="noopener noreferrer">930. Binary Subarrays With Sum</a>

**Hard (4)**

- <a href="https://leetcode.com/problems/minimum-window-substring/" target="_blank" rel="noopener noreferrer">76. Minimum Window Substring</a>
- <a href="https://leetcode.com/problems/sliding-window-maximum/" target="_blank" rel="noopener noreferrer">239. Sliding Window Maximum</a>
- <a href="https://leetcode.com/problems/subarrays-with-k-different-integers/" target="_blank" rel="noopener noreferrer">992. Subarrays with K Different Integers</a>
- <a href="https://leetcode.com/problems/substring-with-concatenation-of-all-words/" target="_blank" rel="noopener noreferrer">30. Substring with Concatenation of All Words</a>

## Readiness check

For a new substring or subarray problem, define what the window holds, when it is valid, and how it changes at each step, then show the linear bound.

## Related topics

[Two pointers](/technical-foundations/coding-and-problem-solving/two-pointers/) · [Hashing](/technical-foundations/coding-and-problem-solving/hashing/) · [Monotonic structures](/technical-foundations/coding-and-problem-solving/monotonic-structures/)

[Back to Coding and problem solving](/technical-foundations/coding-and-problem-solving/)

_Resources reviewed: December 12, 2026._
