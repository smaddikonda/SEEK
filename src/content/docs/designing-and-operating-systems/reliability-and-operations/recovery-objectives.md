---
title: "Recovery objectives"
description: "A field guide to Recovery objectives."
sidebar:
  order: 19
---

## Definition

Recovery point objective defines the maximum acceptable data-loss interval for a specified scenario. Recovery time objective defines the maximum acceptable time to restore the required business capability. They are targets, not guarantees implied by backup frequency or a replication setting.

Objectives need a starting event, restored scope, measurable end condition, and priority across user journeys. Detection, decision time, provisioning, data transfer, replay, verification, and routing all consume the recovery interval. Different datasets can have incompatible recovery points, so referential and business reconciliation may still be necessary. Measure the complete recovery path rather than one technical step.

## Why it matters

Clear objectives determine which protection strategy is sufficient and what a recovery drill must prove.

## What to know

- [ ] RPO versus RTO; scope, scenario, starting point, and end condition
- [ ] Criticality tiers, dependencies, and business continuity needs
- [ ] Backup cadence, replication lag, log continuity, and recoverable points
- [ ] Detection/decision/restore/replay/verification/routing time budgets
- [ ] Cross-dataset consistency, data-loss acceptance, measurement, and review

## Depth and priority

**Depth:** Apply. **Priority:** Core for this track. **Prerequisites:** Backups; replication; critical user journeys.

## Learn

Start with an explanation or demo, then use the focused guides to close gaps in **What to know**. These are alternatives and complements; you do not need to finish every resource. Videos drawn from longer courses are for the indicated section, not the entire course.

- **Guide:** [AWS Well-Architected: Define recovery objectives](https://docs.aws.amazon.com/wellarchitected/latest/framework/rel13-bp01.html) — Separate downtime and data-loss targets for a scenario.
- **Guide:** [AWS Well-Architected: Use defined recovery strategies](https://docs.aws.amazon.com/wellarchitected/latest/framework/rel13-bp02.html) — Compare recovery strategies against objectives.
- **Guide:** [AWS Well-Architected: Test disaster recovery](https://docs.aws.amazon.com/wellarchitected/latest/framework/rel13-bp03.html) — Measure recovery and validate business state.
- **Guide:** [PostgreSQL: Continuous archiving and point-in-time recovery](https://www.postgresql.org/docs/current/continuous-archiving.html) — WAL chain, recovery point, and restore prerequisites.
- **Guide:** [PostgreSQL: Backup and Restore](https://www.postgresql.org/docs/current/backup.html) — Choose one backup method and perform its matching restore.
- **Open book chapter:** [Google SRE: Data Integrity: What You Read Is What You Wrote](https://sre.google/sre-book/data-integrity/) — Consistency checks and recovery evidence.
- **YouTube video:** [AWS: RPO and RTO Explained](https://www.youtube.com/watch?v=rD3nBaS3OG4) — A one-minute whiteboard distinction between data loss and downtime.
- **YouTube video:** [AWS Events: Disaster Recovery of Workloads on AWS](https://www.youtube.com/watch?v=cJZw5mrxryA) — Select recovery objectives and strategy comparison; cloud mechanisms illustrate general tradeoffs.
- **Further reading:** [AWS: Disaster Recovery of Workloads on AWS](https://docs.aws.amazon.com/whitepapers/latest/disaster-recovery-workloads-on-aws/disaster-recovery-workloads-on-aws.html) — Compare recovery strategies, objectives, dependencies, and exercises; AWS-specific mechanisms illustrate broader patterns. <a class="resource-details" href="/start-here/resource-catalog/#hro-dr-cloud" aria-label="Resource details for AWS: Disaster Recovery of Workloads on AWS">Resource details</a>

## Practice

- Define objectives for orders, analytics, and uploaded media under accidental deletion and regional loss.
- Break an RTO into detection, decision, infrastructure, restore, replay, validation, and traffic budgets.
- Compare hourly backups with a five-minute RPO and identify the additional protection and evidence needed.

## Readiness check

Write scenario-specific recovery objectives and map each to a measurable, end-to-end recovery procedure.

## Related topics

[Disaster recovery](/designing-and-operating-systems/reliability-and-operations/disaster-recovery/) · [Restore testing](/designing-and-operating-systems/reliability-and-operations/restore-testing/) · [Availability and durability](/designing-and-operating-systems/reliability-and-operations/availability-and-durability/)

[Back to Reliability and production operations](/designing-and-operating-systems/reliability-and-operations/)

_Resources reviewed: December 12, 2026._

