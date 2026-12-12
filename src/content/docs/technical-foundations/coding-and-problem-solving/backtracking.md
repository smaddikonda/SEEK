---
title: "Backtracking"
description: "Concepts, resources, and practice for backtracking."
sidebar:
  order: 22
---

## Definition

Backtracking builds a solution one decision at a time and abandons a partial solution as soon as it cannot lead to a valid one. It explores a tree of choices by depth-first search: choose an option, recurse to make the next decision, and then undo the choice before trying the next option. The undo step is what lets one shared structure represent every path.

It suits problems that ask for all solutions or for one that satisfies constraints: subsets, permutations, combinations, partitions, puzzles, and placements such as N-Queens or Sudoku. A typical template keeps the current path, the choices still available, and a result list; when the path is complete, it records a copy.

Pruning controls the cost. Check constraints before recursing, sort the input so you can stop early or skip duplicates, and keep running totals so you can cut off a branch as soon as it exceeds a limit. To avoid duplicate results with repeated values, sort and skip a value equal to the previous one at the same level. To avoid reordering, pass a start index so choices only move forward.

The number of states is often exponential or factorial, so state the cost honestly. If subproblems repeat, memoize and consider dynamic programming instead.

## Why it matters

Constraint and enumeration problems are common, and backtracking is the standard approach.

## What to know

- [ ] The choose, explore, un-choose template
- [ ] State: path, remaining choices, and results
- [ ] Subsets, combinations, and permutations
- [ ] Skipping duplicates with sorting
- [ ] Pruning with constraints and bounds
- [ ] Grid and board search
- [ ] Copying the path when recording results
- [ ] Estimating the size of the search tree

## Depth and priority

**Depth:** Implement. **Priority:** Core for this track. **Prerequisites:** Recursion.

## Learn

Choose a route through these resources; this is a menu, not a requirement to complete every item. Begin with an explanation, watch the two contrasting examples, then use the written material to close checklist gaps.

