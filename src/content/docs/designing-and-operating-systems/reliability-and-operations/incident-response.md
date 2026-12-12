---
title: "Incident response"
description: "A field guide to Incident response."
sidebar:
  order: 8
---

## Definition

Incident response coordinates detection, assessment, mitigation, communication, and recovery during harmful production behavior. Its immediate purpose is to reduce impact while keeping actions and evidence understandable. A shared severity model helps choose urgency and participation.

Incident command, operational execution, communication, and timeline recording are distinct responsibilities even if one person initially covers several. Uncoordinated changes can amplify uncertainty and delay recovery. Responders need clear authority, handoffs, dependency escalation, and a durable record of decisions. Restoration must be verified from user outcomes, followed by recovery of delayed work and later analysis.

## Why it matters

Operational effectiveness depends on coordinated decisions and communication as well as technical diagnosis.

## What to know

- [ ] Triage, severity, impact, incident declaration, and escalation
- [ ] Incident command, operations, communications, scribing, and handoffs
- [ ] Mitigation priorities, hypothesis tracking, change coordination, and evidence
- [ ] Internal/customer updates, dependency coordination, and decision logs
- [ ] Recovery verification, residual backlog, exit criteria, and follow-up

## Depth and priority

**Depth:** Apply. **Priority:** Core for this track. **Prerequisites:** Observability; alerting; runbooks.

## Learn

Start with an explanation or demo, then use the focused guides to close gaps in **What to know**. These are alternatives and complements; you do not need to finish every resource. Videos drawn from longer courses are for the indicated section, not the entire course.

- **Open book chapter:** [Google SRE: Incident Response](https://sre.google/workbook/incident-response/) — Roles, coordination, and communication.
- **Open book chapter:** [Google SRE: Emergency Response](https://sre.google/sre-book/emergency-response/) — Contain impact and practice response before an outage.
- **Open book chapter:** [Google SRE: Effective Troubleshooting](https://sre.google/sre-book/effective-troubleshooting/) — Use hypotheses and tests rather than change correlation alone.
- **Open book chapter:** [Google SRE: On-Call](https://sre.google/workbook/on-call/) — Preparation, escalation, and sustainable rotations.
- **Open book chapter:** [Google SRE: Postmortem Culture](https://sre.google/sre-book/postmortem-culture/) — Evidence, contributing conditions, and owned actions.
- **YouTube video:** [SREcon: Incident Analysis — Sue Lueder](https://www.youtube.com/watch?v=3v5-IRbenHc) — Learn from operational evidence and recurring incident patterns.
- **YouTube video:** [SREcon: Postmortem Action Items](https://www.youtube.com/watch?v=wp3JySvBknM) — Turn incident lessons into owned, verifiable work.
- **Open book chapter:** [Google SRE: Monitoring](https://sre.google/workbook/monitoring/) — Choose useful signals and investigate gaps.

## Practice

- Run a tabletop checkout outage with an incident commander, operator, and communicator. Record decisions and impact updates.
- Hand an active incident to another time zone with known facts, hypotheses, changes, risks, and next actions.
- Define recovery exit criteria that include customer success and delayed work rather than only green infrastructure.

## Readiness check

Lead a short incident simulation with coordinated mitigation, useful updates, a timeline, and verified recovery.

## Related topics

[Mitigation](/designing-and-operating-systems/reliability-and-operations/mitigation/) · [Runbooks](/designing-and-operating-systems/reliability-and-operations/runbooks/) · [Postmortems](/designing-and-operating-systems/reliability-and-operations/postmortems/)

[Back to Reliability and production operations](/designing-and-operating-systems/reliability-and-operations/)

_Resources reviewed: December 12, 2026._

