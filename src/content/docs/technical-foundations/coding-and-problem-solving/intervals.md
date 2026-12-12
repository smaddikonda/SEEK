---
title: "Intervals"
description: "Concepts, resources, and practice for intervals."
sidebar:
  order: 8
---

## Definition

An interval is a pair of endpoints on a line, such as a meeting time or a range of IDs. Interval problems ask whether ranges overlap, how to merge them, how many overlap at once, or how to choose a largest set that does not overlap.

Most solutions start by sorting. Sorting by start lets you sweep left to right, merging an interval into the previous one when it begins before the previous one ends. Sorting by end suits the greedy choice for scheduling the most non-overlapping intervals: keep the one that ends first, then continue. A sweep line turns endpoints into events, +1 at a start and -1 at an end, so a running count gives the number of overlapping intervals at any time. A min-heap of end times gives the number of rooms needed.

Decide up front whether endpoints are inclusive or exclusive, because two intervals that touch at one point overlap in one convention and not in the other. Check the cases of nested intervals, identical intervals, and intervals that share an endpoint.

When the intervals form a set that changes over time, such as a calendar that accepts bookings, an ordered map or a tree keyed by start keeps lookups fast.

## Why it matters

Scheduling, calendars, resource allocation, and range merging all reduce to interval reasoning.

## What to know

- [ ] Overlap tests and inclusive versus exclusive endpoints
- [ ] Sorting by start or by end, and what each makes possible
- [ ] Merging and inserting intervals in a sorted list
- [ ] The greedy choice for maximum non-overlapping intervals
- [ ] Sweep line with start and end events
- [ ] Heaps for the number of simultaneous intervals
- [ ] Ordered maps for dynamic calendars

## Depth and priority

**Depth:** Implement. **Priority:** Core for this track. **Prerequisites:** Sorting and selection.

## Learn

Choose a route through these resources; this is a menu, not a requirement to complete every item. Begin with an explanation, watch the two contrasting examples, then use the written material to close checklist gaps.

- **Video · NeetCode:** [Merge Intervals](https://www.youtube.com/watch?v=44H3cEC2fFM) — Watch the derivation and trace before the implementation; pause to explain the invariant and complexity yourself.
- **Video · NeetCode:** [Meeting Rooms II](https://www.youtube.com/watch?v=FdzJmTCVyJU) — Watch the derivation and trace before the implementation; pause to explain the invariant and complexity yourself.
- **Read · tutorial:** [USACO Guide: Sweep Line](https://usaco.guide/plat/sweep-line/) — Start with interval events and active counts; leave the geometric extensions optional.
- **Read · tutorial:** [Princeton: Priority Queues](https://algs4.cs.princeton.edu/24pq/) — Focus on min-heaps for the earliest finishing active interval.
- **Worked tutorial · NeetCode:** [Insert Interval](https://neetcode.io/solutions/insert-interval) — Compare the illustrated approaches and complexity, then reconstruct the solution without the code. Some practice features may require an account.
- **Worked tutorial · NeetCode:** [Non Overlapping Intervals](https://neetcode.io/solutions/non-overlapping-intervals) — Compare the illustrated approaches and complexity, then reconstruct the solution without the code. Some practice features may require an account.
- **Primary:** [Algorithms (Jeff Erickson) — Greedy Algorithms](https://jeffe.cs.illinois.edu/teaching/algorithms/book/04-greedy.pdf) — Read the interval-scheduling analysis in the greedy-algorithms chapter. <a class="resource-details" href="/start-here/resource-catalog/#jeffe-greedy" aria-label="Resource details for Algorithms (Jeff Erickson) — Greedy Algorithms">Resource details</a>
- **Reference implementation · NeetCode:** [Merge Intervals in Python](https://github.com/neetcode-gh/leetcode/blob/main/python/0056-merge-intervals.py) — Trace variable updates on empty/minimal and adversarial inputs; justify each boundary rather than copying the implementation.

## Practice

- List the cases to test for merging intervals, including touching and nested ones.
- Explain why sorting by end time, not start, gives the greedy answer for scheduling.

**17 problems on LeetCode**, grouped by difficulty. Each link opens in a new tab.

**Easy (1)**

- <a href="https://leetcode.com/problems/summary-ranges/" target="_blank" rel="noopener noreferrer">228. Summary Ranges</a>

**Medium (11)**

- <a href="https://leetcode.com/problems/merge-intervals/" target="_blank" rel="noopener noreferrer">56. Merge Intervals</a>
- <a href="https://leetcode.com/problems/insert-interval/" target="_blank" rel="noopener noreferrer">57. Insert Interval</a>
- <a href="https://leetcode.com/problems/non-overlapping-intervals/" target="_blank" rel="noopener noreferrer">435. Non-overlapping Intervals</a>
- <a href="https://leetcode.com/problems/minimum-number-of-arrows-to-burst-balloons/" target="_blank" rel="noopener noreferrer">452. Minimum Number of Arrows to Burst Balloons</a>
- <a href="https://leetcode.com/problems/interval-list-intersections/" target="_blank" rel="noopener noreferrer">986. Interval List Intersections</a>
- <a href="https://leetcode.com/problems/remove-covered-intervals/" target="_blank" rel="noopener noreferrer">1288. Remove Covered Intervals</a>
- <a href="https://leetcode.com/problems/my-calendar-i/" target="_blank" rel="noopener noreferrer">729. My Calendar I</a>
- <a href="https://leetcode.com/problems/my-calendar-ii/" target="_blank" rel="noopener noreferrer">731. My Calendar II</a>
- <a href="https://leetcode.com/problems/car-pooling/" target="_blank" rel="noopener noreferrer">1094. Car Pooling</a>
- <a href="https://leetcode.com/problems/video-stitching/" target="_blank" rel="noopener noreferrer">1024. Video Stitching</a>
- <a href="https://leetcode.com/problems/partition-labels/" target="_blank" rel="noopener noreferrer">763. Partition Labels</a>

**Hard (5)**

- <a href="https://leetcode.com/problems/meeting-rooms-iii/" target="_blank" rel="noopener noreferrer">2402. Meeting Rooms III</a>
- <a href="https://leetcode.com/problems/my-calendar-iii/" target="_blank" rel="noopener noreferrer">732. My Calendar III</a>
- <a href="https://leetcode.com/problems/data-stream-as-disjoint-intervals/" target="_blank" rel="noopener noreferrer">352. Data Stream as Disjoint Intervals</a>
- <a href="https://leetcode.com/problems/the-skyline-problem/" target="_blank" rel="noopener noreferrer">218. The Skyline Problem</a>
- <a href="https://leetcode.com/problems/minimum-interval-to-include-each-query/" target="_blank" rel="noopener noreferrer">1851. Minimum Interval to Include Each Query</a>

## Readiness check

For an interval problem, choose the sort key, justify it, and state how touching, nested, and identical intervals are handled.

## Related topics

[Sorting and selection](/technical-foundations/coding-and-problem-solving/sorting-and-selection/) · [Greedy algorithms](/technical-foundations/coding-and-problem-solving/greedy-algorithms/) · [Heaps](/technical-foundations/coding-and-problem-solving/heaps/)

[Back to Coding and problem solving](/technical-foundations/coding-and-problem-solving/)

_Resources reviewed: December 12, 2026._

