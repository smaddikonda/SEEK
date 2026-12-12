---
title: "Failure analysis"
description: "A field guide to Failure analysis."
sidebar:
  order: 15
---

## Definition

Failure analysis examines how a design behaves when components, dependencies, or assumptions fail. It asks which user outcomes are affected, what state may become uncertain, and which mechanisms contain or recover the damage. It should cover degraded and slow behavior as well as complete outages.

A failure matrix or failure-mode analysis ties a fault to detection, protection, mitigation, recovery, and remaining risk. Correlated dependencies can defeat apparently redundant components. Prioritize scenarios by impact and plausible exposure, then validate critical assumptions through controlled tests. The goal is an explained behavior under failure, not a claim that every fault has been eliminated.

## Why it matters

Reliability must be traceable from failure scenarios to verified user-visible behavior.

## What to know

- [ ] Failure modes, effects, blast radius, and critical user journeys
- [ ] Dependency graphs, shared fate, common-mode failures, and redundancy
- [ ] Timeouts, retries, partial writes, overload, and stale authority
- [ ] Detection, graceful degradation, mitigation, recovery, and residual risk
- [ ] Fault injection, game days, validation evidence, and prioritized follow-up

## Depth and priority

**Depth:** Defend. **Priority:** Core for this track. **Prerequisites:** Partial failure; quality attributes.

## Learn

- **Primary:** [Microsoft: Failure mode analysis](https://learn.microsoft.com/en-us/azure/well-architected/reliability/failure-mode-analysis) — Study structured failure discovery, impact, mitigations, and review; validate the most consequential assumptions with controlled tests. <a class="resource-details" href="/start-here/resource-catalog/#hro-risk-analysis" aria-label="Resource details for Microsoft: Failure mode analysis">Resource details</a>
- **Complementary:** [AWS Well-Architected: Reliability Pillar](https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/welcome.html) — Study foundations, change management, and failure management; AWS implementations illustrate broader reliability requirements. <a class="resource-details" href="/start-here/resource-catalog/#hro-reliable-product" aria-label="Resource details for AWS Well-Architected: Reliability Pillar">Resource details</a>

## Practice

- Build a failure matrix for API, database, queue, cache, identity, and configuration failures.
- Replace one clean outage with a slow dependency and compare resource exhaustion and user impact.
- Run a tabletop regional failure and identify which recovery step depends on an unavailable control plane.

## Readiness check

Present the five most consequential failure scenarios with detection, containment, recovery, and evidence for the key assumptions.

## Related topics

[Availability and durability](/designing-and-operating-systems/reliability-and-operations/availability-and-durability/) · [Disaster recovery](/designing-and-operating-systems/reliability-and-operations/disaster-recovery/) · [Mitigation](/designing-and-operating-systems/reliability-and-operations/mitigation/)

[Back to High-level system design](/designing-and-operating-systems/high-level-system-design/)

_Resources reviewed: December 12, 2026._
