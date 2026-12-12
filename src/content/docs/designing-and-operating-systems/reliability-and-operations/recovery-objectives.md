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

- **Primary:** [AWS Well-Architected: Define recovery objectives for downtime and data loss](https://docs.aws.amazon.com/wellarchitected/latest/framework/rel13-bp01.html) — Study independent RPO/RTO targets and scenario-specific scope; targets need measured recovery evidence. <a class="resource-details" href="/start-here/resource-catalog/#hro-recovery-goals" aria-label="Resource details for AWS Well-Architected: Define recovery objectives for downtime and data loss">Resource details</a>
- **Complementary:** [AWS: Disaster Recovery of Workloads on AWS](https://docs.aws.amazon.com/whitepapers/latest/disaster-recovery-workloads-on-aws/disaster-recovery-workloads-on-aws.html) — Compare recovery strategies, objectives, dependencies, and exercises; AWS-specific mechanisms illustrate broader patterns. <a class="resource-details" href="/start-here/resource-catalog/#hro-dr-cloud" aria-label="Resource details for AWS: Disaster Recovery of Workloads on AWS">Resource details</a>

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
