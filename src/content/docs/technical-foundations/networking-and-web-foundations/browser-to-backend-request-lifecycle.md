---
title: "Browser-to-backend request lifecycle"
description: "End-to-end reasoning joins frontend symptoms with backend evidence and helps locate where user-visible latency actually comes from."
sidebar:
  order: 18
---

## What it is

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

Start with the highlighted pick, then use the other resources to close specific gaps in **What to know**. You do not need to finish them all.
- **Start with this · YouTube video:** [ByteByteGo: How does a browser load a URL?](https://www.youtube.com/watch?v=AlkDbnbv7dk) — Watch the DNS, transport, TLS, and HTTP sequence before tracing it in DevTools.
- **YouTube video:** [ByteByteGo: Everything You Need to Know About DNS](https://www.youtube.com/watch?v=27r4Bzuj5NQ) — Follow recursive resolution and DNS hierarchy.
- **Illustrated guide:** [MDN: How browsers work](https://developer.mozilla.org/en-US/docs/Web/Performance/Guides/How_browsers_work) — Follow navigation, DNS lookup, connection setup, response, parsing, and rendering.
- **Illustrated explainer:** [Cloudflare: What is DNS?](https://www.cloudflare.com/learning/dns/what-is-dns/) — Follow recursive resolution and distinguish authoritative servers from resolvers.
- **Open book chapter:** [Ilya Grigorik: Building Blocks of TCP](https://hpbn.co/building-blocks-of-tcp/) — Read handshake, flow control, congestion control, and head-of-line blocking; skip tuning on a first pass.
- **Illustrated explainer:** [Cloudflare: What is TLS?](https://www.cloudflare.com/learning/ssl/transport-layer-security-tls/) — Separate encryption, authentication, and integrity.
- **Guide:** [MDN: Overview of HTTP](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Overview) — Trace requests, responses, intermediaries, and HTTP's extensibility.
- **Open book section:** [Everything curl: Timeouts](https://everything.curl.dev/usingcurl/timeouts.html) — Compare connect timeout, total time, low-speed limits, and retry behavior with local commands.

For precise details after the introductions:

- **Optional reference:** [MDN: Navigation and resource timings](https://developer.mozilla.org/en-US/docs/Web/Performance/Guides/Navigation_and_resource_timings) — Measuring browser request phases and interpreting timing data. <a class="resource-details" href="/start-here/resource-catalog/#net-lifecycle-doc" aria-label="Resource details for MDN: Navigation and resource timings">Resource details</a>

## Practice

- Capture a cold and warm navigation in DevTools. Annotate DNS, connection, TLS, request, TTFB, download, and rendering; explain missing phases.
- Trace a browser action through edge logs, application traces, and a dependency. Reconcile timing boundaries without adding nested spans twice.
- Diagnose a slow page with a fast API, then a slow API with a fast connection. Choose evidence that distinguishes network, server, and main-thread work.

## Readiness check

Narrate an authenticated request and a page navigation end to end, identifying caches, trust boundaries, failure points, and the next measurement at each layer.

## Related topics

- [DNS](/technical-foundations/networking-and-web-foundations/dns/)
- [HTTP semantics and versions](/technical-foundations/networking-and-web-foundations/http-semantics-and-versions/)
- [Network failures](/technical-foundations/networking-and-web-foundations/network-failures/)

[Back to Networking and web foundations](/technical-foundations/networking-and-web-foundations/)
