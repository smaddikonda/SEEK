---
title: "Standard collections"
description: "Concepts, resources, and practice for standard collections."
sidebar:
  order: 2
---

## Definition

Standard collections are library implementations for organizing and accessing groups of values. Lists, sets, maps, queues, deques, heaps, and ordered collections support different operations and guarantees.

Fluency means choosing a collection from its access pattern and semantics, then using its API correctly. Ordering, duplicate handling, equality, mutability, iteration, and concurrent access can matter as much as asymptotic complexity. An interface describes a capability; an implementation supplies particular costs and behavior.

## Why it matters

Choosing suitable structures and writing clear code without rebuilding dependable library functionality.

## What to know

- [ ] Sequence, set, map, queue, deque, heap, and ordered variants
- [ ] Lookup, insertion, removal, and iteration costs
- [ ] Ordering, duplicates, nulls, and missing values
- [ ] Views versus copies; mutation during iteration
- [ ] Capacity, resizing, and concurrent-access contracts

## Depth and priority

**Depth:** Implement. **Priority:** Core for this track. **Prerequisites:** Complexity basics.

Apply the concept in a language you use. Language-specific references illustrate a model; verify the guarantees of your actual runtime and version.

## Learn

Choose a starting explanation, then use the other formats to fill specific gaps in **What to know**. These are alternatives and targeted follow-ups, not a required reading list. Language-specific examples illustrate the concept; use APIs matching your runtime.

- **Tutorial:** [Python Tutorial: Data Structures](https://docs.python.org/3/tutorial/datastructures.html) — Practice lists, sets, dictionaries, queues, and safe iteration choices.
- **Guide:** [MDN: Keyed Collections](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Keyed_collections) — Compare Map, Set, WeakMap, and WeakSet; inspect identity and lifetime implications.
- **Hands-on guide:** [Python: Sorting Techniques](https://docs.python.org/3/howto/sorting.html) — Work key functions, stable sorting, multi-field order, and comparator conversion.
- **University reading:** [MIT Software Construction: Equality](https://web.mit.edu/6.031/www/sp21/classes/15-equality/) — Compare identity, observational equality, hashing, and mutable-key hazards.
- **University reading:** [MIT Software Construction: Mutability and Immutability](https://web.mit.edu/6.031/www/sp21/classes/08-immutability/) — Trace aliasing, mutation, and defensive-copy boundaries with snapshot diagrams.
- **YouTube conference talk:** [Devoxx: Java Collections Puzzlers](https://www.youtube.com/watch?v=w6hhjg_gt_M) — Use concrete collection edge cases to challenge assumptions about equality, ordering, and mutation.
- **YouTube conference talk:** [Devoxx: Java Generics — Past, Present and Futurit](https://www.youtube.com/watch?v=LEAoMMEIUXk) — Watch the generics and erasure explanation; the future-feature discussion is historical, not a current roadmap.

- **Reference:** [Dev.java: Introducing the Collections Framework](https://dev.java/learn/api/collections-and-streams/collections-framework/intro/) — Choose collection interfaces and implementations by access pattern. <a class="resource-details" href="/start-here/resource-catalog/#collections-java" aria-label="Resource details for Dev.java: Introducing the Collections Framework">Resource details</a>

## Practice

- Implement top-K frequency counting using a map and heap.
- Choose collections for FIFO jobs, deduplication, and ordered range lookup; justify each choice.
- Modify a collection during traversal, inspect the documented behavior, and rewrite safely.

## Readiness check

Select and use the relevant APIs without basic lookups, explain operation costs, and handle empty and duplicate inputs.

## Related topics

[Equality and hashing](/technical-foundations/programming-language-fluency/equality-and-hashing/) · [Mutability](/technical-foundations/programming-language-fluency/mutability/) · [Sorting and comparators](/technical-foundations/programming-language-fluency/sorting-and-comparators/)

[Back to Programming language fluency](/technical-foundations/programming-language-fluency/)

_Resources reviewed: December 12, 2026._