- **Video · NeetCode:** [Subsets](https://www.youtube.com/watch?v=REOH22Xwdkk) — Watch the derivation and trace before the implementation; pause to explain the invariant and complexity yourself.
- **Video · NeetCode:** [Permutations](https://www.youtube.com/watch?v=s7AvT7cGdSo) — Watch the derivation and trace before the implementation; pause to explain the invariant and complexity yourself.
- **Read · tutorial:** [Stanford CS106B: Backtracking](https://web.stanford.edu/class/archive/cs/cs106b/cs106b.1252/lectures/11-backtracking1/) — Follow the choose/explore/unchoose structure, state restoration, and search trees.
- **Read · tutorial:** [Python itertools: permutations and combinations](https://docs.python.org/3/library/itertools.html#itertools.permutations) — Compare generated order, result copying, and output-size lower bounds.
- **Worked tutorial · NeetCode:** [Combination Sum II](https://neetcode.io/solutions/combination-sum-ii) — Compare the illustrated approaches and complexity, then reconstruct the solution without the code. Some practice features may require an account.
- **Worked tutorial · NeetCode:** [Word Search](https://neetcode.io/solutions/word-search) — Compare the illustrated approaches and complexity, then reconstruct the solution without the code. Some practice features may require an account.
- **Primary:** [Algorithms (Jeff Erickson) — Backtracking](https://jeffe.cs.illinois.edu/teaching/algorithms/book/02-backtracking.pdf) — Study backtracking, with worked examples and analysis. <a class="resource-details" href="/start-here/resource-catalog/#jeffe-backtracking" aria-label="Resource details for Algorithms (Jeff Erickson) — Backtracking">Resource details</a>
- **Reference implementation · NeetCode:** [Subsets in Python](https://github.com/neetcode-gh/leetcode/blob/main/python/0078-subsets.py) — Trace variable updates on empty/minimal and adversarial inputs; justify each boundary rather than copying the implementation.

## Practice

- Draw the decision tree for subsets of three elements and mark where choose and un-choose happen.
- Explain how sorting and a same-level skip rule prevent duplicate combinations.

**24 problems on LeetCode**, grouped by difficulty. Each link opens in a new tab.

**Medium (17)**

- <a href="https://leetcode.com/problems/subsets/" target="_blank" rel="noopener noreferrer">78. Subsets</a>
- <a href="https://leetcode.com/problems/subsets-ii/" target="_blank" rel="noopener noreferrer">90. Subsets II</a>
- <a href="https://leetcode.com/problems/combinations/" target="_blank" rel="noopener noreferrer">77. Combinations</a>
- <a href="https://leetcode.com/problems/combination-sum/" target="_blank" rel="noopener noreferrer">39. Combination Sum</a>
- <a href="https://leetcode.com/problems/combination-sum-ii/" target="_blank" rel="noopener noreferrer">40. Combination Sum II</a>
- <a href="https://leetcode.com/problems/combination-sum-iii/" target="_blank" rel="noopener noreferrer">216. Combination Sum III</a>
- <a href="https://leetcode.com/problems/permutations/" target="_blank" rel="noopener noreferrer">46. Permutations</a>
- <a href="https://leetcode.com/problems/permutations-ii/" target="_blank" rel="noopener noreferrer">47. Permutations II</a>
- <a href="https://leetcode.com/problems/letter-combinations-of-a-phone-number/" target="_blank" rel="noopener noreferrer">17. Letter Combinations of a Phone Number</a>
- <a href="https://leetcode.com/problems/generate-parentheses/" target="_blank" rel="noopener noreferrer">22. Generate Parentheses</a>
- <a href="https://leetcode.com/problems/palindrome-partitioning/" target="_blank" rel="noopener noreferrer">131. Palindrome Partitioning</a>
- <a href="https://leetcode.com/problems/restore-ip-addresses/" target="_blank" rel="noopener noreferrer">93. Restore IP Addresses</a>
- <a href="https://leetcode.com/problems/word-search/" target="_blank" rel="noopener noreferrer">79. Word Search</a>
- <a href="https://leetcode.com/problems/path-with-maximum-gold/" target="_blank" rel="noopener noreferrer">1219. Path with Maximum Gold</a>
- <a href="https://leetcode.com/problems/beautiful-arrangement/" target="_blank" rel="noopener noreferrer">526. Beautiful Arrangement</a>
- <a href="https://leetcode.com/problems/matchsticks-to-square/" target="_blank" rel="noopener noreferrer">473. Matchsticks to Square</a>
- <a href="https://leetcode.com/problems/partition-to-k-equal-sum-subsets/" target="_blank" rel="noopener noreferrer">698. Partition to K Equal Sum Subsets</a>

**Hard (7)**

- <a href="https://leetcode.com/problems/n-queens/" target="_blank" rel="noopener noreferrer">51. N-Queens</a>
- <a href="https://leetcode.com/problems/n-queens-ii/" target="_blank" rel="noopener noreferrer">52. N-Queens II</a>
- <a href="https://leetcode.com/problems/word-search-ii/" target="_blank" rel="noopener noreferrer">212. Word Search II</a>
- <a href="https://leetcode.com/problems/sudoku-solver/" target="_blank" rel="noopener noreferrer">37. Sudoku Solver</a>
- <a href="https://leetcode.com/problems/expression-add-operators/" target="_blank" rel="noopener noreferrer">282. Expression Add Operators</a>
- <a href="https://leetcode.com/problems/remove-invalid-parentheses/" target="_blank" rel="noopener noreferrer">301. Remove Invalid Parentheses</a>
- <a href="https://leetcode.com/problems/unique-paths-iii/" target="_blank" rel="noopener noreferrer">980. Unique Paths III</a>

## Readiness check

Write the backtracking template for a new problem, add pruning and duplicate handling, and estimate the size of the search.

## Related topics

[Recursion](/technical-foundations/coding-and-problem-solving/recursion/) · [Dynamic programming](/technical-foundations/coding-and-problem-solving/dynamic-programming/) · [Tries](/technical-foundations/coding-and-problem-solving/tries/)

[Back to Coding and problem solving](/technical-foundations/coding-and-problem-solving/)

_Resources reviewed: December 12, 2026._

