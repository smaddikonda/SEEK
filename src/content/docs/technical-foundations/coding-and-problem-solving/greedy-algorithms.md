---
title: "Greedy algorithms"
description: "Concepts, resources, and practice for greedy algorithms."
sidebar:
  order: 23
---

## Definition

A greedy algorithm builds a solution by repeatedly taking the choice that looks best right now and never reconsidering it. It is fast and simple when it works, but it fails on many problems, so the argument for why it works matters more than the code.

Two arguments are common. The exchange argument shows that any optimal solution can be changed to include the greedy choice without getting worse, so some optimal solution starts with it. The stays-ahead argument shows that after each step the greedy solution is at least as good as any other partial solution. A problem suits a greedy approach when it has the greedy-choice property, where a local choice is part of an optimal solution, and optimal substructure, where the rest is the same problem on what remains.

Common patterns include sorting and then scanning, as in interval scheduling by earliest end time; keeping a running best, as in jump game and maximum subarray; using a heap to pick the best available item, as in task scheduling and Huffman coding; and matching, such as pairing the smallest requirement with the smallest supply. Try a counterexample first: if a small input breaks the rule, switch to dynamic programming.

Coin change is the standard warning. Taking the largest coin first works for some coin systems and fails for others, so check the structure before trusting the rule.

## Why it matters

Greedy solutions are the shortest and fastest when valid, and recognizing where they fail is a core judgment.

## What to know

- [ ] The greedy-choice property and optimal substructure
- [ ] Exchange and stays-ahead arguments
- [ ] Interval scheduling and earliest-end-time selection
- [ ] Running-best and reachability scans
- [ ] Heap-based greedy choices
- [ ] Matching and assignment patterns
- [ ] Finding counterexamples
- [ ] When greedy fails and dynamic programming is needed

## Depth and priority

**Depth:** Defend. **Priority:** Core for this track. **Prerequisites:** Sorting and selection.

## Learn

Choose a route through these resources; this is a menu, not a requirement to complete every item. Begin with an explanation, watch the two contrasting examples, then use the written material to close checklist gaps.

