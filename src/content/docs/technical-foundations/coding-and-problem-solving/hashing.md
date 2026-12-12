---
title: "Hashing"
description: "Concepts, resources, and practice for hashing."
sidebar:
  order: 4
---

## Definition

A hash table maps keys to values by computing a hash code that selects a bucket. Lookups, inserts, and deletes take constant time on average when the hash function spreads keys evenly and the table resizes as it fills. Collisions, where two keys share a bucket, are resolved by chaining or open addressing. In the worst case, operations degrade to linear time.

In problems, hash tables answer three kinds of questions quickly: have I seen this value, how many times have I seen it, and what did I store for it. A set tests membership, a map stores counts or indices, and a map from a canonical key to a list groups items, as when grouping words by their sorted letters.

Hashing also supports techniques such as complement lookup, where you store what you have seen and check whether the partner of the current value exists. Combined with prefix sums, it counts subarrays with a given sum. Remember that a key must be hashable and its hash must not change: use immutable values, and do not mutate an object used as a key.

When keys come from a small, known range, an array indexed by the key is faster and simpler than a hash table. When you need order, a balanced tree or a sorted structure may fit better than a hash table.

## Why it matters

Hash tables turn many quadratic searches into linear passes, and they appear in most interviews.

## What to know

- [ ] Hash functions, load factor, and resizing
- [ ] Collision resolution: chaining and open addressing
- [ ] Average versus worst-case cost
- [ ] Sets for membership and maps for counts, indices, and groups
- [ ] Canonical keys, such as sorted strings or count tuples, for grouping
- [ ] Complement lookup and hashing prefix sums
- [ ] Hashable and mutable keys, and the equality and hash contract

## Depth and priority

**Depth:** Implement. **Priority:** Core for this track. **Prerequisites:** Arrays and strings.

## Learn

- **Primary:** [Algorithms, 4th ed. (Sedgewick and Wayne) — 3.4 Hash Tables](https://algs4.cs.princeton.edu/34hash/) — Study how hash tables work, including collisions and resizing. <a class="resource-details" href="/start-here/resource-catalog/#algs4-hash" aria-label="Resource details for Algorithms, 4th ed. (Sedgewick and Wayne) — 3.4 Hash Tables">Resource details</a>
- **Complementary:** [MIT 6.006 Introduction to Algorithms (Spring 2020)](https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/) — Watch the lectures on hashing in a full algorithms course. <a class="resource-details" href="/start-here/resource-catalog/#mit-6006" aria-label="Resource details for MIT 6.006 Introduction to Algorithms (Spring 2020)">Resource details</a>

## Practice

- Implement a hash map with chaining and a resize rule, then test it with colliding keys.
- Explain why a list cannot be a dictionary key in your language, and what to use instead.

**24 problems on LeetCode**, grouped by difficulty. Each link opens in a new tab.

**Easy (11)**

- <a href="https://leetcode.com/problems/two-sum/" target="_blank" rel="noopener noreferrer">1. Two Sum</a>
- <a href="https://leetcode.com/problems/contains-duplicate/" target="_blank" rel="noopener noreferrer">217. Contains Duplicate</a>
- <a href="https://leetcode.com/problems/valid-anagram/" target="_blank" rel="noopener noreferrer">242. Valid Anagram</a>
- <a href="https://leetcode.com/problems/ransom-note/" target="_blank" rel="noopener noreferrer">383. Ransom Note</a>
- <a href="https://leetcode.com/problems/isomorphic-strings/" target="_blank" rel="noopener noreferrer">205. Isomorphic Strings</a>
- <a href="https://leetcode.com/problems/word-pattern/" target="_blank" rel="noopener noreferrer">290. Word Pattern</a>
- <a href="https://leetcode.com/problems/first-unique-character-in-a-string/" target="_blank" rel="noopener noreferrer">387. First Unique Character in a String</a>
- <a href="https://leetcode.com/problems/happy-number/" target="_blank" rel="noopener noreferrer">202. Happy Number</a>
- <a href="https://leetcode.com/problems/intersection-of-two-arrays/" target="_blank" rel="noopener noreferrer">349. Intersection of Two Arrays</a>
- <a href="https://leetcode.com/problems/design-hashmap/" target="_blank" rel="noopener noreferrer">706. Design HashMap</a>
- <a href="https://leetcode.com/problems/design-hashset/" target="_blank" rel="noopener noreferrer">705. Design HashSet</a>

**Medium (11)**

- <a href="https://leetcode.com/problems/group-anagrams/" target="_blank" rel="noopener noreferrer">49. Group Anagrams</a>
- <a href="https://leetcode.com/problems/top-k-frequent-elements/" target="_blank" rel="noopener noreferrer">347. Top K Frequent Elements</a>
- <a href="https://leetcode.com/problems/longest-consecutive-sequence/" target="_blank" rel="noopener noreferrer">128. Longest Consecutive Sequence</a>
- <a href="https://leetcode.com/problems/subarray-sum-equals-k/" target="_blank" rel="noopener noreferrer">560. Subarray Sum Equals K</a>
- <a href="https://leetcode.com/problems/contiguous-array/" target="_blank" rel="noopener noreferrer">525. Contiguous Array</a>
- <a href="https://leetcode.com/problems/continuous-subarray-sum/" target="_blank" rel="noopener noreferrer">523. Continuous Subarray Sum</a>
- <a href="https://leetcode.com/problems/4sum-ii/" target="_blank" rel="noopener noreferrer">454. 4Sum II</a>
- <a href="https://leetcode.com/problems/brick-wall/" target="_blank" rel="noopener noreferrer">554. Brick Wall</a>
- <a href="https://leetcode.com/problems/insert-delete-getrandom-o1/" target="_blank" rel="noopener noreferrer">380. Insert Delete GetRandom O(1)</a>
- <a href="https://leetcode.com/problems/longest-substring-without-repeating-characters/" target="_blank" rel="noopener noreferrer">3. Longest Substring Without Repeating Characters</a>
- <a href="https://leetcode.com/problems/copy-list-with-random-pointer/" target="_blank" rel="noopener noreferrer">138. Copy List with Random Pointer</a>

**Hard (2)**

- <a href="https://leetcode.com/problems/minimum-window-substring/" target="_blank" rel="noopener noreferrer">76. Minimum Window Substring</a>
- <a href="https://leetcode.com/problems/max-points-on-a-line/" target="_blank" rel="noopener noreferrer">149. Max Points on a Line</a>

## Readiness check

Choose between a set, a map, and an array for a new problem, justify the choice, and explain the cost when collisions are frequent.

## Related topics

[Equality and hashing](/technical-foundations/programming-language-fluency/equality-and-hashing/) · [Prefix sums](/technical-foundations/coding-and-problem-solving/prefix-sums/) · [Sliding windows](/technical-foundations/coding-and-problem-solving/sliding-windows/)

[Back to Coding and problem solving](/technical-foundations/coding-and-problem-solving/)

_Resources reviewed: December 12, 2026._
