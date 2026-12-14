---
title: "Connection management"
description: "Connection churn, leaked sockets, and abrupt deployments can cause latency spikes and failures at modest request rates."
sidebar:
  order: 5
---

## What it is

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

Start with the highlighted pick, then use the other resources to close specific gaps in **What to know**. You do not need to finish them all.
- **Start with this · Guide:** [MDN: Connection management in HTTP/1.x](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Connection_management_in_HTTP_1.x) — Compare short-lived, persistent, and pipelined connections.
- **YouTube video:** [ByteByteGo: HTTP/1 to HTTP/2 to HTTP/3](https://www.youtube.com/watch?v=a-sBfyiXysI) — Compare connection reuse and multiplexing; distinguish HTTP versions from application semantics.
- **YouTube video:** [PowerCert: TCP vs UDP comparison](https://www.youtube.com/watch?v=uwoD5YsGACg) — Use the animation for transport intuition, then read framing and congestion details.
- **Open book chapter:** [Ilya Grigorik: HTTP/1.X](https://hpbn.co/http1x/) — Study persistence, connection limits, and the costs of connection churn.
- **Open book chapter:** [Ilya Grigorik: HTTP/2](https://hpbn.co/http2/) — Focus on binary framing, multiplexing, flow control, and connection reuse.
- **Engineering article:** [Cloudflare: How to stop running out of ephemeral ports](https://blog.cloudflare.com/how-to-stop-running-out-of-ephemeral-ports-and-start-to-love-long-lived-connections/) — Focus on the connection four-tuple, port exhaustion, and long-lived connections.
- **Scoped documentation:** [Envoy: Draining](https://www.envoyproxy.io/docs/envoy/latest/intro/arch_overview/operations/draining) — Read graceful draining and shutdown behavior for HTTP connections.
- **Open book section:** [Everything curl: Timeouts](https://everything.curl.dev/usingcurl/timeouts.html) — Compare connect timeout, total time, low-speed limits, and retry behavior with local commands.

## Practice

- Measure repeated requests with a reused client and a fresh client per request. Record connection count and latency while controlling for warm caches.
- Build an idle-timeout matrix for client, proxy, load balancer, and server. Explain a stale-connection failure when one layer closes first.
- Plan a rolling deployment with active requests and streams. Specify admission stop, drain duration, forced closure, and reconnect behavior.

## Readiness check

Explain a burst of connection resets after an idle period and propose a measured fix at the correct layer.

## Related topics

- [Connection pooling](/technical-foundations/networking-and-web-foundations/connection-pooling/)
- [Timeouts](/technical-foundations/networking-and-web-foundations/timeouts/)
- [WebSockets](/technical-foundations/networking-and-web-foundations/websockets/)

[Back to Networking and web foundations](/technical-foundations/networking-and-web-foundations/)
