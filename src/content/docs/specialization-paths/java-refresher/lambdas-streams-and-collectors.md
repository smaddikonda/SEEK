---
title: "Java lambdas, streams, and collectors"
description: "A concise pipeline can conceal repeated work, interference, or unsafe shared mutation."
sidebar:
  order: 8
---

## Definition

Lambdas supply behavior through functional interfaces. Streams describe lazy transformations followed by terminal operations; collectors combine results, while ordering, side effects, and parallel execution affect correctness and cost.

## Why it matters

A concise pipeline can conceal repeated work, interference, or unsafe shared mutation.

## What to know

- [ ] Functional interfaces, captured values, and method references
- [ ] Lazy intermediate versus terminal operations
- [ ] map/filter/reduce, grouping, and duplicate-key policy
- [ ] Optional, encounter order, and parallel-stream tradeoffs

## Depth and priority

**Depth:** Implement. **Priority:** Core. **Prerequisites:** Basic programming and a runnable Java environment; confirm version support.

## Learn

Free reading and videos. Allow roughly 10–20 minutes per selected reading (editorial estimate). Use the indicated sections; older videos explain concepts, while current documentation and your pinned runtime govern APIs.

- **Worked guide:** [Dev.java: Lambdas](https://dev.java/learn/language/fp/lambdas/) — Read functional interfaces and captured values.
- **Worked guide:** [Dev.java: Map/filter/reduce](https://dev.java/learn/api/collections-and-streams/streams/map-filter-reduce/) — Trace a lazy pipeline through its terminal operation.
- **Worked guide:** [Dev.java: Collectors](https://dev.java/learn/api/collections-and-streams/streams/using-collectors/) — Compare collecting, grouping, and duplicate-key handling.
- **Worked guide:** [Dev.java: Parallel streams](https://dev.java/learn/api/collections-and-streams/streams/parallel-streams/) — Read workload, ordering, and interference caveats.
- **Worked guide:** [Dev.java: Optional](https://dev.java/learn/api/collections-and-streams/streams/optionals/) — Model absence and avoid unsafe extraction.
- **Worked guide:** [Dev.java: Generics](https://dev.java/learn/language/fp/generics/) — Select bounds, wildcards, and erasure examples.
- **YouTube video:** [Brian Goetz: Implementing lambdas](https://www.youtube.com/watch?v=Uns1dm3Laq4) — Select functional interfaces and captured variables.
- **YouTube video:** [Jose Paumard: Streams in the wild](https://www.youtube.com/watch?v=xgHGpsubL5M) — Select stream composition and source/collector behavior.

## Practice

- Rewrite a grouping task as a loop and a stream.
- Detect an unexecuted pipeline with no terminal operation.
- Remove shared mutation from a parallel pipeline.

## Readiness check

Explain evaluation and ordering for a pipeline and justify it against an equally clear loop.

## Related topics

[Java collections and complexity](/specialization-paths/java-refresher/collections-and-complexity/) · [Java sorting and comparators](/specialization-paths/java-refresher/sorting-and-comparators/) · [Java concurrency and memory visibility](/specialization-paths/java-refresher/concurrency-and-memory-model/)

[Back to Java refresher](/specialization-paths/java-refresher/)

_Resources reviewed: December 12, 2026._
