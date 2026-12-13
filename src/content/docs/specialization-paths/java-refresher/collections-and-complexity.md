---
title: "Java collections and complexity"
description: "An inappropriate queue or ordered map can change both correctness and performance."
sidebar:
  order: 2
---

## Definition

Java collection interfaces describe access and ordering contracts; implementations provide different complexity and mutation behavior. Select the structure from required operations rather than memorizing a single default container.

## Why it matters

An inappropriate queue or ordered map can change both correctness and performance.

## What to know

- [ ] ArrayList, HashMap, HashSet, and implementation costs
- [ ] ArrayDeque for stack/queue; PriorityQueue for extremal access
- [ ] TreeMap/TreeSet ordering and range queries
- [ ] Iteration order, null rules, unmodifiable factories, and safe mutation

## Depth and priority

**Depth:** Implement. **Priority:** Core. **Prerequisites:** Basic programming and a runnable Java environment; confirm version support.

## Learn

Free reading and videos. Allow roughly 10–20 minutes per selected reading (editorial estimate). Use the indicated sections; older videos explain concepts, while current documentation and your pinned runtime govern APIs.

- **Worked guide:** [Dev.java: Collection organization](https://dev.java/learn/api/collections-and-streams/collections-framework/organization/) — Compare List, Set, Queue, and Map contracts.
- **Worked guide:** [Dev.java: Lists](https://dev.java/learn/api/collections-and-streams/collections-framework/lists/) — Select access, insertion, and traversal behavior.
- **Worked guide:** [Dev.java: Sets](https://dev.java/learn/api/collections-and-streams/collections-framework/sets/) — Compare uniqueness, ordering, and sorted sets.
- **Worked guide:** [Dev.java: Stacks and queues](https://dev.java/learn/api/collections-and-streams/collections-framework/stacks-queues/) — Use deque operations rather than legacy Stack.
- **Worked guide:** [Dev.java: Maps](https://dev.java/learn/api/collections-and-streams/collections-framework/maps/) — Read key lookup, updates, and iteration.
- **Selected API examples:** [Java API: PriorityQueue](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/PriorityQueue.html) — Read ordering, offer/poll, and iteration guarantees.
- **YouTube video:** [Coding with John: Map and HashMap](https://www.youtube.com/watch?v=H62Jfv1DJlU) — Follow lookup, updates, and key behavior.
- **YouTube video:** [Coding with John: Set and HashSet](https://www.youtube.com/watch?v=QvHBHuuddYk) — Compare uniqueness and membership.

## Practice

- Use ArrayDeque for BFS and a stack traversal.
- Compare HashMap and TreeMap for a range-query task.
- Explain why heap iteration does not return globally sorted data.

## Readiness check

Choose structures by operation requirements and implement them with correct ordering and mutation assumptions.

## Related topics

[Java sorting and comparators](/specialization-paths/java-refresher/sorting-and-comparators/) · [Java equality, hashing, and mutation](/specialization-paths/java-refresher/equality-hashing-and-mutation/) · [Java implementation milestone](/specialization-paths/java-refresher/implementation-milestone/)

[Back to Java refresher](/specialization-paths/java-refresher/)

_Resources reviewed: December 12, 2026._
