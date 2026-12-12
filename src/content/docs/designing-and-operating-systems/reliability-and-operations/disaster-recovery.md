---
title: "Disaster recovery"
description: "A field guide to Disaster recovery."
sidebar:
  order: 18
---

## Definition

Disaster recovery restores critical service and data after a disruption beyond ordinary local recovery. It includes people, dependencies, infrastructure, data, credentials, routing, and verification. Strategies range from restoring backups into fresh capacity to warm standby and active regional deployments.

A strategy must follow recovery objectives and the failure model. Shared identity, keys, configuration, source artifacts, and control planes can block a seemingly independent recovery site. Asynchronous replication can leave missing writes, while old owners must be prevented from continuing to write. Recovery ends with validated business behavior and a safe plan for reconciliation and failback.

## Why it matters

Recovery capability is an end-to-end, rehearsed process rather than a second deployment drawn on a diagram.

## What to know

- [ ] Disaster scope, critical journeys, dependencies, and RPO/RTO
- [ ] Backup/restore, pilot light, warm standby, and active configurations
- [ ] Data/keys/artifacts/configuration recovery and isolated failure domains
- [ ] Declaration, fencing, routing, capacity, reconciliation, and failback
- [ ] Exercises, evidence, access, runbooks, ownership, and recovery validation

## Depth and priority

**Depth:** Defend. **Priority:** Core for this track. **Prerequisites:** Recovery objectives; replication; backups.

## Learn

Start with an explanation or demo, then use the focused guides to close gaps in **What to know**. These are alternatives and complements; you do not need to finish every resource. Videos drawn from longer courses are for the indicated section, not the entire course.

- **Guide:** [AWS Well-Architected: Define recovery objectives](https://docs.aws.amazon.com/wellarchitected/latest/framework/rel13-bp01.html) — Separate downtime and data-loss targets for a scenario.
- **Guide:** [AWS Well-Architected: Use defined recovery strategies](https://docs.aws.amazon.com/wellarchitected/latest/framework/rel13-bp02.html) — Compare recovery strategies against objectives.
- **Guide:** [AWS Well-Architected: Test disaster recovery](https://docs.aws.amazon.com/wellarchitected/latest/framework/rel13-bp03.html) — Measure recovery and validate business state.
- **Guide:** [PostgreSQL: Backup and Restore](https://www.postgresql.org/docs/current/backup.html) — Choose one backup method and perform its matching restore.
- **Guide:** [PostgreSQL: Continuous archiving and point-in-time recovery](https://www.postgresql.org/docs/current/continuous-archiving.html) — WAL chain, recovery point, and restore prerequisites.
- **Open book chapter:** [Google SRE: Data Integrity: What You Read Is What You Wrote](https://sre.google/sre-book/data-integrity/) — Consistency checks and recovery evidence.
- **YouTube video:** [AWS: RPO and RTO Explained](https://www.youtube.com/watch?v=rD3nBaS3OG4) — A one-minute whiteboard distinction between data loss and downtime.
- **YouTube video:** [AWS Events: Disaster Recovery of Workloads on AWS](https://www.youtube.com/watch?v=cJZw5mrxryA) — Select recovery objectives and strategy comparison; cloud mechanisms illustrate general tradeoffs.
- **Further reading:** [AWS: Disaster Recovery of Workloads on AWS](https://docs.aws.amazon.com/whitepapers/latest/disaster-recovery-workloads-on-aws/disaster-recovery-workloads-on-aws.html) — Compare recovery strategies, objectives, dependencies, and exercises; AWS-specific mechanisms illustrate broader patterns. <a class="resource-details" href="/start-here/resource-catalog/#hro-dr-cloud" aria-label="Resource details for AWS: Disaster Recovery of Workloads on AWS">Resource details</a>
- **Further reading:** [AWS Well-Architected: Reliability Pillar](https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/welcome.html) — Study foundations, change management, and failure management; AWS implementations illustrate broader reliability requirements. <a class="resource-details" href="/start-here/resource-catalog/#hro-reliable-product" aria-label="Resource details for AWS Well-Architected: Reliability Pillar">Resource details</a>

## Practice

- Design recovery for regional loss, including unavailable identity, keys, artifacts, and deployment tooling.
- Run a tabletop failover and failback with replica lag, stale clients, and an old writer that might resume.
- Measure a recovery exercise against business validation and delayed-work reconciliation, not only infrastructure startup.

## Readiness check

Demonstrate a recovery sequence that meets objectives and remains executable when the primary region and its tooling are unavailable.

## Related topics

[Recovery objectives](/designing-and-operating-systems/reliability-and-operations/recovery-objectives/) · [Restore testing](/designing-and-operating-systems/reliability-and-operations/restore-testing/) · [Geographic distribution](/designing-and-operating-systems/high-level-system-design/geographic-distribution/)

[Back to Reliability and production operations](/designing-and-operating-systems/reliability-and-operations/)

_Resources reviewed: December 12, 2026._

