---
title: "Caching"
description: "A field guide to Caching."
sidebar:
  order: 8
---

## Definition

Caching stores reusable results closer to a consumer or cheaper access path. It can reduce latency and origin demand, but introduces another state whose freshness, authority, capacity, and failure behavior must be defined. Cache-aside, read-through, write-through, and write-behind have different update contracts.

Keys must include every relevant identity and representation dimension. Invalidation, concurrent fills, expiration, and negative caching can change correctness. A hit ratio measured during healthy traffic does not show what happens after a cold start or mass expiry. Design the miss path and protect the source rather than relying on the cache always being warm.

## Why it matters

Caching trades repeated work for consistency and recovery responsibilities at a new boundary.

## What to know

- [ ] Cache location, ownership, key design, and tenant/authorization scope
- [ ] Cache-aside, write-through/behind, invalidation, and freshness bounds
- [ ] TTL, eviction, negative caching, hot keys, and memory limits
- [ ] Stampedes, single-flight, jitter, stale serving, and source protection
- [ ] Cold starts, outages, hit ratios, latency, cost, and correctness testing

## Depth and priority

**Depth:** Defend. **Priority:** Core for this track. **Prerequisites:** Data models; HTTP caching basics.

## Learn


Choose resources for your checklist gaps; completing every item is optional. Start with a visual explanation, then use the focused guides and examples. For longer talks or chapters, follow the suggested scope.

- **Video:** [ByteByteGo: Caching Pitfalls Every Developer Should Know](https://www.youtube.com/watch?v=wh98s0XhMmQ) — Start with stampedes, misses, and freshness pitfalls.
- **Video:** [ByteByteGo: Cache Systems Every Developer Should Know](https://www.youtube.com/watch?v=dGAgxozNWFE) — Compare cache locations before selecting a strategy.

- **Focused documentation:** [Redis: Key eviction](https://redis.io/docs/latest/develop/reference/eviction/) — Compare eviction policies and memory limits.
- **Tutorial:** [MDN: HTTP caching](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Caching) — Study private/shared caches, validation, and cache-control directives.
- **Engineering article:** [Cloudflare: Sometimes I cache](https://blog.cloudflare.com/sometimes-i-cache/) — Follow request coalescing and probabilistic cache revalidation examples.
- **API example:** [Go: singleflight](https://pkg.go.dev/golang.org/x/sync/singleflight) — Read the example for suppressing duplicate in-flight loads.

- **Primary:** [Microsoft: Cache-Aside pattern](https://learn.microsoft.com/en-us/azure/architecture/patterns/cache-aside) — Study cache population, invalidation, lifetime, and consistency; test concurrency and source load on misses. <a class="resource-details" href="/start-here/resource-catalog/#hro-cache-aside" aria-label="Resource details for Microsoft: Cache-Aside pattern">Resource details</a>
- **Complementary:** [AWS Builders' Library: Caching challenges and strategies](https://aws.amazon.com/builders-library/caching-challenges-and-strategies/) — Study cache failure, freshness, cold starts, and dependency protection from production examples. <a class="resource-details" href="/start-here/resource-catalog/#hro-cache-challenges" aria-label="Resource details for AWS Builders' Library: Caching challenges and strategies">Resource details</a>

## Practice

- Design a catalog cache with a stated freshness bound, safe keys, and explicit invalidation after updates.
- Model all replicas restarting with cold caches. Bound origin requests and concurrent fills.
- Cache a permission-sensitive response and prove that tenant or identity changes cannot expose another user's result.

## Readiness check

Defend cache keys, freshness, write behavior, and a safe miss path during expiry or failure.

## Related topics

[Hot spots](/designing-and-operating-systems/high-level-system-design/hot-spots/) · [Capacity estimation](/designing-and-operating-systems/high-level-system-design/capacity-estimation/) · [Failure analysis](/designing-and-operating-systems/high-level-system-design/failure-analysis/) · [HTTP caching semantics](/technical-foundations/networking-and-web-foundations/caching-semantics/)

[Back to High-level system design](/designing-and-operating-systems/high-level-system-design/)

_Resources reviewed: December 12, 2026._

