---
title: "Proxies"
description: "A field guide to Proxies."
sidebar:
  order: 6
---

## Definition

A proxy is an intermediary that forwards communication. A forward proxy acts on behalf of clients; a reverse proxy accepts requests on behalf of servers. A reverse proxy may also route requests, terminate TLS, cache responses, authenticate callers, or balance load, but those are separate capabilities.

Each proxy introduces another hop with its own connection pools, buffers, limits, timeouts, and observability. The connection visible to an origin may come from the proxy rather than the original client. Forwarded metadata can preserve client information, but it must be accepted only from trusted intermediaries.

Gateways and service-mesh sidecars are specialized ways to deploy intermediary functions. Their names do not remove the need to reason about actual request paths and trust boundaries.

## Why it matters

Proxy configuration can change security, request sizes, streaming behavior, and how failures appear to callers.

## What to know

- [ ] Forward versus reverse proxies; gateways versus load-balancing functions
- [ ] TLS termination, tunneling, CONNECT, and hop-by-hop behavior
- [ ] Forwarded headers, original client IP, trusted proxy chains, and spoofing
- [ ] Buffering, compression, body-size limits, redirects, and stream support
- [ ] Per-hop timeouts, retries, access logs, and trace-context propagation

## Depth and priority

**Depth:** Apply. **Priority:** Core for this track. **Prerequisites:** HTTP semantics and versions; TLS.

Use the checklist to find gaps, then practice at the stated depth. Protocol internals beyond the checklist are optional unless your role needs them.

## Learn

- **Primary:** [MDN: Proxy servers and tunneling](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Proxy_servers_and_tunneling) — Proxy roles, forwarding metadata, and tunneling. <a class="resource-details" href="/start-here/resource-catalog/#net-proxy-doc" aria-label="Resource details for MDN: Proxy servers and tunneling">Resource details</a>

## Practice

- Put a local reverse proxy before a small service. Observe the client address, Host, and forwarded headers at the origin.
- Send a spoofed forwarded-client header to a test service. Define which upstream proxies the application may trust and how untrusted values are handled.
- Investigate an SSE stream that arrives in batches through a proxy. Compare direct access with proxied access and inspect buffering and compression.

## Readiness check

Draw a multi-proxy request path and explain identity, encryption, timeout, and tracing behavior at every hop.

## Related topics

[Load balancing](/technical-foundations/networking-and-web-foundations/load-balancing/) · [TLS](/technical-foundations/networking-and-web-foundations/tls/) · [Server-sent events](/technical-foundations/networking-and-web-foundations/server-sent-events/)

[Back to Networking and web foundations](/technical-foundations/networking-and-web-foundations/)

_Resources reviewed: December 12, 2026._
