---
title: "Geographic distribution"
description: "A field guide to Geographic distribution."
sidebar:
  order: 14
---

## Definition

Geographic distribution places data and compute across locations to serve users, satisfy placement requirements, or survive regional failures. Active-passive and active-active designs have different replication, routing, and conflict behavior. A deployment in two regions is not automatically independent or recoverable.

Distance adds communication latency, and asynchronous replication adds lag and potential loss. Synchronous coordination can constrain availability and latency. Routing changes, stale clients, shared identity or control planes, dependency placement, and failback complicate recovery. Data residency and privacy constraints should be explicit requirements rather than assumptions inferred from infrastructure names.

## Why it matters

Regional architecture changes consistency, user latency, cost, and the scope of a disaster.

## What to know

- [ ] User locality, routing, placement constraints, and regional dependencies
- [ ] Active-passive versus active-active; replication and conflict handling
- [ ] Latency, consistency, RPO/RTO, capacity, and replication lag
- [ ] Failover, fencing, DNS/client caches, failback, and data reconciliation
- [ ] Shared control planes, identity, secrets, backups, transfer cost, and testing

## Depth and priority

**Depth:** Defend. **Priority:** Role-dependent. **Prerequisites:** Replication; consistency models; disaster recovery.

Everyone should explain the tradeoffs; take this to the stated depth when regional distribution is relevant to the workload.

## Learn

- **Primary:** [AWS: Disaster Recovery of Workloads on AWS](https://docs.aws.amazon.com/whitepapers/latest/disaster-recovery-workloads-on-aws/disaster-recovery-workloads-on-aws.html) — Compare recovery strategies, objectives, dependencies, and exercises; AWS-specific mechanisms illustrate broader patterns. <a class="resource-details" href="/start-here/resource-catalog/#hro-dr-cloud" aria-label="Resource details for AWS: Disaster Recovery of Workloads on AWS">Resource details</a>
- **Complementary:** [Microsoft: Geode pattern](https://learn.microsoft.com/en-us/azure/architecture/patterns/geodes) — Study geographic service deployment and local data access; active-active behavior still needs explicit consistency and conflict rules. <a class="resource-details" href="/start-here/resource-catalog/#hro-geo-pattern" aria-label="Resource details for Microsoft: Geode pattern">Resource details</a>

## Practice

- Design regional failover for orders with explicit data-loss tolerance and duplicate-write protection.
- Compare local reads plus asynchronous writes with cross-region synchronous commitment for a stated invariant.
- Trace shared dependencies in a two-region diagram and remove a hidden regional control-plane dependency.

## Readiness check

Defend regional placement and failover with consistency, recovery, capacity, shared-dependency, and failback assumptions.

## Related topics

[Disaster recovery](/designing-and-operating-systems/reliability-and-operations/disaster-recovery/) · [Recovery objectives](/designing-and-operating-systems/reliability-and-operations/recovery-objectives/) · [Failure analysis](/designing-and-operating-systems/high-level-system-design/failure-analysis/)

[Back to High-level system design](/designing-and-operating-systems/high-level-system-design/)

_Resources reviewed: December 12, 2026._
