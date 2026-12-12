---
title: "Arrays and strings"
description: "Concepts, resources, and practice for arrays and strings."
sidebar:
  order: 3
---

## Definition

Arrays store elements in contiguous memory, which makes indexed access fast and iteration friendly to the CPU cache. Inserting or removing in the middle takes linear time because later elements shift. Dynamic arrays, such as Python lists, Java’s ArrayList, and C++ vectors, grow by reallocating, which makes appends amortized constant time.

Strings are sequences of characters, and many languages make them immutable. Building a string by repeated concatenation can cost quadratic time, so collect pieces and join them once, or use a builder. Be careful about what a “character” is: bytes, code units, and Unicode code points differ, and interview problems usually define their alphabet.

Most array and string problems reward a small set of moves: scanning once while keeping state, using indices from both ends, tracking counts or sums, sorting first, writing in place, and handling a matrix by rows, columns, or layers. Check bounds and empty input first, and decide whether the input may be modified.

Matrix problems add a second index. Decide on a traversal order, define the boundaries or layers explicitly, and watch for off-by-one errors when shrinking them.

## Why it matters

These structures appear in most problems, and fluency with them removes friction from every later topic.

## What to know

- [ ] Indexing, slicing, and bounds, including negative and out-of-range indices
- [ ] Dynamic array growth and amortized append cost
- [ ] String immutability, building strings efficiently, and character encodings
- [ ] In-place updates and read/write pointers
- [ ] Counting and frequency arrays for small alphabets
- [ ] Matrix traversal: rows, columns, diagonals, spirals, and layers
- [ ] Stable and in-place trade-offs when rewriting an array

## Depth and priority

**Depth:** Implement. **Priority:** Core for this track. **Prerequisites:** Basic programming.

## Learn

Choose a route through these resources; this is a menu, not a requirement to complete every item. Begin with an explanation, watch the two contrasting examples, then use the written material to close checklist gaps.

