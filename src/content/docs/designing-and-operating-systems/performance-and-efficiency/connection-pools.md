---
title: "Connection pools"
description: "A field guide to Connection pools."
sidebar:
  order: 13
---

## Definition

A connection pool reuses a bounded set of communication channels to avoid repeated setup and control access to a destination. Its acquisition queue, connection lifetime, and per-destination limits are part of the performance model. A request can spend most of its time waiting for a pool rather than executing remotely.

Pool size is not the same as useful concurrency, particularly with multiplexed protocols. Limits multiply across replicas and clients. Increasing a pool can move waiting into the database or create connection exhaustion. Leaks, unconsumed responses, stale sockets, and timeout mismatches require lifecycle discipline and separate measurements of acquisition, setup, and service time.

## Why it matters

Pool tuning should protect the destination and explain where waiting occurs rather than merely maximize open connections.

## What to know

- [ ] Reuse, acquisition waits, active/idle/pending counts, and ownership
- [ ] Per-origin limits, multiplexing, and aggregate capacity across replicas
- [ ] Acquisition/connect/read/total timeouts and deadline budgets
- [ ] Cleanup, response consumption, leaks, idle eviction, and stale connections
- [ ] Sizing from service demand, contention, destination limits, and load tests

## Depth and priority

**Depth:** Implement. **Priority:** Core for this track. **Prerequisites:** Connection management; concurrency limits; timeouts.

## Learn


Choose resources for your checklist gaps; completing every item is optional. Start with a visual explanation, then use the focused guides and examples. For longer talks or chapters, follow the suggested scope.

- **Video:** [Jon Moore: Stop Rate Limiting! Capacity Management Done Right](https://www.youtube.com/watch?v=m64SWl9bfvk) — Focus on Little’s Law, concurrency, and isolating callers; evaluate the proposed policy against your workload.
- **Video:** [Gil Tene: How NOT to Measure Latency](https://www.youtube.com/watch?v=lJ8ydIuPFeU) — Use the measurement and coordinated-omission examples; a conference talk rather than a short primer.

- **Practical article:** [HikariCP: About Pool Sizing](https://github.com/brettwooldridge/HikariCP/wiki/About-Pool-Sizing) — Use the sizing example to reason about queues and oversubscribed databases.
- **Open-source guide:** [HikariCP configuration](https://github.com/brettwooldridge/HikariCP#configuration-knobs-baby) — Read maximumPoolSize, connectionTimeout, idleTimeout, and maxLifetime together.
- **Short guide:** [PgBouncer: Features](https://www.pgbouncer.org/features.html) — Compare session, transaction, and statement pooling compatibility.
- **Hands-on guide:** [Go: Managing connections](https://go.dev/doc/database/manage-connections) — Read maximum open/idle limits, lifetime, and pool statistics.
- **Focused guide:** [gRPC: Deadlines](https://grpc.io/docs/guides/deadlines/) — Propagate end-to-end deadlines and cancel work that is no longer useful.

- **Primary:** [Node.js: HTTP Agent documentation](https://nodejs.org/api/http.html#class-httpagent) — A concrete connection reuse and socket-limit API; defaults vary by version and do not describe every client's pooling model. <a class="resource-details" href="/start-here/resource-catalog/#net-pool-doc" aria-label="Resource details for Node.js: HTTP Agent documentation">Resource details</a>
- **Complementary:** [MDN: Connection management in HTTP/1.x](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Connection_management_in_HTTP_1.x) — Study setup and persistence costs; distinguish HTTP/1.x connections from multiplexed protocol behavior. <a class="resource-details" href="/start-here/resource-catalog/#net-connections-doc" aria-label="Resource details for MDN: Connection management in HTTP/1.x">Resource details</a>

## Practice

- Measure pool acquisition, connection setup, and service time separately during a latency incident simulation.
- Increase application replicas and verify aggregate connections remain within destination capacity.
- Reproduce an unreleased connection or unconsumed response locally, then fix cleanup and confirm the pool recovers.

## Readiness check

Diagnose pool waiting versus remote slowness and justify a bounded configuration under scale and failure.

## Related topics

[Concurrency limits](/designing-and-operating-systems/performance-and-efficiency/concurrency-limits/) · [Bottleneck analysis](/designing-and-operating-systems/performance-and-efficiency/bottleneck-analysis/) · [Latency and throughput](/designing-and-operating-systems/performance-and-efficiency/latency-and-throughput/)

[Back to Performance and efficiency](/designing-and-operating-systems/performance-and-efficiency/)

_Resources reviewed: December 12, 2026._

