---
title: "HTTP semantics and versions"
description: "Correct API behavior, retries, caching, and performance analysis all depend on HTTP semantics and the negotiated transport."
sidebar:
  order: 4
---

## What it is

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

Start with the highlighted pick, then use the other resources to close specific gaps in **What to know**. You do not need to finish them all.
- **Start with this · Guide:** [MDN: Overview of HTTP](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Overview) — Trace requests, responses, intermediaries, and HTTP's extensibility.
- **YouTube video:** [ByteByteGo: HTTP/1 to HTTP/2 to HTTP/3](https://www.youtube.com/watch?v=a-sBfyiXysI) — Compare connection reuse and multiplexing; distinguish HTTP versions from application semantics.
- **YouTube video:** [ByteByteGo: How does a browser load a URL?](https://www.youtube.com/watch?v=AlkDbnbv7dk) — Watch the DNS, transport, TLS, and HTTP sequence before tracing it in DevTools.
- **Focused reference:** [MDN: HTTP request methods](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Methods) — Compare safe and idempotent methods, especially POST, PUT, and PATCH.
- **Focused reference:** [MDN: HTTP response status codes](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status) — Read 304, 401/403, 429, and 502/503/504; distinguish origin and intermediary failures.
- **Guide with examples:** [MDN: Cross-Origin Resource Sharing](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CORS) — Work through simple requests, preflights, and credentialed requests.
- **Open book chapter:** [Ilya Grigorik: HTTP/1.X](https://hpbn.co/http1x/) — Study persistence, connection limits, and the costs of connection churn.
- **Open book chapter:** [Ilya Grigorik: HTTP/2](https://hpbn.co/http2/) — Focus on binary framing, multiplexing, flow control, and connection reuse.

## Practice

- Design responses for creation, validation failure, unauthorized access, rate limiting, and temporary unavailability. Defend the status codes and retry behavior.
- Use curl and browser DevTools to inspect redirects, response headers, the negotiated HTTP version, and a CORS preflight for a test API.
- Compare an HTTP/1.1 and HTTP/2 waterfall under latency and packet loss. Separate stream multiplexing benefits from transport limits.

## Readiness check

Explain an API request from method selection through error handling, including when a retry is safe and what HTTP/3 changes.

## Related topics

- [QUIC and HTTP/3](/technical-foundations/networking-and-web-foundations/quic-and-http3/)
- [Caching semantics](/technical-foundations/networking-and-web-foundations/caching-semantics/)
- [RPC](/technical-foundations/networking-and-web-foundations/rpc/)
- [Browser-to-backend request lifecycle](/technical-foundations/networking-and-web-foundations/browser-to-backend-request-lifecycle/)

[Back to Networking and web foundations](/technical-foundations/networking-and-web-foundations/)
