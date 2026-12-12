---
title: "Bit manipulation"
description: "Concepts, resources, and practice for bit manipulation."
sidebar:
  order: 26
---

## Definition

Bit manipulation uses operators on the individual bits of integers: AND, OR, XOR, NOT, and left and right shifts. These operations take constant time and use little memory, which makes them useful for compact state, fast arithmetic, and tricks that avoid extra data structures.

A few identities cover most problems. XOR of a value with itself is zero, and with zero is the value itself, so XOR cancels pairs and finds the one unpaired number. x & (x - 1) clears the lowest set bit, which counts set bits and tests for a power of two. x & -x isolates the lowest set bit. Shifting by k multiplies or divides by a power of two. A bitmask represents a subset of up to about 30 or 60 items, so you can enumerate all subsets with a loop and use them as states in dynamic programming.

Be careful with the language. Signed integers, arithmetic versus logical right shift, and fixed width differ across languages, and Python integers have unlimited size, so negative numbers need a mask to emulate 32-bit behavior. Check shifts by an amount equal to or larger than the word size, which is undefined in some languages.

Prefer clarity over cleverness. Use a bit trick when it removes a data structure or fits a constraint, and name the intent in a comment or helper function.

## Why it matters

It appears in problems about counting, uniqueness, subsets, and low-level encodings, and it shows a precise understanding of data representation.

## What to know

- [ ] AND, OR, XOR, NOT, and shifts
- [ ] Two’s complement and signed versus unsigned behavior
- [ ] XOR properties and finding unpaired values
- [ ] Clearing, isolating, setting, and testing bits
- [ ] Counting set bits and powers of two
- [ ] Bitmasks for subsets and states
- [ ] Language differences in shifts and integer width
- [ ] Binary representation in the context of masks and flags

## Depth and priority

**Depth:** Apply. **Priority:** Role-dependent for this track. **Prerequisites:** Arrays and strings.

## Learn

Choose a route through these resources; this is a menu, not a requirement to complete every item. Begin with an explanation, watch the two contrasting examples, then use the written material to close checklist gaps.

