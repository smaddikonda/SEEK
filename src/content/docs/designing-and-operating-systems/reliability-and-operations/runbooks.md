---
title: "Runbooks"
description: "A field guide to Runbooks."
sidebar:
  order: 21
---

## Definition

A runbook is an operational procedure for recognizing a condition, choosing a safe action, validating the result, and escalating when needed. It should state scope, prerequisites, permissions, commands or decision steps, risks, stop conditions, and recovery or rollback options.

A useful runbook is executable by its intended responder under incident conditions. Links, credentials, tools, and dependencies must remain available during the failure it addresses. Copy-pasted commands can be dangerous when environments or identifiers differ. Rehearsal and review keep procedures aligned with current behavior. Automation can perform repeatable steps while preserving visibility, bounds, and human decision points.

## Why it matters

A tested procedure reduces cognitive load and inconsistent actions when time and information are limited.

## What to know

- [ ] Triggers, symptoms, scope, prerequisites, permissions, and ownership
- [ ] Decision points, parameterized steps, expected signals, and validation
- [ ] Risks, stop conditions, rollback, escalation, and emergency access
- [ ] Availability during outages; stale links, tooling, and dependency assumptions
- [ ] Rehearsal, automation, review dates, audit trail, and continuous updates

## Depth and priority

**Depth:** Implement. **Priority:** Core for this track. **Prerequisites:** Incident response; the service's operational model.

## Learn

Start with an explanation or demo, then use the focused guides to close gaps in **What to know**. These are alternatives and complements; you do not need to finish every resource. Videos drawn from longer courses are for the indicated section, not the entire course.

- **Open book chapter:** [Google SRE: On-Call](https://sre.google/workbook/on-call/) — Preparation, escalation, and sustainable rotations.
- **Open book chapter:** [Google SRE: Incident Response](https://sre.google/workbook/incident-response/) — Roles, coordination, and communication.
- **Open book chapter:** [Google SRE: Emergency Response](https://sre.google/sre-book/emergency-response/) — Contain impact and practice response before an outage.
- **Open book chapter:** [Google SRE: Effective Troubleshooting](https://sre.google/sre-book/effective-troubleshooting/) — Use hypotheses and tests rather than change correlation alone.
- **Guide:** [AWS Well-Architected: Test disaster recovery](https://docs.aws.amazon.com/wellarchitected/latest/framework/rel13-bp03.html) — Measure recovery and validate business state.
- **Open book chapter:** [Google SRE: SRE Engagement Model](https://sre.google/workbook/engagement-model/) — Responsibility boundaries and readiness reviews.
- **YouTube video:** [SREcon: Incident Analysis — Sue Lueder](https://www.youtube.com/watch?v=3v5-IRbenHc) — Learn from operational evidence and recurring incident patterns.
- **YouTube video:** [SREcon: Postmortem Action Items](https://www.youtube.com/watch?v=wp3JySvBknM) — Turn incident lessons into owned, verifiable work.

## Practice

- Write a runbook for rising queue age with steps to distinguish worker failure, poison work, and sink saturation.
- Have a teammate execute a restore or failover procedure in a disposable environment using only the documented prerequisites.
- Automate one repetitive diagnostic step with bounded scope, clear output, and no irreversible action by default.

## Readiness check

Enable an unfamiliar on-call engineer to diagnose and mitigate a defined condition with explicit verification and escalation.

## Related topics

[Incident response](/designing-and-operating-systems/reliability-and-operations/incident-response/) · [Queue operations](/designing-and-operating-systems/reliability-and-operations/queue-operations/) · [Operational ownership](/designing-and-operating-systems/reliability-and-operations/operational-ownership/)

[Back to Reliability and production operations](/designing-and-operating-systems/reliability-and-operations/)

_Resources reviewed: December 12, 2026._

