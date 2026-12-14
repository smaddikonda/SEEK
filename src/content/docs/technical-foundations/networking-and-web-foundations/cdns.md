---
title: "CDNs"
description: "CDNs affect global performance, origin capacity, release freshness, and whether personalized content stays private."
sidebar:
  order: 8
---

## What it is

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

Start with the highlighted pick, then use the other resources to close specific gaps in **What to know**. You do not need to finish them all.
- **Start with this · YouTube video:** [ByteByteGo: What Is A CDN? How Does It Work?](https://www.youtube.com/watch?v=RI9np1LWzqw) — Trace edge hits, misses, and origin requests.
- **YouTube video:** [ByteByteGo: Everything You Need to Know About DNS](https://www.youtube.com/watch?v=27r4Bzuj5NQ) — Follow recursive resolution and DNS hierarchy.
- **Illustrated explainer:** [Cloudflare: What is a CDN?](https://www.cloudflare.com/learning/cdn/what-is-a-cdn/) — Understand edge locations, cached objects, and origin fetches.
- **Short explainer:** [Cloudflare: How does CDN caching work?](https://www.cloudflare.com/learning/cdn/what-is-caching/) — Trace a cache hit/miss and compare browser versus edge caching.
- **Scoped documentation:** [Cloudflare: Cache keys](https://developers.cloudflare.com/cache/how-to/cache-keys/) — Read how query parameters, headers, and cookies change cache identity.
- **Implementation example:** [Cloudflare: Cache Reserve](https://developers.cloudflare.com/cache/advanced-configuration/cache-reserve/) — Study an additional cache tier and origin egress tradeoffs; product details are Cloudflare-specific.
- **Tutorial and labs:** [PortSwigger: Web cache poisoning](https://portswigger.net/web-security/web-cache-poisoning) — Study unkeyed inputs and cache-key mistakes; use only the supplied training labs.
- **Author tutorial:** [Mark Nottingham: Caching Tutorial](https://www.mnot.net/cache_docs/) — Read validators, shared caches, freshness, and practical cache-control pitfalls.

## Practice

- Define cache behavior for versioned JavaScript, an HTML entry point, product images, and an authenticated account page.
- Plan an asset release and rollback. Compare immutable filenames with purging mutable URLs, including stale browser caches.
- Estimate origin requests at a given traffic rate and hit ratio, then model a sudden cache purge. Identify protective limits.

## Readiness check

Design an edge strategy for a global application and explain freshness, cache-key safety, and origin behavior during a miss storm.

## Related topics

- [Caching semantics](/technical-foundations/networking-and-web-foundations/caching-semantics/)
- [DNS](/technical-foundations/networking-and-web-foundations/dns/)
- [Load balancing](/technical-foundations/networking-and-web-foundations/load-balancing/)

[Back to Networking and web foundations](/technical-foundations/networking-and-web-foundations/)
