---
title: "Resource ownership"
description: "Concepts, resources, and practice for resource ownership."
sidebar:
  order: 13
---

## Definition

Resource ownership assigns responsibility for acquiring, using, transferring, and releasing a resource. Files, sockets, database connections, locks, and worker pools have lifecycles that may require deterministic cleanup even in garbage-collected languages.

An API should make clear whether it borrows or retains a resource and whether ownership transfers. Cleanup must cover early return, failure, and cancellation. Shared ownership needs an explicit protocol; a vague assumption that another component will close something is not a lifecycle policy.

## Why it matters

Preventing resource leaks, premature closure, and ambiguous cleanup responsibilities.

## What to know

- [ ] Owned versus borrowed resources
- [ ] Scope-bound cleanup and ownership transfer
- [ ] Failure during partial acquisition
- [ ] Cancellation and shutdown order
- [ ] Double release, use-after-close, and cleanup failures

## Depth and priority

**Depth:** Implement. **Priority:** Core for this track. **Prerequisites:** Error handling and object lifetime.

Apply the concept in a language you use. Language-specific references illustrate a model; verify the guarantees of your actual runtime and version.

## Learn

Choose a starting explanation, then use the other formats to fill specific gaps in **What to know**. These are alternatives and targeted follow-ups, not a required reading list. Language-specific examples illustrate the concept; use APIs matching your runtime.

- **Short tutorial:** [Java Tutorials: The try-with-resources Statement](https://docs.oracle.com/javase/tutorial/essential/exceptions/tryResourceClose.html) — Trace close ordering, partial acquisition, and suppressed cleanup failures.
- **Worked documentation:** [Python: contextlib](https://docs.python.org/3/library/contextlib.html) — Study contextmanager and ExitStack for deterministic cleanup and partial acquisition.
- **Open book chapter:** [Rust Book: Drop](https://doc.rust-lang.org/book/ch15-03-drop.html) — Observe deterministic destruction and explicit early release.
- **Open book chapter:** [Rust Book: References and Borrowing](https://doc.rust-lang.org/book/ch04-02-references-and-borrowing.html) — Borrowing, mutable aliases, and dangling references through executable examples.
- **Hands-on documentation:** [Python: asyncio Task Groups and Tasks](https://docs.python.org/3/library/asyncio-task.html) — Read TaskGroup, cancellation, timeouts, and exception aggregation; Python-specific examples.
- **YouTube video:** [Let’s Get Rusty: Understanding Ownership in Rust](https://www.youtube.com/watch?v=VFIOSWy93H0) — Watch scope and allocation, then references and borrowing; Rust syntax is introduced in the lesson.
- **Open book chapter:** [Game Programming Patterns: Observer](https://gameprogrammingpatterns.com/observer.html) — Study event subscribers, lifetime, synchronous notification, and hidden coupling.
- **YouTube conference talk:** [Ned Batchelder: Facts and Myths about Python Names and Values](https://www.youtube.com/watch?v=_AEJHKGk9ns) — Use names-and-values diagrams to reason about assignment, mutation, and argument passing.

- **Reference:** [Java AutoCloseable API](https://docs.oracle.com/en/java/javase/25/docs/api/java.base/java/lang/AutoCloseable.html) — Define deterministic cleanup independently of garbage collection. <a class="resource-details" href="/start-here/resource-catalog/#closeable-java" aria-label="Resource details for Java AutoCloseable API">Resource details</a>

## Practice

- Acquire two resources and simulate failure while acquiring the second; verify cleanup.
- Specify whether a parser closes an input stream supplied by its caller.
- Shut down a service with pending jobs and explain the release order of pools and clients.

## Readiness check

Identify one owner for each cleanup obligation and trace every exit path.

## Related topics

[Memory management](/technical-foundations/programming-language-fluency/memory-management/) · [Dependency management](/technical-foundations/software-construction-and-lld/dependency-management/) · [Error handling](/technical-foundations/programming-language-fluency/error-handling/)

[Back to Software construction and low-level design](/technical-foundations/software-construction-and-lld/)

_Resources reviewed: December 12, 2026._

