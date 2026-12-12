---
title: "Linked lists"
description: "Concepts, resources, and practice for linked lists."
sidebar:
  order: 9
---

## Definition

A linked list stores elements in nodes that each hold a value and a pointer to the next node. A doubly linked list also stores a pointer to the previous node. Inserting or removing a node is constant time once you have a reference to it, but reaching a position takes linear time, and there is no indexed access.

Linked-list problems mostly test careful pointer handling. A dummy head node removes special cases for operating on the first node. Reversing a list uses three references: previous, current, and next, updated in a fixed order. Fast and slow pointers find the middle, detect a cycle, and locate the start of a cycle. Splitting, merging, and reordering combine these moves.

Draw the nodes and arrows before writing code, and update pointers in an order that never loses a reference. Handle an empty list, a single node, and operations at the head and the tail. In languages with manual memory management, also decide who frees removed nodes.

A hash map combined with a doubly linked list gives structures with constant-time access and ordered eviction, such as an LRU cache.

## Why it matters

Pointer manipulation tests precision, and linked lists underpin queues, caches, and many interview classics.

## What to know

- [ ] Singly and doubly linked nodes, and head and tail handling
- [ ] Dummy nodes to unify edge cases
- [ ] In-place reversal and partial reversal
- [ ] Fast and slow pointers: middle, cycle detection, cycle start
- [ ] Merging and splitting sorted lists
- [ ] Combining a hash map with a doubly linked list
- [ ] Complexity compared with arrays

## Depth and priority

**Depth:** Implement. **Priority:** Core for this track. **Prerequisites:** Arrays and strings.

## Learn

Choose a route through these resources; this is a menu, not a requirement to complete every item. Begin with an explanation, watch the two contrasting examples, then use the written material to close checklist gaps.

