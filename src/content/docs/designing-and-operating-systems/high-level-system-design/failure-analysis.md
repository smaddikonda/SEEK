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


Choose resources for your checklist gaps; completing every item is optional. Start with a visual explanation, then use the focused guides and examples. For longer talks or chapters, follow the suggested scope.

- **Video:** [ByteByteGo: 8 Tips for Designing Fault-Tolerant Systems](https://www.youtube.com/watch?v=3Lis4w4_bBc) — A short introduction to replication, failover, and graceful degradation.
- **Video:** [Martin Fowler: Microservices](https://www.youtube.com/watch?v=2yko4TbC8cI) — Watch the component boundaries and operational tradeoffs discussion.

- **Book chapter:** [Google SRE: Addressing Cascading Failures](https://sre.google/sre-book/addressing-cascading-failures/) — Read the overload cascade and recovery examples.
- **Engineering article:** [AWS Builders’ Library: Timeouts, retries, and backoff with jitter](https://aws.amazon.com/builders-library/timeouts-retries-and-backoff-with-jitter/) — Focus on timeout selection, retry multiplication, and jitter.
- **Engineering article:** [AWS Builders’ Library: Static stability using Availability Zones](https://aws.amazon.com/builders-library/static-stability-using-availability-zones/) — Focus on pre-provisioned failover headroom and control-plane dependencies.
- **Short guide:** [Principles of Chaos Engineering](https://principlesofchaos.org/) — Define steady state, realistic failures, and a bounded experiment.
- **Illustrated pattern:** [Microsoft: Bulkhead](https://learn.microsoft.com/en-us/azure/architecture/patterns/bulkhead) — Separate pools to constrain failure propagation.
- **Illustrated pattern:** [Microsoft: Circuit Breaker](https://learn.microsoft.com/en-us/azure/architecture/patterns/circuit-breaker) — Trace open, half-open, and closed states and recovery probes.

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