- **Video · NeetCode:** [Remove Element](https://www.youtube.com/watch?v=Pcd1ii9P9ZI) — Watch the derivation and trace before the implementation; pause to explain the invariant and complexity yourself.
- **Video · NeetCode:** [Spiral Matrix](https://www.youtube.com/watch?v=BJnMZNwUk1M) — Watch the derivation and trace before the implementation; pause to explain the invariant and complexity yourself.
- **Read · tutorial:** [Python tutorial: Lists](https://docs.python.org/3/tutorial/introduction.html#lists) — Indexing, slicing, mutation, and nested lists; compare the costs with dynamic-array growth.
- **Read · tutorial:** [Go blog: Strings, bytes, runes and characters](https://go.dev/blog/strings) — Understand why character count, byte count, and indexing can disagree.
- **Worked tutorial · NeetCode:** [Rotate Image](https://neetcode.io/solutions/rotate-image) — Compare the illustrated approaches and complexity, then reconstruct the solution without the code. Some practice features may require an account.
- **Worked tutorial · NeetCode:** [Encode and Decode Strings](https://neetcode.io/solutions/encode-and-decode-strings) — Compare the illustrated approaches and complexity, then reconstruct the solution without the code. Some practice features may require an account.
- **Primary:** [Algorithms, 4th ed. (Sedgewick and Wayne) — 1.1 Programming Model](https://algs4.cs.princeton.edu/11model/) — Review arrays, strings, and loops in the context of a programming model for algorithms. <a class="resource-details" href="/start-here/resource-catalog/#algs4-model" aria-label="Resource details for Algorithms, 4th ed. (Sedgewick and Wayne) — 1.1 Programming Model">Resource details</a>
- **Reference implementation · NeetCode:** [Remove Element in Python](https://github.com/neetcode-gh/leetcode/blob/main/python/0027-remove-element.py) — Trace variable updates on empty/minimal and adversarial inputs; justify each boundary rather than copying the implementation.

## Practice

- Reverse the words in a sentence in place, then without extra memory beyond a constant.
- Rotate a matrix by 90 degrees using layers, and explain the invariant for each layer.

**28 problems on LeetCode**, grouped by difficulty. Each link opens in a new tab.

**Easy (9)**

- <a href="https://leetcode.com/problems/best-time-to-buy-and-sell-stock/" target="_blank" rel="noopener noreferrer">121. Best Time to Buy and Sell Stock</a>
- <a href="https://leetcode.com/problems/move-zeroes/" target="_blank" rel="noopener noreferrer">283. Move Zeroes</a>
- <a href="https://leetcode.com/problems/merge-sorted-array/" target="_blank" rel="noopener noreferrer">88. Merge Sorted Array</a>
- <a href="https://leetcode.com/problems/remove-duplicates-from-sorted-array/" target="_blank" rel="noopener noreferrer">26. Remove Duplicates from Sorted Array</a>
- <a href="https://leetcode.com/problems/plus-one/" target="_blank" rel="noopener noreferrer">66. Plus One</a>
- <a href="https://leetcode.com/problems/longest-common-prefix/" target="_blank" rel="noopener noreferrer">14. Longest Common Prefix</a>
- <a href="https://leetcode.com/problems/valid-palindrome/" target="_blank" rel="noopener noreferrer">125. Valid Palindrome</a>
- <a href="https://leetcode.com/problems/roman-to-integer/" target="_blank" rel="noopener noreferrer">13. Roman to Integer</a>
- <a href="https://leetcode.com/problems/add-strings/" target="_blank" rel="noopener noreferrer">415. Add Strings</a>

**Medium (16)**

- <a href="https://leetcode.com/problems/best-time-to-buy-and-sell-stock-ii/" target="_blank" rel="noopener noreferrer">122. Best Time to Buy and Sell Stock II</a>
- <a href="https://leetcode.com/problems/maximum-subarray/" target="_blank" rel="noopener noreferrer">53. Maximum Subarray</a>
- <a href="https://leetcode.com/problems/product-of-array-except-self/" target="_blank" rel="noopener noreferrer">238. Product of Array Except Self</a>
- <a href="https://leetcode.com/problems/rotate-array/" target="_blank" rel="noopener noreferrer">189. Rotate Array</a>
- <a href="https://leetcode.com/problems/rotate-image/" target="_blank" rel="noopener noreferrer">48. Rotate Image</a>
- <a href="https://leetcode.com/problems/spiral-matrix/" target="_blank" rel="noopener noreferrer">54. Spiral Matrix</a>
- <a href="https://leetcode.com/problems/set-matrix-zeroes/" target="_blank" rel="noopener noreferrer">73. Set Matrix Zeroes</a>
- <a href="https://leetcode.com/problems/valid-sudoku/" target="_blank" rel="noopener noreferrer">36. Valid Sudoku</a>
- <a href="https://leetcode.com/problems/reverse-words-in-a-string/" target="_blank" rel="noopener noreferrer">151. Reverse Words in a String</a>
- <a href="https://leetcode.com/problems/string-to-integer-atoi/" target="_blank" rel="noopener noreferrer">8. String to Integer (atoi)</a>
- <a href="https://leetcode.com/problems/longest-palindromic-substring/" target="_blank" rel="noopener noreferrer">5. Longest Palindromic Substring</a>
- <a href="https://leetcode.com/problems/palindromic-substrings/" target="_blank" rel="noopener noreferrer">647. Palindromic Substrings</a>
- <a href="https://leetcode.com/problems/zigzag-conversion/" target="_blank" rel="noopener noreferrer">6. Zigzag Conversion</a>
- <a href="https://leetcode.com/problems/multiply-strings/" target="_blank" rel="noopener noreferrer">43. Multiply Strings</a>
- <a href="https://leetcode.com/problems/integer-to-roman/" target="_blank" rel="noopener noreferrer">12. Integer to Roman</a>
- <a href="https://leetcode.com/problems/game-of-life/" target="_blank" rel="noopener noreferrer">289. Game of Life</a>

**Hard (3)**

- <a href="https://leetcode.com/problems/text-justification/" target="_blank" rel="noopener noreferrer">68. Text Justification</a>
- <a href="https://leetcode.com/problems/first-missing-positive/" target="_blank" rel="noopener noreferrer">41. First Missing Positive</a>
- <a href="https://leetcode.com/problems/trapping-rain-water/" target="_blank" rel="noopener noreferrer">42. Trapping Rain Water</a>

## Readiness check

Solve a new array or string problem in place, state the bounds you rely on, and test it on empty, single-element, and extreme inputs.

## Related topics

[Hashing](/technical-foundations/coding-and-problem-solving/hashing/) · [Two pointers](/technical-foundations/coding-and-problem-solving/two-pointers/) · [Prefix sums](/technical-foundations/coding-and-problem-solving/prefix-sums/)

[Back to Coding and problem solving](/technical-foundations/coding-and-problem-solving/)

_Resources reviewed: December 12, 2026._

