---
title: "Caching semantics"
description: "Caching mistakes create stale releases, privacy incidents, unnecessary origin traffic, and misleading performance measurements."
sidebar:
  order: 9
---

## What it is

HTTP caching allows stored responses to satisfy later requests under rules defined by the protocol and response metadata. Freshness determines whether a stored response may be reused directly. Validation asks the server whether it is still usable, often using an ETag or Last-Modified value and a conditional request.

Private caches serve an individual user; shared caches can serve many users. Cache-Control directives express different policies: no-cache permits storage but requires validation before reuse, while no-store instructs caches not to store the response. Neither directive retroactively removes copies already stored elsewhere.

The cache key and Vary determine which requests are equivalent for reuse. Mistakes can serve the wrong representation or leak user-specific data. HTTP response caching is related to, but distinct from, application caches that store database results or computed values.

## Why it matters

Caching mistakes create stale releases, privacy incidents, unnecessary origin traffic, and misleading performance measurements.

## What to know

- [ ] Freshness, age, max-age, s-maxage, and heuristic caching
- [ ] ETag/If-None-Match, Last-Modified, validation, and 304 responses
- [ ] Private versus shared caches; no-cache versus no-store
- [ ] Vary, cache keys, content negotiation, and authenticated responses
- [ ] Immutable assets, stale-while-revalidate, invalidation, and cache poisoning

## Depth and priority

**Depth:** Apply. **Priority:** Core for this track. **Prerequisites:** HTTP semantics and versions.

Use the checklist to find gaps, then practice at the stated depth. Protocol internals beyond the checklist are optional unless your role needs them.

## Learn

Start with the highlighted pick, then use the other resources to close specific gaps in **What to know**. You do not need to finish them all.
- **Start with this · Guide:** [MDN: HTTP caching](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Caching) — Follow freshness, validation, private/shared caches, and Vary examples.
- **YouTube video:** [ByteByteGo: What Is A CDN? How Does It Work?](https://www.youtube.com/watch?v=RI9np1LWzqw) — Trace edge hits, misses, and origin requests.
- **YouTube video:** [ByteByteGo: HTTP/1 to HTTP/2 to HTTP/3](https://www.youtube.com/watch?v=a-sBfyiXysI) — Compare connection reuse and multiplexing; distinguish HTTP versions from application semantics.
- **Focused reference:** [MDN: Cache-Control](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Cache-Control) — Compare no-cache, no-store, private, s-maxage, and stale directives.
- **Short guide:** [MDN: ETag](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/ETag) — Trace conditional requests and 304 responses using If-None-Match.
- **Short guide:** [MDN: Vary](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Vary) — Understand representation selection and the cache key.
- **Tutorial:** [web.dev: Keeping things fresh with stale-while-revalidate](https://web.dev/articles/stale-while-revalidate) — Apply freshness and stale windows to a concrete response.
- **Author tutorial:** [Mark Nottingham: Caching Tutorial](https://www.mnot.net/cache_docs/) — Read validators, shared caches, freshness, and practical cache-control pitfalls.

## Practice

- Configure a local endpoint with ETag and conditional GET. Demonstrate a fresh hit, a validation request, a 304, and a changed representation.
- Choose headers for a public logo, a frequently updated catalog, and a private financial statement. Explain which caches may store each.
- Reproduce a wrong-language response caused by an incomplete cache key or missing Vary. Fix the policy and test both languages.

## Readiness check

Predict whether a browser and a shared cache may reuse five example responses, explaining freshness and validation separately.

## Related topics

- [CDNs](/technical-foundations/networking-and-web-foundations/cdns/)
- [HTTP semantics and versions](/technical-foundations/networking-and-web-foundations/http-semantics-and-versions/)
- [Cookies and sessions](/technical-foundations/networking-and-web-foundations/cookies-and-sessions/)

[Back to Networking and web foundations](/technical-foundations/networking-and-web-foundations/)
