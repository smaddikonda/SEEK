---
title: "Dynamic programming"
description: "Concepts, resources, and practice for dynamic programming."
sidebar:
  order: 24
---

## Definition

Dynamic programming (DP) solves a problem by combining answers to smaller subproblems, storing each answer so it is computed only once. It applies when the problem has optimal substructure, meaning the best answer is built from best answers to subproblems, and overlapping subproblems, meaning the same subproblems occur repeatedly.

A reliable method has five steps. Define the state: what the subproblem is, and what its parameters are. Write the transition: how a state’s answer comes from smaller states. Set the base cases. Choose an order: top-down with memoization, which is recursion plus a cache, or bottom-up with a table filled in dependency order. Return the answer from the right state. Time is the number of states times the work per transition, and space can often shrink by keeping only the rows you still need.

Typical families include one-dimensional sequences such as stair climbing and house robber, grids such as unique paths, subsequences and strings such as longest common subsequence and edit distance, knapsack and subset-sum choices, interval DP such as burst balloons, and state-machine DP such as stock trading with a cooldown. Bitmask DP handles small sets of items.

If you cannot name the state clearly, you are not ready to code. Write the recurrence in words first, check it on a small example, and then translate it.

## Why it matters

DP appears in many optimization and counting problems, and it is the hardest topic to learn by memorizing solutions.

## What to know

- [ ] Optimal substructure and overlapping subproblems
- [ ] Defining state, transition, and base cases
- [ ] Top-down memoization and bottom-up tabulation
- [ ] One-dimensional, grid, and sequence DP
- [ ] Knapsack, subset sum, and coin change
- [ ] String DP: longest common subsequence, edit distance, palindromes
- [ ] Interval DP and state-machine DP
- [ ] Space optimization with rolling arrays
- [ ] Reconstructing the solution, not only its value

## Depth and priority

**Depth:** Implement. **Priority:** Core for this track. **Prerequisites:** Recursion.

## Learn

Choose a route through these resources; this is a menu, not a requirement to complete every item. Begin with an explanation, watch the two contrasting examples, then use the written material to close checklist gaps.

