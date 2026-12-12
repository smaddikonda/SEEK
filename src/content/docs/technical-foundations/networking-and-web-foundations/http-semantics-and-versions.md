---
title: "HTTP semantics and versions"
description: "A field guide to HTTP semantics and versions."
sidebar:
  order: 4
---

## Definition

HTTP defines how clients and servers exchange requests and responses: methods, status codes, headers, representations, and semantics such as safety and idempotency. Those semantics are distinct from the way messages travel over a connection. A retry policy depends on the operation's behavior, not simply the HTTP version.

HTTP/1.1 commonly reuses TCP connections. HTTP/2 multiplexes streams over a TCP connection and compresses headers, but packet loss can still stall streams sharing that connection. HTTP/3 uses QUIC over UDP, avoiding TCP's cross-stream transport head-of-line blocking while still facing congestion and application dependencies.

An HTTP error response is evidence that some HTTP peer replied; it is different from failing to resolve a name or establish a connection. Intermediaries can generate responses too, so a status code alone does not identify the failing component.

## Why it matters

Correct API behavior, retries, caching, and performance analysis all depend on HTTP semantics and the negotiated transport.

## What to know

- [ ] Methods; safe versus idempotent operations; GET/HEAD/POST/PUT/PATCH/DELETE
- [ ] Status-code classes; redirects, 304, 401/403, 429, 502/503/504
- [ ] Headers, content negotiation, content types, compression, and framing
- [ ] HTTP/1.1 persistence, HTTP/2 multiplexing, HTTP/3 and QUIC
- [ ] Origin and same-origin policy; CORS/preflight versus authentication

## Depth and priority

**Depth:** Apply. **Priority:** Core for this track. **Prerequisites:** TCP and UDP; TLS.

Use the checklist to find gaps, then practice at the stated depth. Protocol internals beyond the checklist are optional unless your role needs them.

## Learn

- **Primary:** [MDN: Overview of HTTP](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Overview) — Requests, responses, intermediaries, and HTTP properties. <a class="resource-details" href="/start-here/resource-catalog/#net-http-doc" aria-label="Resource details for MDN: Overview of HTTP">Resource details</a>
- **Complementary:** [ByteByteGo: HTTP/1 to HTTP/2 to HTTP/3](https://www.youtube.com/watch?v=a-sBfyiXysI) — A compact visual comparison of HTTP transports. <a class="resource-details" href="/start-here/resource-catalog/#net-http-video" aria-label="Resource details for ByteByteGo: HTTP/1 to HTTP/2 to HTTP/3">Resource details</a>

## Practice

- Design responses for creation, validation failure, unauthorized access, rate limiting, and temporary unavailability. Defend the status codes and retry behavior.
- Use curl and browser DevTools to inspect redirects, response headers, the negotiated HTTP version, and a CORS preflight for a test API.
- Compare an HTTP/1.1 and HTTP/2 waterfall under latency and packet loss. Separate stream multiplexing benefits from transport limits.

## Readiness check

Explain an API request from method selection through error handling, including when a retry is safe and what HTTP/3 changes.

## Related topics

[Caching semantics](/technical-foundations/networking-and-web-foundations/caching-semantics/) · [RPC](/technical-foundations/networking-and-web-foundations/rpc/) · [Browser-to-backend request lifecycle](/technical-foundations/networking-and-web-foundations/browser-to-backend-request-lifecycle/)

[Back to Networking and web foundations](/technical-foundations/networking-and-web-foundations/)

_Resources reviewed: December 12, 2026._
