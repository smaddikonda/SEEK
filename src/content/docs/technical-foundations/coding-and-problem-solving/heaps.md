---
title: "Heaps"
description: "Concepts, resources, and practice for heaps."
sidebar:
  order: 15
---

## Definition

A heap, or priority queue, gives fast access to the smallest (min-heap) or largest (max-heap) element. A binary heap stores a complete binary tree in an array, with each parent no larger than its children in a min-heap. Peeking at the top takes constant time, and push and pop take logarithmic time. Building a heap from n items takes linear time.

Heaps fit problems where the extreme item matters repeatedly while the collection changes. Top k: keep a heap of size k, and compare each new item with the top, which gives O(n log k). Merging k sorted lists: keep one candidate from each list in a min-heap. Scheduling and simulation: always process the earliest or cheapest item. Running median: use a max-heap for the lower half and a min-heap for the upper half. Dijkstra’s algorithm uses a heap to choose the next closest node.

Most standard libraries provide a min-heap only, such as Python’s heapq, so you simulate a max-heap by negating values or supplying a comparator. Heaps do not support efficient search or removal of arbitrary elements, so a common workaround is lazy deletion: leave stale entries and discard them when they reach the top.

For the top k largest items, use a min-heap of size k: its top is the smallest of the k largest, and the first item to be evicted.

## Why it matters

Top-k, scheduling, merging, and shortest-path problems depend on efficient priority access.

## What to know

- [ ] Binary heap structure and array indexing
- [ ] Push, pop, peek, and heapify costs
- [ ] Min-heap versus max-heap and how to simulate each
- [ ] Top-k with a heap of size k
- [ ] k-way merge
- [ ] Two heaps for a running median
- [ ] Lazy deletion
- [ ] Heap sort and its trade-offs

## Depth and priority

**Depth:** Implement. **Priority:** Core for this track. **Prerequisites:** Sorting and selection.

## Learn

Choose a route through these resources; this is a menu, not a requirement to complete every item. Begin with an explanation, watch the two contrasting examples, then use the written material to close checklist gaps.

