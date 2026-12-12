---
title: "Caching semantics"
description: "A field guide to Caching semantics."
sidebar:
  order: 9
---

## Definition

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

- **Primary:** [MDN: HTTP caching](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Caching) — Freshness, validation, cache controls, and shared caches. <a class="resource-details" href="/start-here/resource-catalog/#net-cache-doc" aria-label="Resource details for MDN: HTTP caching">Resource details</a>

## Practice

- Configure a local endpoint with ETag and conditional GET. Demonstrate a fresh hit, a validation request, a 304, and a changed representation.
- Choose headers for a public logo, a frequently updated catalog, and a private financial statement. Explain which caches may store each.
- Reproduce a wrong-language response caused by an incomplete cache key or missing Vary. Fix the policy and test both languages.

## Readiness check

Predict whether a browser and a shared cache may reuse five example responses, explaining freshness and validation separately.

## Related topics

[CDNs](/technical-foundations/networking-and-web-foundations/cdns/) · [HTTP semantics and versions](/technical-foundations/networking-and-web-foundations/http-semantics-and-versions/) · [Cookies and sessions](/technical-foundations/networking-and-web-foundations/cookies-and-sessions/)

[Back to Networking and web foundations](/technical-foundations/networking-and-web-foundations/)

_Resources reviewed: December 12, 2026._
