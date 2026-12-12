---
title: "Mitigation"
description: "A field guide to Mitigation."
sidebar:
  order: 9
---

## Definition

Mitigation reduces the impact of an incident, potentially before the underlying cause is fully understood. Options include rollback, feature disablement, traffic shifting, admission control, isolating a dependency, or temporarily reducing functionality. The right action follows observed scope and the risks of the action itself.

Every mitigation needs a hypothesis, an expected signal, and a way to evaluate the result. Rollback may be unsafe after an incompatible schema or irreversible state change. Failover may overload the destination or create stale writers. Preserve critical evidence and coordinate changes, then confirm that improvement reaches users and that hidden backlogs or integrity issues are addressed.

## Why it matters

Fast action helps only when it reduces impact without creating a larger or less recoverable failure.

## What to know

- [ ] Containment, rollback/forward, feature flags, traffic shifts, and degradation
- [ ] Scope, blast radius, action risk, reversibility, and authorization
- [ ] Hypothesis, expected metrics, time bounds, and evaluation
- [ ] State/schema compatibility, stale authority, destination capacity, and data integrity
- [ ] Evidence preservation, coordinated changes, recovery verification, and follow-up

## Depth and priority

**Depth:** Defend. **Priority:** Core for this track. **Prerequisites:** Incident response; failure analysis; recovery.

## Learn

- **Primary:** [Google SRE: Emergency Response](https://sre.google/sre-book/emergency-response/) — Study mitigating impact, preparing for emergencies, and recovery; verify procedures in an isolated drill. <a class="resource-details" href="/start-here/resource-catalog/#hro-sre-emergencies" aria-label="Resource details for Google SRE: Emergency Response">Resource details</a>
- **Complementary:** [Google SRE Workbook: Canarying Releases](https://sre.google/workbook/canarying-releases/) — Study staged exposure, comparison signals, and release decisions; rollback safety also depends on state and schema compatibility. <a class="resource-details" href="/start-here/resource-catalog/#hro-canary" aria-label="Resource details for Google SRE Workbook: Canarying Releases">Resource details</a>

## Practice

- Choose between rollback, a feature flag, and traffic shedding for a release-associated outage with an incompatible write change.
- Plan traffic failover with destination capacity, fencing, replica lag, and client routing included.
- Evaluate a mitigation that improves API errors but leaves processing backlog growing. Decide what further action is required.

## Readiness check

Choose and evaluate a bounded mitigation with explicit risk, expected user impact, and rollback or follow-up conditions.

## Related topics

[Incident response](/designing-and-operating-systems/reliability-and-operations/incident-response/) · [Disaster recovery](/designing-and-operating-systems/reliability-and-operations/disaster-recovery/) · [Load shedding](/designing-and-operating-systems/reliability-and-operations/load-shedding/)

[Back to Reliability and production operations](/designing-and-operating-systems/reliability-and-operations/)

_Resources reviewed: December 12, 2026._
