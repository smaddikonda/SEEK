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

- **Primary:** [Java AutoCloseable API](https://docs.oracle.com/en/java/javase/25/docs/api/java.base/java/lang/AutoCloseable.html) — Define deterministic cleanup independently of garbage collection. <a class="resource-details" href="/start-here/resource-catalog/#closeable-java" aria-label="Resource details for Java AutoCloseable API">Resource details</a>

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
