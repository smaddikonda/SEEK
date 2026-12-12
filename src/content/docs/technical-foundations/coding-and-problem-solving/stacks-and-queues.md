---
title: "Stacks and queues"
description: "Concepts, resources, and practice for stacks and queues."
sidebar:
  order: 10
---

## Definition

A stack removes the most recently added element first, and a queue removes the oldest. A deque supports both ends. All three offer constant-time insert and remove at their ends, and you can build them on arrays or linked lists.

Stacks suit nested structure and “most recent” reasoning: matching brackets, evaluating expressions, undoing operations, and converting recursion to iteration. When you read a stack-shaped problem, ask what is still open and needs to be closed in reverse order. Queues suit processing in arrival order and breadth-first traversal, where the queue holds the frontier. A deque supports sliding-window techniques that need access to both ends.

Design problems ask you to build one structure from another, such as a queue from two stacks, whose operations are amortized constant time, or a stack that also reports its minimum in constant time by storing running minimums. State the cost of each operation and whether it is worst-case or amortized.

Expressions with operators and parentheses use two stacks, one for values and one for operators, or a single stack with signs. Always handle an empty stack before you pop or peek.

## Why it matters

They appear directly in problems, and they underlie graph traversal and recursion.

## What to know

- [ ] Stack, queue, and deque operations and their costs
- [ ] Array-based and linked implementations
- [ ] Matching and nested structures with a stack
- [ ] Expression evaluation and parsing with stacks
- [ ] Building a queue from stacks and a stack from queues
- [ ] Stacks that track a running minimum or maximum
- [ ] Circular buffers for fixed-size queues

## Depth and priority

**Depth:** Implement. **Priority:** Core for this track. **Prerequisites:** Arrays and strings.

## Learn

Choose a route through these resources; this is a menu, not a requirement to complete every item. Begin with an explanation, watch the two contrasting examples, then use the written material to close checklist gaps.

