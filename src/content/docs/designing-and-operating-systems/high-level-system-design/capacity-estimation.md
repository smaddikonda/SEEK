---
title: "Capacity estimation"
description: "A field guide to Capacity estimation."
sidebar:
  order: 3
---

## Definition

Capacity estimation converts workload assumptions into approximate demand for compute, storage, network, and dependencies. It begins with units and access patterns rather than a guessed server count. Average load, peak load, burst duration, and skew answer different questions.

Useful estimates include request rates, fan-out, concurrency, payload sizes, data growth, replication, indexes, and retained history. Cache misses and retries can dominate dependency traffic. Estimates should show uncertainty and identify the next measurement that could disprove them. An order-of-magnitude model supports design choices; production limits require workload tests and continuing capacity planning.

## Why it matters

A small quantitative model exposes bottlenecks and unrealistic assumptions early.

## What to know

- [ ] Units, orders of magnitude, averages, peaks, bursts, and skew
- [ ] Requests/second, fan-out, payloads, bandwidth, and concurrency
- [ ] Storage growth, indexes, replicas, backups, retention, and compression
- [ ] Cache misses, retries, background work, and failover headroom
- [ ] Sensitivity analysis, bottleneck bounds, validation, and safety margins

## Depth and priority

**Depth:** Apply. **Priority:** Core for this track. **Prerequisites:** Requirements; basic arithmetic and latency.

## Learn


Choose resources for your checklist gaps; completing every item is optional. Start with a visual explanation, then use the focused guides and examples. For longer talks or chapters, follow the suggested scope.

- **Video:** [ByteByteGo: Scalability Simply Explained in 10 Minutes](https://www.youtube.com/watch?v=EWS_CIxttVw) — Connect bottlenecks, workload growth, caching, and partitioning.

- **Book chapter:** [Google SRE Workbook: Managing Load](https://sre.google/workbook/managing-load/) — Study overload protection and load balancing for constrained resources.
- **Book chapter:** [Google SRE: Monitoring Distributed Systems](https://sre.google/sre-book/monitoring-distributed-systems/) — Read the four golden signals and percentile discussion.
- **Practical guide:** [Brendan Gregg: The USE Method](https://www.brendangregg.com/usemethod.html) — Inventory utilization, saturation, and errors per resource.
- **Engineering article:** [AWS Builders’ Library: Timeouts, retries, and backoff with jitter](https://aws.amazon.com/builders-library/timeouts-retries-and-backoff-with-jitter/) — Focus on timeout selection, retry multiplication, and jitter.
- **Focused guide:** [FinOps Foundation: Unit economics](https://www.finops.org/framework/capabilities/unit-economics/) — Define business units, cost per unit, and decision context.

- **Primary:** [Google SRE Workbook: Non-Abstract Large System Design](https://sre.google/workbook/non-abstract-design/) — Use quantitative design, concrete requirements, and failure-domain reasoning; adapt the worked example rather than memorizing it. <a class="resource-details" href="/start-here/resource-catalog/#hro-nalsd" aria-label="Resource details for Google SRE Workbook: Non-Abstract Large System Design">Resource details</a>
- **Complementary:** [ByteByteGo: Back-Of-The-Envelope Estimation / Capacity Planning](https://www.youtube.com/watch?v=UC5xf8FbdJc) — A visual guide to workload estimation; validate production assumptions with measurements and include burst and failure cases. <a class="resource-details" href="/start-here/resource-catalog/#hro-estimation-video" aria-label="Resource details for ByteByteGo: Back-Of-The-Envelope Estimation / Capacity Planning">Resource details</a>

## Practice

- Estimate request, bandwidth, and storage demand for ten million daily uploads with a stated size distribution and retention policy.
- Use arrival rate and time-in-system to estimate concurrent work under steady conditions, then explain why an overload burst breaks a naive average.
- Double the cache miss rate and model a lost region. Identify which dependency reaches its limit first.

## Readiness check

Present an estimate with units, peak and failure cases, uncertainty, and an experiment that validates the limiting assumption.

## Related topics

[Capacity planning](/designing-and-operating-systems/reliability-and-operations/capacity-planning/) · [Fan-out](/designing-and-operating-systems/high-level-system-design/fan-out/) · [Hot spots](/designing-and-operating-systems/high-level-system-design/hot-spots/)

[Back to High-level system design](/designing-and-operating-systems/high-level-system-design/)

_Resources reviewed: December 12, 2026._