- **Video · NeetCode:** [Climbing Stairs](https://www.youtube.com/watch?v=Y0lT9Fck7qI) — Watch the derivation and trace before the implementation; pause to explain the invariant and complexity yourself.
- **Video · NeetCode:** [Coin Change](https://www.youtube.com/watch?v=H9bfqozjoqs) — Watch the derivation and trace before the implementation; pause to explain the invariant and complexity yourself.
- **Read · tutorial:** [USACO Guide: Knapsack](https://usaco.guide/gold/knapsack/) — Compare 0/1 and unbounded transitions and why loop direction matters.
- **Read · tutorial:** [cp-algorithms: Knapsack](https://cp-algorithms.com/dynamic_programming/knapsack.html) — Study state compression and the invariant behind one-dimensional updates.
- **Worked tutorial · NeetCode:** [Longest Common Subsequence](https://neetcode.io/solutions/longest-common-subsequence) — Compare the illustrated approaches and complexity, then reconstruct the solution without the code. Some practice features may require an account.
- **Worked tutorial · NeetCode:** [Edit Distance](https://neetcode.io/solutions/edit-distance) — Compare the illustrated approaches and complexity, then reconstruct the solution without the code. Some practice features may require an account.
- **Primary:** [Introduction to Dynamic Programming — cp-algorithms](https://cp-algorithms.com/dynamic_programming/intro-to-dp.html) — Study the method on introductory problems, with state and transition clearly separated. <a class="resource-details" href="/start-here/resource-catalog/#cp-intro-dp" aria-label="Resource details for Introduction to Dynamic Programming — cp-algorithms">Resource details</a>
- **Complementary:** [Algorithms (Jeff Erickson) — Dynamic Programming](https://jeffe.cs.illinois.edu/teaching/algorithms/book/03-dynprog.pdf) — Read the textbook chapter on dynamic programming, with many worked recurrences. <a class="resource-details" href="/start-here/resource-catalog/#jeffe-dp" aria-label="Resource details for Algorithms (Jeff Erickson) — Dynamic Programming">Resource details</a>
- **Complementary:** [Longest increasing subsequence — cp-algorithms](https://cp-algorithms.com/dynamic_programming/longest_increasing_subsequence.html) — See how a classic DP problem improves from quadratic to O(n log n). <a class="resource-details" href="/start-here/resource-catalog/#cp-lis" aria-label="Resource details for Longest increasing subsequence — cp-algorithms">Resource details</a>

## Practice

- For three problems, write the state, transition, base case, and order in words before any code.
- Reduce the space of a two-dimensional table to a single row and explain why that is safe.

**37 problems on LeetCode**, grouped by difficulty. Each link opens in a new tab.

**Easy (2)**

- <a href="https://leetcode.com/problems/climbing-stairs/" target="_blank" rel="noopener noreferrer">70. Climbing Stairs</a>
- <a href="https://leetcode.com/problems/min-cost-climbing-stairs/" target="_blank" rel="noopener noreferrer">746. Min Cost Climbing Stairs</a>

**Medium (26)**

- <a href="https://leetcode.com/problems/house-robber/" target="_blank" rel="noopener noreferrer">198. House Robber</a>
- <a href="https://leetcode.com/problems/house-robber-ii/" target="_blank" rel="noopener noreferrer">213. House Robber II</a>
- <a href="https://leetcode.com/problems/maximum-subarray/" target="_blank" rel="noopener noreferrer">53. Maximum Subarray</a>
- <a href="https://leetcode.com/problems/maximum-product-subarray/" target="_blank" rel="noopener noreferrer">152. Maximum Product Subarray</a>
- <a href="https://leetcode.com/problems/longest-palindromic-substring/" target="_blank" rel="noopener noreferrer">5. Longest Palindromic Substring</a>
- <a href="https://leetcode.com/problems/palindromic-substrings/" target="_blank" rel="noopener noreferrer">647. Palindromic Substrings</a>
- <a href="https://leetcode.com/problems/decode-ways/" target="_blank" rel="noopener noreferrer">91. Decode Ways</a>
- <a href="https://leetcode.com/problems/coin-change/" target="_blank" rel="noopener noreferrer">322. Coin Change</a>
- <a href="https://leetcode.com/problems/word-break/" target="_blank" rel="noopener noreferrer">139. Word Break</a>
- <a href="https://leetcode.com/problems/longest-increasing-subsequence/" target="_blank" rel="noopener noreferrer">300. Longest Increasing Subsequence</a>
- <a href="https://leetcode.com/problems/partition-equal-subset-sum/" target="_blank" rel="noopener noreferrer">416. Partition Equal Subset Sum</a>
- <a href="https://leetcode.com/problems/unique-paths/" target="_blank" rel="noopener noreferrer">62. Unique Paths</a>
- <a href="https://leetcode.com/problems/unique-paths-ii/" target="_blank" rel="noopener noreferrer">63. Unique Paths II</a>
- <a href="https://leetcode.com/problems/minimum-path-sum/" target="_blank" rel="noopener noreferrer">64. Minimum Path Sum</a>
- <a href="https://leetcode.com/problems/triangle/" target="_blank" rel="noopener noreferrer">120. Triangle</a>
- <a href="https://leetcode.com/problems/minimum-falling-path-sum/" target="_blank" rel="noopener noreferrer">931. Minimum Falling Path Sum</a>
- <a href="https://leetcode.com/problems/maximal-square/" target="_blank" rel="noopener noreferrer">221. Maximal Square</a>
- <a href="https://leetcode.com/problems/perfect-squares/" target="_blank" rel="noopener noreferrer">279. Perfect Squares</a>
- <a href="https://leetcode.com/problems/longest-common-subsequence/" target="_blank" rel="noopener noreferrer">1143. Longest Common Subsequence</a>
- <a href="https://leetcode.com/problems/best-time-to-buy-and-sell-stock-with-cooldown/" target="_blank" rel="noopener noreferrer">309. Best Time to Buy and Sell Stock with Cooldown</a>
- <a href="https://leetcode.com/problems/coin-change-ii/" target="_blank" rel="noopener noreferrer">518. Coin Change II</a>
- <a href="https://leetcode.com/problems/target-sum/" target="_blank" rel="noopener noreferrer">494. Target Sum</a>
- <a href="https://leetcode.com/problems/ones-and-zeroes/" target="_blank" rel="noopener noreferrer">474. Ones and Zeroes</a>
- <a href="https://leetcode.com/problems/interleaving-string/" target="_blank" rel="noopener noreferrer">97. Interleaving String</a>
- <a href="https://leetcode.com/problems/edit-distance/" target="_blank" rel="noopener noreferrer">72. Edit Distance</a>
- <a href="https://leetcode.com/problems/stone-game/" target="_blank" rel="noopener noreferrer">877. Stone Game</a>

**Hard (9)**

- <a href="https://leetcode.com/problems/longest-increasing-path-in-a-matrix/" target="_blank" rel="noopener noreferrer">329. Longest Increasing Path in a Matrix</a>
- <a href="https://leetcode.com/problems/distinct-subsequences/" target="_blank" rel="noopener noreferrer">115. Distinct Subsequences</a>
- <a href="https://leetcode.com/problems/russian-doll-envelopes/" target="_blank" rel="noopener noreferrer">354. Russian Doll Envelopes</a>
- <a href="https://leetcode.com/problems/burst-balloons/" target="_blank" rel="noopener noreferrer">312. Burst Balloons</a>
- <a href="https://leetcode.com/problems/regular-expression-matching/" target="_blank" rel="noopener noreferrer">10. Regular Expression Matching</a>
- <a href="https://leetcode.com/problems/wildcard-matching/" target="_blank" rel="noopener noreferrer">44. Wildcard Matching</a>
- <a href="https://leetcode.com/problems/longest-valid-parentheses/" target="_blank" rel="noopener noreferrer">32. Longest Valid Parentheses</a>
- <a href="https://leetcode.com/problems/best-time-to-buy-and-sell-stock-iv/" target="_blank" rel="noopener noreferrer">188. Best Time to Buy and Sell Stock IV</a>
- <a href="https://leetcode.com/problems/super-egg-drop/" target="_blank" rel="noopener noreferrer">887. Super Egg Drop</a>

## Readiness check

Given a new problem, state the DP state, transition, base cases, and evaluation order, compute its time and space, and then reduce its space.

## Related topics

[Recursion](/technical-foundations/coding-and-problem-solving/recursion/) · [Backtracking](/technical-foundations/coding-and-problem-solving/backtracking/) · [Greedy algorithms](/technical-foundations/coding-and-problem-solving/greedy-algorithms/) · [Binary search](/technical-foundations/coding-and-problem-solving/binary-search/)

[Back to Coding and problem solving](/technical-foundations/coding-and-problem-solving/)

_Resources reviewed: December 12, 2026._

