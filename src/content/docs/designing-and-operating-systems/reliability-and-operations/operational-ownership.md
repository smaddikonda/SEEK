---
title: "Operational ownership"
description: "A field guide to Operational ownership."
sidebar:
  order: 22
---

## Definition

Operational ownership assigns responsibility for a service's user outcomes across design, deployment, on-call response, capacity, dependencies, recovery, and retirement. It includes decision authority and sustainable coverage rather than merely listing a team in a catalog.

Owners need service objectives, current documentation, dependency contacts, access, and time to address recurring failure and toil. Escalation boundaries between product teams, platform teams, and vendors must be explicit. Readiness reviews and handoffs should verify capability, not transfer an undocumented burden. Ownership also follows derived data, scheduled jobs, and resources after a feature is no longer actively developed.

## Why it matters

Reliability work persists only when an accountable team can make changes and sustain the operating model.

## What to know

- [ ] Service catalog, accountable team, authority, dependency contacts, and escalation
- [ ] SLOs, budgets, on-call coverage, access, runbooks, and readiness
- [ ] Capacity, change management, security, backup/restore, and lifecycle duties
- [ ] Toil, sustainable workload, recurring incidents, and improvement allocation
- [ ] Handoffs, vendor/platform boundaries, reviews, decommissioning, and evidence

## Depth and priority

**Depth:** Defend. **Priority:** Core for this track. **Prerequisites:** Service objectives; incident response; deployment and recovery basics.

## Learn

Start with an explanation or demo, then use the focused guides to close gaps in **What to know**. These are alternatives and complements; you do not need to finish every resource. Videos drawn from longer courses are for the indicated section, not the entire course.

- **Open book chapter:** [Google SRE: SRE Engagement Model](https://sre.google/workbook/engagement-model/) — Responsibility boundaries and readiness reviews.
- **Open book chapter:** [Google SRE: Eliminating Toil](https://sre.google/workbook/eliminating-toil/) — Identify recurring work and choose safe automation.
- **Open book chapter:** [Google SRE: On-Call](https://sre.google/workbook/on-call/) — Preparation, escalation, and sustainable rotations.
- **Open book chapter:** [Google SRE: Implementing SLOs](https://sre.google/workbook/implementing-slos/) — Choose good events, windows, and target users.
- **Open book chapter:** [Google SRE: Error Budget Policy](https://sre.google/workbook/error-budget-policy/) — Adapt the sample decision policy and escalation rules.
- **Open book chapter:** [Google SRE: Incident Response](https://sre.google/workbook/incident-response/) — Roles, coordination, and communication.
- **YouTube video:** [SREcon: Service Levels and Error Budgets](https://www.youtube.com/watch?v=iOoxtpVBQ4I) — Connect reliability targets with product decisions.
- **YouTube video:** [SREcon: Postmortem Action Items](https://www.youtube.com/watch?v=wp3JySvBknM) — Turn incident lessons into owned, verifiable work.

## Practice

- Create an ownership checklist for a new service, including data copies, background jobs, access, recovery, and escalation.
- Assess on-call load and identify one recurring source of toil that can be removed or automated safely.
- Plan a service handoff or retirement with acceptance evidence, retained responsibilities, and removal of obsolete alerts and permissions.

## Readiness check

Show that a named team can detect, mitigate, recover, improve, and eventually retire the service within a sustainable operating model.

## Related topics

[Error budgets](/designing-and-operating-systems/reliability-and-operations/error-budgets/) · [Runbooks](/designing-and-operating-systems/reliability-and-operations/runbooks/) · [Postmortems](/designing-and-operating-systems/reliability-and-operations/postmortems/)

[Back to Reliability and production operations](/designing-and-operating-systems/reliability-and-operations/)

_Resources reviewed: December 12, 2026._