- **Video · NeetCode:** [Kth Largest Element in a Stream](https://www.youtube.com/watch?v=hOjcdrqMoQ8) — Watch the derivation and trace before the implementation; pause to explain the invariant and complexity yourself.
- **Video · NeetCode:** [Find Median From Data Stream](https://www.youtube.com/watch?v=itmhHWaHupI) — Watch the derivation and trace before the implementation; pause to explain the invariant and complexity yourself.
- **Read · tutorial:** [VisuAlgo: Binary Heap](https://visualgo.net/en/heap) — Step through heapify, insertion, extraction, and the array representation.
- **Read · tutorial:** [Open Data Structures: BinaryHeap](https://opendatastructures.org/ods-python/10_1_BinaryHeap_Implicit_Bi.html) — Study sift-up/sift-down and linear-time construction.
- **Worked tutorial · NeetCode:** [Merge K Sorted Lists](https://neetcode.io/solutions/merge-k-sorted-lists) — Compare the illustrated approaches and complexity, then reconstruct the solution without the code. Some practice features may require an account.
- **Worked tutorial · NeetCode:** [Task Scheduler](https://neetcode.io/solutions/task-scheduler) — Compare the illustrated approaches and complexity, then reconstruct the solution without the code. Some practice features may require an account.
- **Primary:** [Algorithms, 4th ed. (Sedgewick and Wayne) — 2.4 Priority Queues](https://algs4.cs.princeton.edu/24pq/) — Study priority queues and binary heaps, including heap sort. <a class="resource-details" href="/start-here/resource-catalog/#algs4-pq" aria-label="Resource details for Algorithms, 4th ed. (Sedgewick and Wayne) — 2.4 Priority Queues">Resource details</a>
- **Complementary:** [heapq — Heap queue algorithm (Python documentation)](https://docs.python.org/3/library/heapq.html) — Check the heap API in Python, including how to simulate a max-heap. <a class="resource-details" href="/start-here/resource-catalog/#python-heapq" aria-label="Resource details for heapq — Heap queue algorithm (Python documentation)">Resource details</a>

## Practice

- Implement a binary min-heap with push and pop and test the sift operations.
- Explain why a min-heap of size k is the right tool for the k largest elements.

**25 problems on LeetCode**, grouped by difficulty. Each link opens in a new tab.

**Easy (3)**

- <a href="https://leetcode.com/problems/last-stone-weight/" target="_blank" rel="noopener noreferrer">1046. Last Stone Weight</a>
- <a href="https://leetcode.com/problems/kth-largest-element-in-a-stream/" target="_blank" rel="noopener noreferrer">703. Kth Largest Element in a Stream</a>
- <a href="https://leetcode.com/problems/relative-ranks/" target="_blank" rel="noopener noreferrer">506. Relative Ranks</a>

**Medium (15)**

- <a href="https://leetcode.com/problems/top-k-frequent-words/" target="_blank" rel="noopener noreferrer">692. Top K Frequent Words</a>
- <a href="https://leetcode.com/problems/k-closest-points-to-origin/" target="_blank" rel="noopener noreferrer">973. K Closest Points to Origin</a>
- <a href="https://leetcode.com/problems/kth-largest-element-in-an-array/" target="_blank" rel="noopener noreferrer">215. Kth Largest Element in an Array</a>
- <a href="https://leetcode.com/problems/top-k-frequent-elements/" target="_blank" rel="noopener noreferrer">347. Top K Frequent Elements</a>
- <a href="https://leetcode.com/problems/reorganize-string/" target="_blank" rel="noopener noreferrer">767. Reorganize String</a>
- <a href="https://leetcode.com/problems/task-scheduler/" target="_blank" rel="noopener noreferrer">621. Task Scheduler</a>
- <a href="https://leetcode.com/problems/seat-reservation-manager/" target="_blank" rel="noopener noreferrer">1845. Seat Reservation Manager</a>
- <a href="https://leetcode.com/problems/single-threaded-cpu/" target="_blank" rel="noopener noreferrer">1834. Single-Threaded CPU</a>
- <a href="https://leetcode.com/problems/furthest-building-you-can-reach/" target="_blank" rel="noopener noreferrer">1642. Furthest Building You Can Reach</a>
- <a href="https://leetcode.com/problems/design-twitter/" target="_blank" rel="noopener noreferrer">355. Design Twitter</a>
- <a href="https://leetcode.com/problems/find-k-pairs-with-smallest-sums/" target="_blank" rel="noopener noreferrer">373. Find K Pairs with Smallest Sums</a>
- <a href="https://leetcode.com/problems/kth-smallest-element-in-a-sorted-matrix/" target="_blank" rel="noopener noreferrer">378. Kth Smallest Element in a Sorted Matrix</a>
- <a href="https://leetcode.com/problems/ugly-number-ii/" target="_blank" rel="noopener noreferrer">264. Ugly Number II</a>
- <a href="https://leetcode.com/problems/super-ugly-number/" target="_blank" rel="noopener noreferrer">313. Super Ugly Number</a>
- <a href="https://leetcode.com/problems/car-pooling/" target="_blank" rel="noopener noreferrer">1094. Car Pooling</a>

**Hard (7)**

- <a href="https://leetcode.com/problems/meeting-rooms-iii/" target="_blank" rel="noopener noreferrer">2402. Meeting Rooms III</a>
- <a href="https://leetcode.com/problems/merge-k-sorted-lists/" target="_blank" rel="noopener noreferrer">23. Merge k Sorted Lists</a>
- <a href="https://leetcode.com/problems/find-median-from-data-stream/" target="_blank" rel="noopener noreferrer">295. Find Median from Data Stream</a>
- <a href="https://leetcode.com/problems/sliding-window-median/" target="_blank" rel="noopener noreferrer">480. Sliding Window Median</a>
- <a href="https://leetcode.com/problems/ipo/" target="_blank" rel="noopener noreferrer">502. IPO</a>
- <a href="https://leetcode.com/problems/maximum-performance-of-a-team/" target="_blank" rel="noopener noreferrer">1383. Maximum Performance of a Team</a>
- <a href="https://leetcode.com/problems/smallest-range-covering-elements-from-k-lists/" target="_blank" rel="noopener noreferrer">632. Smallest Range Covering Elements from K Lists</a>

## Readiness check

Select the correct heap for a top-k or merge problem, state the cost, and implement push and pop from scratch.

## Related topics

[Sorting and selection](/technical-foundations/coding-and-problem-solving/sorting-and-selection/) · [Shortest paths](/technical-foundations/coding-and-problem-solving/shortest-paths/) · [Linked lists](/technical-foundations/coding-and-problem-solving/linked-lists/)

[Back to Coding and problem solving](/technical-foundations/coding-and-problem-solving/)

_Resources reviewed: December 12, 2026._