- **Video · NeetCode:** [Single Number](https://www.youtube.com/watch?v=qMPX1AOa83k) — Watch the derivation and trace before the implementation; pause to explain the invariant and complexity yourself.
- **Video · NeetCode:** [Number of 1 Bits](https://www.youtube.com/watch?v=5Km3utixwZs) — Watch the derivation and trace before the implementation; pause to explain the invariant and complexity yourself.
- **Read · tutorial:** [Stanford: Bit Twiddling Hacks](https://graphics.stanford.edu/~seander/bithacks.html) — Use only counting bits, power-of-two tests, and clearing the lowest set bit; check width assumptions.
- **Read · tutorial:** [Python: Bitwise operations on integer types](https://docs.python.org/3/library/stdtypes.html#bitwise-operations-on-integer-types) — Check arithmetic shifts, unbounded integers, and the signed-number model.
- **Read · tutorial:** [MDN: Bitwise AND](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Bitwise_AND) — Compare JavaScript 32-bit number operations with BigInt behavior.
- **Worked tutorial · NeetCode:** [Reverse Bits](https://neetcode.io/solutions/reverse-bits) — Compare the illustrated approaches and complexity, then reconstruct the solution without the code. Some practice features may require an account.
- **Worked tutorial · NeetCode:** [Sum of Two Integers](https://neetcode.io/solutions/sum-of-two-integers) — Compare the illustrated approaches and complexity, then reconstruct the solution without the code. Some practice features may require an account.
- **Primary:** [Bit manipulation — cp-algorithms](https://cp-algorithms.com/algebra/bit-manipulation.html) — Study bit operations, common tricks, and their uses. <a class="resource-details" href="/start-here/resource-catalog/#cp-bit-manipulation" aria-label="Resource details for Bit manipulation — cp-algorithms">Resource details</a>

## Practice

- Count the set bits of an integer in two ways and compare their loop counts.
- Find the single unpaired value in an array with XOR and explain why pairs cancel.

**23 problems on LeetCode**, grouped by difficulty. Each link opens in a new tab.

**Easy (11)**

- <a href="https://leetcode.com/problems/single-number/" target="_blank" rel="noopener noreferrer">136. Single Number</a>
- <a href="https://leetcode.com/problems/number-of-1-bits/" target="_blank" rel="noopener noreferrer">191. Number of 1 Bits</a>
- <a href="https://leetcode.com/problems/power-of-two/" target="_blank" rel="noopener noreferrer">231. Power of Two</a>
- <a href="https://leetcode.com/problems/power-of-four/" target="_blank" rel="noopener noreferrer">342. Power of Four</a>
- <a href="https://leetcode.com/problems/hamming-distance/" target="_blank" rel="noopener noreferrer">461. Hamming Distance</a>
- <a href="https://leetcode.com/problems/missing-number/" target="_blank" rel="noopener noreferrer">268. Missing Number</a>
- <a href="https://leetcode.com/problems/reverse-bits/" target="_blank" rel="noopener noreferrer">190. Reverse Bits</a>
- <a href="https://leetcode.com/problems/counting-bits/" target="_blank" rel="noopener noreferrer">338. Counting Bits</a>
- <a href="https://leetcode.com/problems/find-the-difference/" target="_blank" rel="noopener noreferrer">389. Find the Difference</a>
- <a href="https://leetcode.com/problems/number-complement/" target="_blank" rel="noopener noreferrer">476. Number Complement</a>
- <a href="https://leetcode.com/problems/binary-number-with-alternating-bits/" target="_blank" rel="noopener noreferrer">693. Binary Number with Alternating Bits</a>

**Medium (12)**

- <a href="https://leetcode.com/problems/sum-of-two-integers/" target="_blank" rel="noopener noreferrer">371. Sum of Two Integers</a>
- <a href="https://leetcode.com/problems/single-number-ii/" target="_blank" rel="noopener noreferrer">137. Single Number II</a>
- <a href="https://leetcode.com/problems/single-number-iii/" target="_blank" rel="noopener noreferrer">260. Single Number III</a>
- <a href="https://leetcode.com/problems/bitwise-and-of-numbers-range/" target="_blank" rel="noopener noreferrer">201. Bitwise AND of Numbers Range</a>
- <a href="https://leetcode.com/problems/gray-code/" target="_blank" rel="noopener noreferrer">89. Gray Code</a>
- <a href="https://leetcode.com/problems/xor-queries-of-a-subarray/" target="_blank" rel="noopener noreferrer">1310. XOR Queries of a Subarray</a>
- <a href="https://leetcode.com/problems/minimum-flips-to-make-a-or-b-equal-to-c/" target="_blank" rel="noopener noreferrer">1318. Minimum Flips to Make a OR b Equal to c</a>
- <a href="https://leetcode.com/problems/maximum-product-of-word-lengths/" target="_blank" rel="noopener noreferrer">318. Maximum Product of Word Lengths</a>
- <a href="https://leetcode.com/problems/utf-8-validation/" target="_blank" rel="noopener noreferrer">393. UTF-8 Validation</a>
- <a href="https://leetcode.com/problems/divide-two-integers/" target="_blank" rel="noopener noreferrer">29. Divide Two Integers</a>
- <a href="https://leetcode.com/problems/total-hamming-distance/" target="_blank" rel="noopener noreferrer">477. Total Hamming Distance</a>
- <a href="https://leetcode.com/problems/maximum-xor-of-two-numbers-in-an-array/" target="_blank" rel="noopener noreferrer">421. Maximum XOR of Two Numbers in an Array</a>

## Readiness check

Use bitwise identities to solve a new problem in constant extra space, and state how your language handles signed integers and shifts.

## Related topics

[Hashing](/technical-foundations/coding-and-problem-solving/hashing/) · [Dynamic programming](/technical-foundations/coding-and-problem-solving/dynamic-programming/) · [Tries](/technical-foundations/coding-and-problem-solving/tries/)

[Back to Coding and problem solving](/technical-foundations/coding-and-problem-solving/)

_Resources reviewed: December 12, 2026._

