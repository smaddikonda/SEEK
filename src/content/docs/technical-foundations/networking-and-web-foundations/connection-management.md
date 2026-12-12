---
title: "Connection management"
description: "A field guide to Connection management."
sidebar:
  order: 5
---

## Definition

Connection management is the lifecycle of communication channels: establishing, reusing, keeping alive, draining, and closing them. Reusing a connection can avoid DNS, TCP, and TLS setup costs, but also keeps state and consumes resources on clients, servers, and intermediaries.

HTTP persistence, TCP keepalive probes, and application heartbeat messages solve different problems. A persistent HTTP connection enables reuse; a TCP probe can help detect an inactive peer; an application heartbeat can test protocol-level liveness. None alone proves that a business operation can make progress.

Multiplexed protocols carry multiple logical streams on one connection. Closing or draining that connection can affect many requests. Idle timeout mismatches, stale DNS destinations, and half-closed connections must be considered across the entire path.

## Why it matters

Connection churn, leaked sockets, and abrupt deployments can cause latency spikes and failures at modest request rates.

## What to know

- [ ] Connection setup cost, reuse, idle timeouts, maximum age, and closure
- [ ] HTTP persistence versus TCP keepalive versus application heartbeats
- [ ] HTTP/2 streams, HTTP/3 connections, and concurrent-stream limits
- [ ] Graceful draining, shutdown deadlines, and long-lived streams
- [ ] File descriptors, ephemeral ports, TIME_WAIT, and connection churn

## Depth and priority

**Depth:** Apply. **Priority:** Core for this track. **Prerequisites:** TCP and UDP; TLS; HTTP semantics and versions.

Use the checklist to find gaps, then practice at the stated depth. Protocol internals beyond the checklist are optional unless your role needs them.

## Learn

- **Primary:** [MDN: Connection management in HTTP/1.x](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Connection_management_in_HTTP_1.x) — Persistence, setup costs, and connection lifecycle. <a class="resource-details" href="/start-here/resource-catalog/#net-connections-doc" aria-label="Resource details for MDN: Connection management in HTTP/1.x">Resource details</a>
- **Complementary:** [ByteByteGo: HTTP/1 to HTTP/2 to HTTP/3](https://www.youtube.com/watch?v=a-sBfyiXysI) — A compact visual comparison of HTTP transports. <a class="resource-details" href="/start-here/resource-catalog/#net-http-video" aria-label="Resource details for ByteByteGo: HTTP/1 to HTTP/2 to HTTP/3">Resource details</a>

## Practice

- Measure repeated requests with a reused client and a fresh client per request. Record connection count and latency while controlling for warm caches.
- Build an idle-timeout matrix for client, proxy, load balancer, and server. Explain a stale-connection failure when one layer closes first.
- Plan a rolling deployment with active requests and streams. Specify admission stop, drain duration, forced closure, and reconnect behavior.

## Readiness check

Explain a burst of connection resets after an idle period and propose a measured fix at the correct layer.

## Related topics

[Connection pooling](/technical-foundations/networking-and-web-foundations/connection-pooling/) · [Timeouts](/technical-foundations/networking-and-web-foundations/timeouts/) · [WebSockets](/technical-foundations/networking-and-web-foundations/websockets/)

[Back to Networking and web foundations](/technical-foundations/networking-and-web-foundations/)

_Resources reviewed: December 12, 2026._