- **Video · NeetCode:** [Reverse Linked List](https://www.youtube.com/watch?v=G0_I-ZF0S38) — Watch the derivation and trace before the implementation; pause to explain the invariant and complexity yourself.
- **Video · NeetCode:** [Linked List Cycle](https://www.youtube.com/watch?v=gBTe7lFR3vc) — Watch the derivation and trace before the implementation; pause to explain the invariant and complexity yourself.
- **Read · tutorial:** [Open Data Structures: Singly Linked Lists](https://opendatastructures.org/ods-python/3_1_SLList_Singly_Linked_Li.html) — Trace head and tail pointers, insertion, removal, and the empty-list boundary case.
- **Read · tutorial:** [Open Data Structures: Doubly Linked Lists](https://opendatastructures.org/ods-python/3_2_DLList_Doubly_Linked_Li.html) — Study bidirectional pointers, a dummy node, and constant-time removal when a node is known.
- **Worked tutorial · NeetCode:** [Merge Two Sorted Lists](https://neetcode.io/solutions/merge-two-sorted-lists) — Compare the illustrated approaches and complexity, then reconstruct the solution without the code. Some practice features may require an account.
- **Worked tutorial · NeetCode:** [LRU Cache](https://neetcode.io/solutions/lru-cache) — Compare the illustrated approaches and complexity, then reconstruct the solution without the code. Some practice features may require an account.
- **Primary:** [Algorithms, 4th ed. (Sedgewick and Wayne) — 1.3 Bags, Queues, and Stacks](https://algs4.cs.princeton.edu/13stacks/) — Study linked lists as the building block for bags, queues, and stacks. <a class="resource-details" href="/start-here/resource-catalog/#algs4-stacks" aria-label="Resource details for Algorithms, 4th ed. (Sedgewick and Wayne) — 1.3 Bags, Queues, and Stacks">Resource details</a>
- **Reference implementation · NeetCode:** [Reverse Linked List in Python](https://github.com/neetcode-gh/leetcode/blob/main/python/0206-reverse-linked-list.py) — Trace variable updates on empty/minimal and adversarial inputs; justify each boundary rather than copying the implementation.

## Practice

- Reverse a list iteratively and recursively and compare their space use.
- Explain how Floyd’s cycle detection finds the start of the cycle.

**27 problems on LeetCode**, grouped by difficulty. Each link opens in a new tab.

**Easy (8)**

- <a href="https://leetcode.com/problems/reverse-linked-list/" target="_blank" rel="noopener noreferrer">206. Reverse Linked List</a>
- <a href="https://leetcode.com/problems/merge-two-sorted-lists/" target="_blank" rel="noopener noreferrer">21. Merge Two Sorted Lists</a>
- <a href="https://leetcode.com/problems/linked-list-cycle/" target="_blank" rel="noopener noreferrer">141. Linked List Cycle</a>
- <a href="https://leetcode.com/problems/middle-of-the-linked-list/" target="_blank" rel="noopener noreferrer">876. Middle of the Linked List</a>
- <a href="https://leetcode.com/problems/palindrome-linked-list/" target="_blank" rel="noopener noreferrer">234. Palindrome Linked List</a>
- <a href="https://leetcode.com/problems/remove-linked-list-elements/" target="_blank" rel="noopener noreferrer">203. Remove Linked List Elements</a>
- <a href="https://leetcode.com/problems/intersection-of-two-linked-lists/" target="_blank" rel="noopener noreferrer">160. Intersection of Two Linked Lists</a>
- <a href="https://leetcode.com/problems/remove-duplicates-from-sorted-list/" target="_blank" rel="noopener noreferrer">83. Remove Duplicates from Sorted List</a>

**Medium (16)**

- <a href="https://leetcode.com/problems/delete-node-in-a-linked-list/" target="_blank" rel="noopener noreferrer">237. Delete Node in a Linked List</a>
- <a href="https://leetcode.com/problems/remove-nth-node-from-end-of-list/" target="_blank" rel="noopener noreferrer">19. Remove Nth Node From End of List</a>
- <a href="https://leetcode.com/problems/reorder-list/" target="_blank" rel="noopener noreferrer">143. Reorder List</a>
- <a href="https://leetcode.com/problems/add-two-numbers/" target="_blank" rel="noopener noreferrer">2. Add Two Numbers</a>
- <a href="https://leetcode.com/problems/linked-list-cycle-ii/" target="_blank" rel="noopener noreferrer">142. Linked List Cycle II</a>
- <a href="https://leetcode.com/problems/odd-even-linked-list/" target="_blank" rel="noopener noreferrer">328. Odd Even Linked List</a>
- <a href="https://leetcode.com/problems/swap-nodes-in-pairs/" target="_blank" rel="noopener noreferrer">24. Swap Nodes in Pairs</a>
- <a href="https://leetcode.com/problems/partition-list/" target="_blank" rel="noopener noreferrer">86. Partition List</a>
- <a href="https://leetcode.com/problems/reverse-linked-list-ii/" target="_blank" rel="noopener noreferrer">92. Reverse Linked List II</a>
- <a href="https://leetcode.com/problems/rotate-list/" target="_blank" rel="noopener noreferrer">61. Rotate List</a>
- <a href="https://leetcode.com/problems/remove-duplicates-from-sorted-list-ii/" target="_blank" rel="noopener noreferrer">82. Remove Duplicates from Sorted List II</a>
- <a href="https://leetcode.com/problems/sort-list/" target="_blank" rel="noopener noreferrer">148. Sort List</a>
- <a href="https://leetcode.com/problems/copy-list-with-random-pointer/" target="_blank" rel="noopener noreferrer">138. Copy List with Random Pointer</a>
- <a href="https://leetcode.com/problems/find-the-duplicate-number/" target="_blank" rel="noopener noreferrer">287. Find the Duplicate Number</a>
- <a href="https://leetcode.com/problems/flatten-a-multilevel-doubly-linked-list/" target="_blank" rel="noopener noreferrer">430. Flatten a Multilevel Doubly Linked List</a>
- <a href="https://leetcode.com/problems/lru-cache/" target="_blank" rel="noopener noreferrer">146. LRU Cache</a>

**Hard (3)**

- <a href="https://leetcode.com/problems/reverse-nodes-in-k-group/" target="_blank" rel="noopener noreferrer">25. Reverse Nodes in k-Group</a>
- <a href="https://leetcode.com/problems/merge-k-sorted-lists/" target="_blank" rel="noopener noreferrer">23. Merge k Sorted Lists</a>
- <a href="https://leetcode.com/problems/lfu-cache/" target="_blank" rel="noopener noreferrer">460. LFU Cache</a>

## Readiness check

Reverse, merge, and detect cycles in a list on a whiteboard without losing a node, and test the empty and single-node cases.

## Related topics

[Stacks and queues](/technical-foundations/coding-and-problem-solving/stacks-and-queues/) · [Hashing](/technical-foundations/coding-and-problem-solving/hashing/) · [Heaps](/technical-foundations/coding-and-problem-solving/heaps/)

[Back to Coding and problem solving](/technical-foundations/coding-and-problem-solving/)

_Resources reviewed: December 12, 2026._

