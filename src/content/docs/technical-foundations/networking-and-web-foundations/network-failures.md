---
title: "Network failures"
description: "A field guide to Network failures."
sidebar:
  order: 17
---

## Definition

A network failure can prevent communication, delay it, or make only some paths work. Failures include resolution errors, refused connections, resets, packet loss, blackholed traffic, and partitions. A system can also be reachable but too slow to provide a useful response.

Distributed observations are incomplete. A timeout tells the caller that a result was not received within its budget; it does not prove that the request never arrived or that the server stopped. Likewise, a healthy local process says little about whether a remote caller can reach it through DNS, proxies, and firewalls.

Robust behavior combines bounded work, clear retry contracts, jitter, failure isolation, and recovery. Diagnosis separates layers and uses evidence from both sides of a boundary. Failure injection is useful when it reproduces specific hypotheses in a controlled environment.

## Why it matters

Partial failure is a normal property of distributed services, and careless recovery can make the original outage larger.

## What to know

- [ ] Name resolution, routing, firewall, connect, TLS, protocol, and application failures
- [ ] Packet loss, latency, resets, blackholes, asymmetric paths, and partitions
- [ ] Timeouts versus confirmed failure; unknown outcomes and idempotency
- [ ] Retry amplification, circuit breakers, bulkheads, budgets, and load shedding
- [ ] Failure injection, per-hop telemetry, correlation IDs, and recovery verification

## Depth and priority

**Depth:** Defend. **Priority:** Core for this track. **Prerequisites:** DNS; TCP and UDP; timeouts.

Use the checklist to find gaps, then practice at the stated depth. Protocol internals beyond the checklist are optional unless your role needs them.

## Learn

- **Primary:** [AWS Builders' Library: Challenges with distributed systems](https://aws.amazon.com/builders-library/challenges-with-distributed-systems/) — Independent failures, uncertainty, and distributed debugging. <a class="resource-details" href="/start-here/resource-catalog/#net-failures-doc" aria-label="Resource details for AWS Builders' Library: Challenges with distributed systems">Resource details</a>
- **Complementary:** [AWS Builders' Library: Timeouts, retries, and backoff with jitter](https://aws.amazon.com/builders-library/timeouts-retries-and-backoff-with-jitter/) — Timeout selection, retry amplification, idempotency, and jitter. <a class="resource-details" href="/start-here/resource-catalog/#net-timeouts-doc" aria-label="Resource details for AWS Builders' Library: Timeouts, retries, and backoff with jitter">Resource details</a>

## Practice

- Build a failure matrix for a local two-service system: refused connection, stalled response, reset, and lost response after commit. Record expected client behavior.
- Calculate retry amplification across three layers allowing three total attempts each. Redesign ownership and budgets to limit extra load.
- Run a controlled latency/loss experiment in a disposable environment. State a hypothesis, observe queue and error metrics, and verify recovery after removal.

## Readiness check

Investigate an intermittent timeout with a layer-by-layer evidence plan and propose recovery that bounds load and preserves operation semantics.

## Related topics

[Timeouts](/technical-foundations/networking-and-web-foundations/timeouts/) · [Load balancing](/technical-foundations/networking-and-web-foundations/load-balancing/) · [Browser-to-backend request lifecycle](/technical-foundations/networking-and-web-foundations/browser-to-backend-request-lifecycle/)

[Back to Networking and web foundations](/technical-foundations/networking-and-web-foundations/)

_Resources reviewed: December 12, 2026._
