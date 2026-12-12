---
title: "Recursion"
description: "Concepts, resources, and practice for recursion."
sidebar:
  order: 21
---

## Definition

A recursive function solves a problem by calling itself on a smaller version of the same problem. Every recursive solution needs a base case that returns directly, and a recursive step that moves toward the base case. Correctness follows from induction: if the call is correct for smaller inputs, the combination step makes it correct for the current one.

Recursion fits structures that are defined in terms of themselves, such as trees, nested lists, and divide-and-conquer algorithms like merge sort. A useful way to design one is to write down what the function promises to return for any input, assume the promise holds for the smaller inputs, and write only the step that combines them. Avoid tracing every call in your head.

Each call uses stack space, so depth matters. A recursion over a list of a million items can overflow the stack in many languages, and some languages do not optimize tail calls. Know how to convert recursion to iteration with an explicit stack. Repeated subproblems make plain recursion exponential; adding memoization, which caches results by argument, turns many such solutions into dynamic programming.

Analyze recursive cost with a recurrence, such as T(n) = 2T(n/2) + O(n) for merge sort, and count both the number of calls and the work in each call.

## Why it matters

It is the basis of tree, graph, backtracking, and divide-and-conquer solutions.

## What to know

- [ ] Base cases and the recursive step
- [ ] Writing a function contract and trusting it for smaller inputs
- [ ] Call stack depth and overflow
- [ ] Tail recursion and its support in languages
- [ ] Converting recursion to iteration
- [ ] Memoization of repeated subproblems
- [ ] Recurrences and the cost of recursive algorithms
- [ ] Divide and conquer

## Depth and priority

**Depth:** Implement. **Priority:** Core for this track. **Prerequisites:** Correctness and invariants.

## Learn

Choose a route through these resources; this is a menu, not a requirement to complete every item. Begin with an explanation, watch the two contrasting examples, then use the written material to close checklist gaps.

