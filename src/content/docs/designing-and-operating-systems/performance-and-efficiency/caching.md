---
title: "Caching"
description: "A field guide to Caching."
sidebar:
  order: 11
---

## Definition

From a performance perspective, a cache replaces repeated expensive work with a cheaper lookup at the cost of additional state and memory. The benefit depends on reuse, key distribution, miss cost, freshness, and the behavior of the uncached path. A high aggregate hit ratio can hide one costly or sensitive workload.

Measure avoided work and end-to-end improvement rather than cache speed alone. Warmup, eviction, concurrent fills, invalidation, and cache failure can suddenly increase source traffic. Cache capacity competes with application memory, and stale serving changes the product contract. Preserve authorization and tenant boundaries in keys and stored values.

## Why it matters

A cache is an optimization only when its measured benefit outweighs consistency, memory, and recovery costs.

## What to know

- [ ] Reuse/locality, hit/miss cost, effective capacity, and eviction
- [ ] Keys, tenant scope, freshness, invalidation, and correctness
- [ ] Warm/cold distributions, negative caching, stampedes, and single-flight
- [ ] Source protection, expiry jitter, fallback load, and outages
- [ ] Memory, lookup overhead, unit cost, and cohort-level measurements

## Depth and priority

**Depth:** Defend. **Priority:** Core for this track. **Prerequisites:** Caching semantics; data ownership; latency.

## Learn


Choose resources for your checklist gaps; completing every item is optional. Start with a visual explanation, then use the focused guides and examples. For longer talks or chapters, follow the suggested scope.

- **Video:** [ByteByteGo: Caching Pitfalls Every Developer Should Know](https://www.youtube.com/watch?v=wh98s0XhMmQ) — Start with stampedes, misses, and freshness pitfalls.
- **Video:** [ByteByteGo: Cache Systems Every Developer Should Know](https://www.youtube.com/watch?v=dGAgxozNWFE) — Compare cache locations before selecting a strategy.

- **Focused documentation:** [Redis: Key eviction](https://redis.io/docs/latest/develop/reference/eviction/) — Compare eviction policies and memory limits.
- **Tutorial:** [MDN: HTTP caching](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Caching) — Study private/shared caches, validation, and cache-control directives.
- **Engineering article:** [Cloudflare: Sometimes I cache](https://blog.cloudflare.com/sometimes-i-cache/) — Follow request coalescing and probabilistic cache revalidation examples.
- **API example:** [Go: singleflight](https://pkg.go.dev/golang.org/x/sync/singleflight) — Read the example for suppressing duplicate in-flight loads.

- **Primary:** [AWS Builders' Library: Caching challenges and strategies](https://aws.amazon.com/builders-library/caching-challenges-and-strategies/) — Study performance, freshness, cold caches, and failure amplification; protect the uncached source. <a class="resource-details" href="/start-here/resource-catalog/#hro-cache-challenges" aria-label="Resource details for AWS Builders' Library: Caching challenges and strategies">Resource details</a>
- **Complementary:** [Microsoft: Cache-Aside pattern](https://learn.microsoft.com/en-us/azure/architecture/patterns/cache-aside) — Study cache population and invalidation; verify concurrent misses and workload-specific consistency. <a class="resource-details" href="/start-here/resource-catalog/#hro-cache-aside" aria-label="Resource details for Microsoft: Cache-Aside pattern">Resource details</a>

## Practice

- Measure origin work and p99 latency before and after a cache, separating hot keys, cold keys, and tenant cohorts.
- Trigger synchronized expiry in a disposable test and bound concurrent fills and source demand.
- Choose cache size from memory and reuse evidence, then test whether reduced heap headroom worsens garbage collection.

## Readiness check

Demonstrate a correct, useful cache optimization and a safe cold or failed-cache path.

## Related topics

[Memory efficiency](/designing-and-operating-systems/performance-and-efficiency/memory-efficiency/) · [Bottleneck analysis](/designing-and-operating-systems/performance-and-efficiency/bottleneck-analysis/) · [Performance-versus-cost tradeoffs](/designing-and-operating-systems/performance-and-efficiency/performance-versus-cost-tradeoffs/) · [Architecture-level caching](/designing-and-operating-systems/high-level-system-design/caching/)

[Back to Performance and efficiency](/designing-and-operating-systems/performance-and-efficiency/)

_Resources reviewed: December 12, 2026._

