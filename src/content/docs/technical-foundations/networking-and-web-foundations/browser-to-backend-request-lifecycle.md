---
title: "Browser-to-backend request lifecycle"
description: "A field guide to Browser-to-backend request lifecycle."
sidebar:
  order: 18
---

## Definition

A browser request crosses several layers before producing a visible result. The browser interprets a URL, applies security and cache policies, resolves a name when needed, establishes or reuses a connection, negotiates TLS where applicable, and exchanges HTTP messages. A service worker or cache may satisfy the request without a new origin call.

On the server path, an edge, proxy, or load balancer may route the request to application code, which can call further services or storage. The response returns through intermediaries before the browser processes it. A navigation also involves parsing, fetching dependent resources, executing scripts, layout, and painting; a fetch request need not follow that full rendering path.

The actual sequence depends on cache state, redirects, preflights, connection reuse, and protocol negotiation. A request lifecycle is therefore a reasoning model, not one universal packet sequence.

## Why it matters

End-to-end reasoning joins frontend symptoms with backend evidence and helps locate where user-visible latency actually comes from.

## What to know

- [ ] URL/origin/site, service workers, browser caches, redirects, and CORS preflights
- [ ] DNS, TCP/QUIC, TLS, ALPN, connection reuse, and HTTP exchange
- [ ] CDN/proxy/load-balancer/application/dependency boundaries
- [ ] DevTools waterfalls; Navigation/Resource Timing; TTFB versus rendering metrics
- [ ] Trace correlation, queueing, server timing, and timing visibility restrictions

## Depth and priority

**Depth:** Defend. **Priority:** Core for this track. **Prerequisites:** The core topics in this track; basic browser execution.

Use the checklist to find gaps, then practice at the stated depth. Protocol internals beyond the checklist are optional unless your role needs them.

## Learn

- **Primary:** [MDN: Navigation and resource timings](https://developer.mozilla.org/en-US/docs/Web/Performance/Guides/Navigation_and_resource_timings) — Measuring browser request phases and interpreting timing data. <a class="resource-details" href="/start-here/resource-catalog/#net-lifecycle-doc" aria-label="Resource details for MDN: Navigation and resource timings">Resource details</a>
- **Complementary:** [MDN: Overview of HTTP](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Overview) — Requests, responses, intermediaries, and HTTP properties. <a class="resource-details" href="/start-here/resource-catalog/#net-http-doc" aria-label="Resource details for MDN: Overview of HTTP">Resource details</a>

## Practice

- Capture a cold and warm navigation in DevTools. Annotate DNS, connection, TLS, request, TTFB, download, and rendering; explain missing phases.
- Trace a browser action through edge logs, application traces, and a dependency. Reconcile timing boundaries without adding nested spans twice.
- Diagnose a slow page with a fast API, then a slow API with a fast connection. Choose evidence that distinguishes network, server, and main-thread work.

## Readiness check

Narrate an authenticated request and a page navigation end to end, identifying caches, trust boundaries, failure points, and the next measurement at each layer.

## Related topics

[DNS](/technical-foundations/networking-and-web-foundations/dns/) · [HTTP semantics and versions](/technical-foundations/networking-and-web-foundations/http-semantics-and-versions/) · [Network failures](/technical-foundations/networking-and-web-foundations/network-failures/)

[Back to Networking and web foundations](/technical-foundations/networking-and-web-foundations/)

_Resources reviewed: December 12, 2026._