- **Video · NeetCode:** [Maximum Depth of Binary Tree](https://www.youtube.com/watch?v=hTM3phVI6YQ) — Watch the derivation and trace before the implementation; pause to explain the invariant and complexity yourself.
- **Video · NeetCode:** [Pow(x, n)](https://www.youtube.com/watch?v=g9YQyYi4IQQ) — Watch the derivation and trace before the implementation; pause to explain the invariant and complexity yourself.
- **Read · tutorial:** [Princeton: Recursion](https://introcs.cs.princeton.edu/java/23recursion/) — Identify the base case, decreasing argument, call tree, and stack cost.
- **Read · tutorial:** [Runestone: The Three Laws of Recursion](https://runestone.academy/ns/books/published/pythonds3/Recursion/TheThreeLawsofRecursion.html) — Use a small Python example to separate the result of a call from its local state.
- **Worked tutorial · NeetCode:** [Generate Parentheses](https://neetcode.io/solutions/generate-parentheses) — Compare the illustrated approaches and complexity, then reconstruct the solution without the code. Some practice features may require an account.
- **Worked tutorial · NeetCode:** [Subsets](https://neetcode.io/solutions/subsets) — Compare the illustrated approaches and complexity, then reconstruct the solution without the code. Some practice features may require an account.
- **Primary:** [Algorithms (Jeff Erickson) — Recursion](https://jeffe.cs.illinois.edu/teaching/algorithms/book/01-recursion.pdf) — Study recursion and divide and conquer with worked examples. <a class="resource-details" href="/start-here/resource-catalog/#jeffe-recursion" aria-label="Resource details for Algorithms (Jeff Erickson) — Recursion">Resource details</a>
- **Reference implementation · NeetCode:** [Maximum Depth of Binary Tree in Python](https://github.com/neetcode-gh/leetcode/blob/main/python/0104-maximum-depth-of-binary-tree.py) — Trace variable updates on empty/minimal and adversarial inputs; justify each boundary rather than copying the implementation.

## Practice

- Write a function contract for a recursive tree algorithm before writing its body.
- Convert a recursive depth-first traversal to an iterative one and compare the memory use.

**20 problems on LeetCode**, grouped by difficulty. Each link opens in a new tab.

**Easy (9)**

- <a href="https://leetcode.com/problems/fibonacci-number/" target="_blank" rel="noopener noreferrer">509. Fibonacci Number</a>
- <a href="https://leetcode.com/problems/climbing-stairs/" target="_blank" rel="noopener noreferrer">70. Climbing Stairs</a>
- <a href="https://leetcode.com/problems/reverse-linked-list/" target="_blank" rel="noopener noreferrer">206. Reverse Linked List</a>
- <a href="https://leetcode.com/problems/merge-two-sorted-lists/" target="_blank" rel="noopener noreferrer">21. Merge Two Sorted Lists</a>
- <a href="https://leetcode.com/problems/pascals-triangle/" target="_blank" rel="noopener noreferrer">118. Pascal's Triangle</a>
- <a href="https://leetcode.com/problems/pascals-triangle-ii/" target="_blank" rel="noopener noreferrer">119. Pascal's Triangle II</a>
- <a href="https://leetcode.com/problems/power-of-two/" target="_blank" rel="noopener noreferrer">231. Power of Two</a>
- <a href="https://leetcode.com/problems/maximum-depth-of-binary-tree/" target="_blank" rel="noopener noreferrer">104. Maximum Depth of Binary Tree</a>
- <a href="https://leetcode.com/problems/flood-fill/" target="_blank" rel="noopener noreferrer">733. Flood Fill</a>

**Medium (11)**

- <a href="https://leetcode.com/problems/powx-n/" target="_blank" rel="noopener noreferrer">50. Pow(x, n)</a>
- <a href="https://leetcode.com/problems/k-th-symbol-in-grammar/" target="_blank" rel="noopener noreferrer">779. K-th Symbol in Grammar</a>
- <a href="https://leetcode.com/problems/swap-nodes-in-pairs/" target="_blank" rel="noopener noreferrer">24. Swap Nodes in Pairs</a>
- <a href="https://leetcode.com/problems/validate-binary-search-tree/" target="_blank" rel="noopener noreferrer">98. Validate Binary Search Tree</a>
- <a href="https://leetcode.com/problems/generate-parentheses/" target="_blank" rel="noopener noreferrer">22. Generate Parentheses</a>
- <a href="https://leetcode.com/problems/letter-combinations-of-a-phone-number/" target="_blank" rel="noopener noreferrer">17. Letter Combinations of a Phone Number</a>
- <a href="https://leetcode.com/problems/different-ways-to-add-parentheses/" target="_blank" rel="noopener noreferrer">241. Different Ways to Add Parentheses</a>
- <a href="https://leetcode.com/problems/unique-binary-search-trees-ii/" target="_blank" rel="noopener noreferrer">95. Unique Binary Search Trees II</a>
- <a href="https://leetcode.com/problems/decode-string/" target="_blank" rel="noopener noreferrer">394. Decode String</a>
- <a href="https://leetcode.com/problems/subsets/" target="_blank" rel="noopener noreferrer">78. Subsets</a>
- <a href="https://leetcode.com/problems/permutations/" target="_blank" rel="noopener noreferrer">46. Permutations</a>

## Readiness check

Write the contract, base case, and recursive step for a new problem, state the call depth, and convert it to an iterative form.

## Related topics

[Backtracking](/technical-foundations/coding-and-problem-solving/backtracking/) · [Dynamic programming](/technical-foundations/coding-and-problem-solving/dynamic-programming/) · [Trees and BSTs](/technical-foundations/coding-and-problem-solving/trees-and-bsts/)

[Back to Coding and problem solving](/technical-foundations/coding-and-problem-solving/)

_Resources reviewed: December 12, 2026._

