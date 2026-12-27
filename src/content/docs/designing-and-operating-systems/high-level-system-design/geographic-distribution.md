---
title: "Geographic distribution"
description: "Regional architecture changes consistency, user latency, cost, and the scope of a disaster."
sidebar:
  order: 14
---

## What it is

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

Start with the highlighted pick, then use the other resources to close specific gaps in **What to know**. You do not need to finish them all.
- **Start with this · Focused guide:** [AWS: Disaster recovery options in the cloud](https://docs.aws.amazon.com/whitepapers/latest/disaster-recovery-workloads-on-aws/disaster-recovery-options-in-the-cloud.html) — Compare backup/restore, pilot light, warm standby, and multi-site strategies.
- **Video:** [ByteByteGo: 8 Tips for Designing Fault-Tolerant Systems](https://www.youtube.com/watch?v=3Lis4w4_bBc) — A short introduction to replication, failover, and graceful degradation.
- **Video:** [ByteByteGo: Scalability Simply Explained in 10 Minutes](https://www.youtube.com/watch?v=EWS_CIxttVw) — Connect bottlenecks, workload growth, caching, and partitioning.

- **Engineering article:** [AWS Builders’ Library: Static stability using Availability Zones](https://aws.amazon.com/builders-library/static-stability-using-availability-zones/) — Focus on pre-provisioned failover headroom and control-plane dependencies.
- **Focused guide:** [Route 53: Choosing a routing policy](https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/routing-policy.html) — Compare latency, failover, geographic, and weighted routing.
- **Focused guide:** [DynamoDB: Global tables](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/GlobalTables.html) — Review replication and consistency modes before choosing write placement.
- **Engineering article:** [AWS Builders’ Library: Timeouts, retries, and backoff with jitter](https://aws.amazon.com/builders-library/timeouts-retries-and-backoff-with-jitter/) — Focus on timeout selection, retry multiplication, and jitter.

- **Resource:** [AWS: Disaster Recovery of Workloads on AWS](https://docs.aws.amazon.com/whitepapers/latest/disaster-recovery-workloads-on-aws/disaster-recovery-workloads-on-aws.html) — Compare recovery strategies, objectives, dependencies, and exercises; AWS-specific mechanisms illustrate broader patterns. <a class="resource-details" href="/start-here/resource-catalog/#hro-dr-cloud" aria-label="Resource details for AWS: Disaster Recovery of Workloads on AWS">Resource details</a>
- **Complementary:** [Microsoft: Geode pattern](https://learn.microsoft.com/en-us/azure/architecture/patterns/geodes) — Study geographic service deployment and local data access; active-active behavior still needs explicit consistency and conflict rules. <a class="resource-details" href="/start-here/resource-catalog/#hro-geo-pattern" aria-label="Resource details for Microsoft: Geode pattern">Resource details</a>

## Practice

- Design regional failover for orders with explicit data-loss tolerance and duplicate-write protection.
- Compare local reads plus asynchronous writes with cross-region synchronous commitment for a stated invariant.
- Trace shared dependencies in a two-region diagram and remove a hidden regional control-plane dependency.

## Readiness check

Defend regional placement and failover with consistency, recovery, capacity, shared-dependency, and failback assumptions.

## Related topics

- [Regions, availability zones, and failure domains](/designing-and-operating-systems/cloud-and-infrastructure-engineering/regions-and-availability-zones/)
- [Disaster recovery](/designing-and-operating-systems/reliability-and-operations/disaster-recovery/)
- [Recovery objectives](/designing-and-operating-systems/reliability-and-operations/recovery-objectives/)
- [Failure analysis](/designing-and-operating-systems/high-level-system-design/failure-analysis/)

[Back to High-level system design](/designing-and-operating-systems/high-level-system-design/)
