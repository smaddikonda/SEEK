---
title: "Availability and durability"
description: "A field guide to Availability and durability."
sidebar:
  order: 3
---

## Definition

Availability describes whether a service can provide its specified useful behavior when needed. Durability describes whether accepted data remains recoverable under a stated failure model and horizon. A service can be reachable while returning incorrect or stale results, and it can be unavailable while its data remains intact.

Neither property follows from component count alone. Shared dependencies, correlated failures, acknowledgement semantics, replication, corruption, and recovery procedures determine the actual guarantee. Multiplying component availability figures requires assumptions about dependence and topology that often do not hold. Define the user-visible operation and data promise before assigning a target.

## Why it matters

Separating useful service from preserved data prevents misleading redundancy and recovery claims.

## What to know

- [ ] Useful success, measurement windows, correctness, and degradation
- [ ] Acknowledged data, recoverability, corruption, and durability horizons
- [ ] Redundancy, failure domains, shared dependencies, and common-mode failures
- [ ] Series/parallel dependency models and independence assumptions
- [ ] Replication versus backup, restore limits, regional loss, and verification

## Depth and priority

**Depth:** Defend. **Priority:** Core for this track. **Prerequisites:** Replication; SLIs; storage recovery.

## Learn

Start with an explanation or demo, then use the focused guides to close gaps in **What to know**. These are alternatives and complements; you do not need to finish every resource. Videos drawn from longer courses are for the indicated section, not the entire course.

- **Open book chapter:** [Google SRE: Implementing SLOs](https://sre.google/workbook/implementing-slos/) — Choose good events, windows, and target users.
- **Practitioner article:** [AWS Builders’ Library: Static stability using Availability Zones](https://aws.amazon.com/builders-library/static-stability-using-availability-zones/) — Reserve capacity before a failure occurs.
- **Open book chapter:** [Google SRE: Data Integrity: What You Read Is What You Wrote](https://sre.google/sre-book/data-integrity/) — Consistency checks and recovery evidence.
- **Guide:** [AWS Well-Architected: Define recovery objectives](https://docs.aws.amazon.com/wellarchitected/latest/framework/rel13-bp01.html) — Separate downtime and data-loss targets for a scenario.
- **Guide:** [AWS Well-Architected: Use defined recovery strategies](https://docs.aws.amazon.com/wellarchitected/latest/framework/rel13-bp02.html) — Compare recovery strategies against objectives.
- **Guide:** [PostgreSQL: Backup and Restore](https://www.postgresql.org/docs/current/backup.html) — Choose one backup method and perform its matching restore.
- **YouTube video:** [SREcon: Service Levels and Error Budgets](https://www.youtube.com/watch?v=iOoxtpVBQ4I) — Connect reliability targets with product decisions.
- **YouTube video:** [SREcon: Error Budgets and Risks](https://www.youtube.com/watch?v=zmhjJmHD8x4) — Reason about reliability investment and acceptable risk.
- **Further reading:** [AWS Well-Architected: Reliability Pillar](https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/welcome.html) — Study foundations, change management, and failure management; AWS implementations illustrate broader reliability requirements. <a class="resource-details" href="/start-here/resource-catalog/#hro-reliable-product" aria-label="Resource details for AWS Well-Architected: Reliability Pillar">Resource details</a>

## Practice

- Classify an outage with intact data, a healthy endpoint returning stale balances, and lost acknowledged writes.
- Review a redundant architecture for shared identity, configuration, power, and control-plane dependencies.
- Define the durability promise of an accepted upload and prove what happens if its region and one backup are unavailable.

## Readiness check

Defend availability and durability separately with operation scope, failure assumptions, and recovery evidence.

## Related topics

[Disaster recovery](/designing-and-operating-systems/reliability-and-operations/disaster-recovery/) · [Recovery objectives](/designing-and-operating-systems/reliability-and-operations/recovery-objectives/) · [Failure analysis](/designing-and-operating-systems/high-level-system-design/failure-analysis/) · [Replication guarantees](/technical-foundations/distributed-systems/replication/)

[Back to Reliability and production operations](/designing-and-operating-systems/reliability-and-operations/)

_Resources reviewed: December 12, 2026._