- **Video · NeetCode:** [Jump Game](https://www.youtube.com/watch?v=Yan0cv2cLy8) — Watch the derivation and trace before the implementation; pause to explain the invariant and complexity yourself.
- **Video · NeetCode:** [Non Overlapping Intervals](https://www.youtube.com/watch?v=nONCGxWoUfM) — Watch the derivation and trace before the implementation; pause to explain the invariant and complexity yourself.
- **Read · tutorial:** [Princeton: Minimum Spanning Trees](https://algs4.cs.princeton.edu/43mst/) — Read the cut property as a concrete proof that a greedy edge choice is safe.
- **Read · tutorial:** [USACO Guide: Greedy Algorithms with Sorting](https://usaco.guide/silver/greedy-sorting/) — Use exchange arguments for sorted choices and test tempting alternatives.
- **Worked tutorial · NeetCode:** [Gas Station](https://neetcode.io/solutions/gas-station) — Compare the illustrated approaches and complexity, then reconstruct the solution without the code. Some practice features may require an account.
- **Worked tutorial · NeetCode:** [Partition Labels](https://neetcode.io/solutions/partition-labels) — Compare the illustrated approaches and complexity, then reconstruct the solution without the code. Some practice features may require an account.
- **Primary:** [Algorithms (Jeff Erickson) — Greedy Algorithms](https://jeffe.cs.illinois.edu/teaching/algorithms/book/04-greedy.pdf) — Study greedy algorithms and the proofs that justify them. <a class="resource-details" href="/start-here/resource-catalog/#jeffe-greedy" aria-label="Resource details for Algorithms (Jeff Erickson) — Greedy Algorithms">Resource details</a>
- **Reference implementation · NeetCode:** [Jump Game in Python](https://github.com/neetcode-gh/leetcode/blob/main/python/0055-jump-game.py) — Trace variable updates on empty/minimal and adversarial inputs; justify each boundary rather than copying the implementation.

## Practice

- Give a counterexample that shows the largest-coin-first rule fails for some coin systems.
- Write an exchange argument for scheduling the maximum number of non-overlapping intervals.

**22 problems on LeetCode**, grouped by difficulty. Each link opens in a new tab.

**Easy (3)**

- <a href="https://leetcode.com/problems/assign-cookies/" target="_blank" rel="noopener noreferrer">455. Assign Cookies</a>
- <a href="https://leetcode.com/problems/lemonade-change/" target="_blank" rel="noopener noreferrer">860. Lemonade Change</a>
- <a href="https://leetcode.com/problems/is-subsequence/" target="_blank" rel="noopener noreferrer">392. Is Subsequence</a>

**Medium (18)**

- <a href="https://leetcode.com/problems/best-time-to-buy-and-sell-stock-ii/" target="_blank" rel="noopener noreferrer">122. Best Time to Buy and Sell Stock II</a>
- <a href="https://leetcode.com/problems/maximum-subarray/" target="_blank" rel="noopener noreferrer">53. Maximum Subarray</a>
- <a href="https://leetcode.com/problems/jump-game/" target="_blank" rel="noopener noreferrer">55. Jump Game</a>
- <a href="https://leetcode.com/problems/jump-game-ii/" target="_blank" rel="noopener noreferrer">45. Jump Game II</a>
- <a href="https://leetcode.com/problems/gas-station/" target="_blank" rel="noopener noreferrer">134. Gas Station</a>
- <a href="https://leetcode.com/problems/hand-of-straights/" target="_blank" rel="noopener noreferrer">846. Hand of Straights</a>
- <a href="https://leetcode.com/problems/merge-triplets-to-form-target-triplet/" target="_blank" rel="noopener noreferrer">1899. Merge Triplets to Form Target Triplet</a>
- <a href="https://leetcode.com/problems/partition-labels/" target="_blank" rel="noopener noreferrer">763. Partition Labels</a>
- <a href="https://leetcode.com/problems/valid-parenthesis-string/" target="_blank" rel="noopener noreferrer">678. Valid Parenthesis String</a>
- <a href="https://leetcode.com/problems/non-overlapping-intervals/" target="_blank" rel="noopener noreferrer">435. Non-overlapping Intervals</a>
- <a href="https://leetcode.com/problems/minimum-number-of-arrows-to-burst-balloons/" target="_blank" rel="noopener noreferrer">452. Minimum Number of Arrows to Burst Balloons</a>
- <a href="https://leetcode.com/problems/boats-to-save-people/" target="_blank" rel="noopener noreferrer">881. Boats to Save People</a>
- <a href="https://leetcode.com/problems/two-city-scheduling/" target="_blank" rel="noopener noreferrer">1029. Two City Scheduling</a>
- <a href="https://leetcode.com/problems/queue-reconstruction-by-height/" target="_blank" rel="noopener noreferrer">406. Queue Reconstruction by Height</a>
- <a href="https://leetcode.com/problems/wiggle-subsequence/" target="_blank" rel="noopener noreferrer">376. Wiggle Subsequence</a>
- <a href="https://leetcode.com/problems/remove-k-digits/" target="_blank" rel="noopener noreferrer">402. Remove K Digits</a>
- <a href="https://leetcode.com/problems/task-scheduler/" target="_blank" rel="noopener noreferrer">621. Task Scheduler</a>
- <a href="https://leetcode.com/problems/reorganize-string/" target="_blank" rel="noopener noreferrer">767. Reorganize String</a>

**Hard (1)**

- <a href="https://leetcode.com/problems/candy/" target="_blank" rel="noopener noreferrer">135. Candy</a>

## Readiness check

For a new problem, state a greedy rule, argue why it is safe with an exchange or stays-ahead argument, and find a counterexample if it is not.

## Related topics

[Intervals](/technical-foundations/coding-and-problem-solving/intervals/) · [Dynamic programming](/technical-foundations/coding-and-problem-solving/dynamic-programming/) · [Heaps](/technical-foundations/coding-and-problem-solving/heaps/)

[Back to Coding and problem solving](/technical-foundations/coding-and-problem-solving/)

_Resources reviewed: December 12, 2026._