- **Video · NeetCode:** [Valid Parentheses](https://www.youtube.com/watch?v=WTzjTskDFMg) — Watch the derivation and trace before the implementation; pause to explain the invariant and complexity yourself.
- **Video · NeetCode:** [Min Stack](https://www.youtube.com/watch?v=qkLl7nAwDPo) — Watch the derivation and trace before the implementation; pause to explain the invariant and complexity yourself.
- **Read · tutorial:** [Python: deque](https://docs.python.org/3/library/collections.html#collections.deque) — Compare end operations with list front-removal and bound a queue explicitly.
- **Read · tutorial:** [VisuAlgo: Linked List, Stack, Queue](https://visualgo.net/en/list) — Trace head/tail updates and stack/queue operations visually.
- **Worked tutorial · NeetCode:** [Evaluate Reverse Polish Notation](https://neetcode.io/solutions/evaluate-reverse-polish-notation) — Compare the illustrated approaches and complexity, then reconstruct the solution without the code. Some practice features may require an account.
- **Worked tutorial · NeetCode:** [Implement Stack Using Queues](https://neetcode.io/solutions/implement-stack-using-queues) — Compare the illustrated approaches and complexity, then reconstruct the solution without the code. Some practice features may require an account.
- **Primary:** [Algorithms, 4th ed. (Sedgewick and Wayne) — 1.3 Bags, Queues, and Stacks](https://algs4.cs.princeton.edu/13stacks/) — Study stacks and queues, their implementations, and uses such as expression evaluation. <a class="resource-details" href="/start-here/resource-catalog/#algs4-stacks" aria-label="Resource details for Algorithms, 4th ed. (Sedgewick and Wayne) — 1.3 Bags, Queues, and Stacks">Resource details</a>
- **Reference implementation · NeetCode:** [Valid Parentheses in Python](https://github.com/neetcode-gh/leetcode/blob/main/python/0020-valid-parentheses.py) — Trace variable updates on empty/minimal and adversarial inputs; justify each boundary rather than copying the implementation.

## Practice

- Implement a queue with two stacks and explain why its operations are amortized constant time.
- Evaluate an arithmetic expression with parentheses using a stack, and list the cases that break a naive version.

**23 problems on LeetCode**, grouped by difficulty. Each link opens in a new tab.

**Easy (6)**

- <a href="https://leetcode.com/problems/valid-parentheses/" target="_blank" rel="noopener noreferrer">20. Valid Parentheses</a>
- <a href="https://leetcode.com/problems/backspace-string-compare/" target="_blank" rel="noopener noreferrer">844. Backspace String Compare</a>
- <a href="https://leetcode.com/problems/remove-all-adjacent-duplicates-in-string/" target="_blank" rel="noopener noreferrer">1047. Remove All Adjacent Duplicates In String</a>
- <a href="https://leetcode.com/problems/implement-queue-using-stacks/" target="_blank" rel="noopener noreferrer">232. Implement Queue using Stacks</a>
- <a href="https://leetcode.com/problems/implement-stack-using-queues/" target="_blank" rel="noopener noreferrer">225. Implement Stack using Queues</a>
- <a href="https://leetcode.com/problems/number-of-recent-calls/" target="_blank" rel="noopener noreferrer">933. Number of Recent Calls</a>

**Medium (13)**

- <a href="https://leetcode.com/problems/min-stack/" target="_blank" rel="noopener noreferrer">155. Min Stack</a>
- <a href="https://leetcode.com/problems/evaluate-reverse-polish-notation/" target="_blank" rel="noopener noreferrer">150. Evaluate Reverse Polish Notation</a>
- <a href="https://leetcode.com/problems/simplify-path/" target="_blank" rel="noopener noreferrer">71. Simplify Path</a>
- <a href="https://leetcode.com/problems/decode-string/" target="_blank" rel="noopener noreferrer">394. Decode String</a>
- <a href="https://leetcode.com/problems/asteroid-collision/" target="_blank" rel="noopener noreferrer">735. Asteroid Collision</a>
- <a href="https://leetcode.com/problems/design-circular-queue/" target="_blank" rel="noopener noreferrer">622. Design Circular Queue</a>
- <a href="https://leetcode.com/problems/design-circular-deque/" target="_blank" rel="noopener noreferrer">641. Design Circular Deque</a>
- <a href="https://leetcode.com/problems/generate-parentheses/" target="_blank" rel="noopener noreferrer">22. Generate Parentheses</a>
- <a href="https://leetcode.com/problems/basic-calculator-ii/" target="_blank" rel="noopener noreferrer">227. Basic Calculator II</a>
- <a href="https://leetcode.com/problems/exclusive-time-of-functions/" target="_blank" rel="noopener noreferrer">636. Exclusive Time of Functions</a>
- <a href="https://leetcode.com/problems/online-stock-span/" target="_blank" rel="noopener noreferrer">901. Online Stock Span</a>
- <a href="https://leetcode.com/problems/daily-temperatures/" target="_blank" rel="noopener noreferrer">739. Daily Temperatures</a>
- <a href="https://leetcode.com/problems/car-fleet/" target="_blank" rel="noopener noreferrer">853. Car Fleet</a>

**Hard (4)**

- <a href="https://leetcode.com/problems/basic-calculator/" target="_blank" rel="noopener noreferrer">224. Basic Calculator</a>
- <a href="https://leetcode.com/problems/longest-valid-parentheses/" target="_blank" rel="noopener noreferrer">32. Longest Valid Parentheses</a>
- <a href="https://leetcode.com/problems/largest-rectangle-in-histogram/" target="_blank" rel="noopener noreferrer">84. Largest Rectangle in Histogram</a>
- <a href="https://leetcode.com/problems/sliding-window-maximum/" target="_blank" rel="noopener noreferrer">239. Sliding Window Maximum</a>

## Readiness check

Explain which structure fits a new problem and why, state each operation’s cost, and handle the empty case in every operation.

## Related topics

[Monotonic structures](/technical-foundations/coding-and-problem-solving/monotonic-structures/) · [BFS and DFS](/technical-foundations/coding-and-problem-solving/bfs-and-dfs/) · [Linked lists](/technical-foundations/coding-and-problem-solving/linked-lists/)

[Back to Coding and problem solving](/technical-foundations/coding-and-problem-solving/)

_Resources reviewed: December 12, 2026._

