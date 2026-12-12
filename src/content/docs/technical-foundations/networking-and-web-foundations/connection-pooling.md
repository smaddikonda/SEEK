---
title: "Connection pooling"
description: "A field guide to Connection pooling."
sidebar:
  order: 16
---

## Definition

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

- **Primary:** [Node.js: HTTP Agent documentation](https://nodejs.org/api/http.html#class-httpagent) — Connection reuse, socket limits, queueing, and resource cleanup. <a class="resource-details" href="/start-here/resource-catalog/#net-pool-doc" aria-label="Resource details for Node.js: HTTP Agent documentation">Resource details</a>
- **Complementary:** [MDN: Connection management in HTTP/1.x](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Connection_management_in_HTTP_1.x) — Persistence, setup costs, and connection lifecycle. <a class="resource-details" href="/start-here/resource-catalog/#net-connections-doc" aria-label="Resource details for MDN: Connection management in HTTP/1.x">Resource details</a>

## Practice

- Compare one shared HTTP client with a client created per request. Measure connections, pool waits, and latency under a bounded load.
- Model 40 application instances each permitted 50 connections against a dependency with a 1,000-connection limit. Design scaling-safe budgets.
- Create a local response-body leak or unreleased handle, observe pool exhaustion, then fix cleanup and verify recovery.

## Readiness check

Diagnose whether rising latency comes from pool acquisition, connection setup, or remote service time and justify a bounded configuration.

## Related topics

[Connection management](/technical-foundations/networking-and-web-foundations/connection-management/) · [Timeouts](/technical-foundations/networking-and-web-foundations/timeouts/) · [Load balancing](/technical-foundations/networking-and-web-foundations/load-balancing/)

[Back to Networking and web foundations](/technical-foundations/networking-and-web-foundations/)

_Resources reviewed: December 12, 2026._
