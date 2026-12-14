---
title: "Connection pooling"
description: "Many latency and availability problems come from pool waits, connection leaks, or aggregate limits rather than slow application code."
sidebar:
  order: 16
---

## What it is

Connection pooling reuses a bounded set of connections across operations. It amortizes setup work and controls access to a remote service. A pool usually tracks idle and busy connections, enforces limits, and decides how callers wait when capacity is exhausted. HTTP/2 can multiplex requests, so pool size and request concurrency are not necessarily equal.

A pool is also a queueing system. Increasing its limit may reduce local waiting while overloading the destination. Limits multiply across application instances, which means an autoscaling event can overwhelm a dependency even when each instance appears conservatively configured.

Connections may become stale because of server idle limits, deployments, DNS changes, or network failures. Correct reuse requires cleanup, lifecycle limits, and releasing response bodies or handles according to the client's API. Defaults vary by library and version.

## Why it matters

Many latency and availability problems come from pool waits, connection leaks, or aggregate limits rather than slow application code.

## What to know

- [ ] Pool scope, ownership, reuse, maximum connections, and per-origin limits
- [ ] Acquisition queues/timeouts; active versus idle versus pending work
- [ ] HTTP multiplexing and application concurrency; sizing across replicas
- [ ] Idle eviction, maximum lifetime, stale connections, and DNS refresh
- [ ] Response consumption/closure, shutdown, leakage, and pool metrics

## Depth and priority

**Depth:** Implement. **Priority:** Core for this track. **Prerequisites:** Connection management; timeouts.

Use the checklist to find gaps, then practice at the stated depth. Protocol internals beyond the checklist are optional unless your role needs them.

## Learn

Start with the highlighted pick, then use the other resources to close specific gaps in **What to know**. You do not need to finish them all.
- **Start with this · Guide:** [MDN: Connection management in HTTP/1.x](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Connection_management_in_HTTP_1.x) — Compare short-lived, persistent, and pipelined connections.
- **YouTube selected chapter:** [Hussein Nasser: Optimizing Communication and Networking in Database Systems](https://www.youtube.com/watch?v=ixuSv0k-jWU&t=890s) — Start at Connection Pooling, 14:50; compare setup costs, bounded concurrency, and multiplexing with HTTP pools.
- **YouTube video:** [ByteByteGo: HTTP/1 to HTTP/2 to HTTP/3](https://www.youtube.com/watch?v=a-sBfyiXysI) — Compare connection reuse and multiplexing; distinguish HTTP versions from application semantics.
- **Scoped API documentation:** [Node.js: HTTP Agent](https://nodejs.org/api/http.html#class-httpagent) — Read keepAlive, maxSockets, free sockets, queued requests, and destroy; requires basic Node.js.
- **Scoped API documentation:** [Undici: Pool](https://undici.nodejs.org/#/docs/api/Pool) — Examine connections, pipelining, dispatch, and pool lifecycle for one origin.
- **Hands-on guide:** [Requests: Advanced Usage](https://requests.readthedocs.io/en/latest/user/advanced/) — Read Session Objects, Keep-Alive, Body Content Workflow, and Timeouts; basic Python required.
- **Short tutorial:** [HTTPX: Resource Limits](https://www.python-httpx.org/advanced/resource-limits/) — Set maximum connections, idle connections, and keepalive expiry.
- **Short tutorial:** [HTTPX: Timeouts](https://www.python-httpx.org/advanced/timeouts/) — Distinguish connect, read, write, and pool-acquisition timeouts.
- **Engineering article:** [Cloudflare: How to stop running out of ephemeral ports](https://blog.cloudflare.com/how-to-stop-running-out-of-ephemeral-ports-and-start-to-love-long-lived-connections/) — Focus on the connection four-tuple, port exhaustion, and long-lived connections.

## Practice

- Compare one shared HTTP client with a client created per request. Measure connections, pool waits, and latency under a bounded load.
- Model 40 application instances each permitted 50 connections against a dependency with a 1,000-connection limit. Design scaling-safe budgets.
- Create a local response-body leak or unreleased handle, observe pool exhaustion, then fix cleanup and verify recovery.

## Readiness check

Diagnose whether rising latency comes from pool acquisition, connection setup, or remote service time and justify a bounded configuration.

## Related topics

- [Connection management](/technical-foundations/networking-and-web-foundations/connection-management/)
- [Timeouts](/technical-foundations/networking-and-web-foundations/timeouts/)
- [Load balancing](/technical-foundations/networking-and-web-foundations/load-balancing/)

[Back to Networking and web foundations](/technical-foundations/networking-and-web-foundations/)
