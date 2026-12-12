---
title: "CDNs"
description: "A field guide to CDNs."
sidebar:
  order: 8
---

## Definition

A content delivery network serves traffic through geographically distributed edge infrastructure. It can cache eligible content close to users, route requests toward an origin, and provide functions such as TLS termination and traffic filtering. A CDN is not simply a copy of the entire website: cacheability, routing, and behavior depend on configuration and request properties.

Cache keys determine which requests may share a response. Headers, query parameters, cookies, and authorization require deliberate treatment to prevent incorrect content or disclosure. A cache miss still relies on the origin; a popular object expiring across many edges can create a sudden origin load spike.

Versioned asset names, controlled freshness, revalidation, and invalidation provide different approaches to updates. Edge caching reduces some latency and origin work but does not eliminate dependency failures.

## Why it matters

CDNs affect global performance, origin capacity, release freshness, and whether personalized content stays private.

## What to know

- [ ] Edge points of presence, origin fetches, shields, and routing
- [ ] Cache keys; query/header/cookie variation and personalized responses
- [ ] TTL, revalidation, invalidation, versioned assets, and stale serving
- [ ] Miss traffic, cold caches, origin protection, and stampedes
- [ ] Hit ratios, latency by geography, TLS boundaries, and cost drivers

## Depth and priority

**Depth:** Apply. **Priority:** Core for this track. **Prerequisites:** DNS; HTTP semantics and versions; caching semantics.

Use the checklist to find gaps, then practice at the stated depth. Protocol internals beyond the checklist are optional unless your role needs them.

## Learn

- **Primary:** [Cloudflare: What is a CDN?](https://www.cloudflare.com/learning/cdn/what-is-a-cdn/) — Edge delivery, caching benefits, and origin traffic. <a class="resource-details" href="/start-here/resource-catalog/#net-cdn-doc" aria-label="Resource details for Cloudflare: What is a CDN?">Resource details</a>
- **Complementary:** [ByteByteGo: What Is A CDN? How Does It Work?](https://www.youtube.com/watch?v=RI9np1LWzqw) — A visual explanation of edge delivery and origins. <a class="resource-details" href="/start-here/resource-catalog/#net-cdn-video" aria-label="Resource details for ByteByteGo: What Is A CDN? How Does It Work?">Resource details</a>

## Practice

- Define cache behavior for versioned JavaScript, an HTML entry point, product images, and an authenticated account page.
- Plan an asset release and rollback. Compare immutable filenames with purging mutable URLs, including stale browser caches.
- Estimate origin requests at a given traffic rate and hit ratio, then model a sudden cache purge. Identify protective limits.

## Readiness check

Design an edge strategy for a global application and explain freshness, cache-key safety, and origin behavior during a miss storm.

## Related topics

[Caching semantics](/technical-foundations/networking-and-web-foundations/caching-semantics/) · [DNS](/technical-foundations/networking-and-web-foundations/dns/) · [Load balancing](/technical-foundations/networking-and-web-foundations/load-balancing/)

[Back to Networking and web foundations](/technical-foundations/networking-and-web-foundations/)

_Resources reviewed: December 12, 2026._
