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

- **Primary:** [Google SRE Workbook: Incident Response](https://sre.google/workbook/incident-response/) — Study coordination, roles, communication, and learning from exercises; adapt severity and authority to the organization. <a class="resource-details" href="/start-here/resource-catalog/#hro-incident" aria-label="Resource details for Google SRE Workbook: Incident Response">Resource details</a>
- **Complementary:** [Google SRE: Emergency Response](https://sre.google/sre-book/emergency-response/) — Study mitigating impact, preparing for emergencies, and recovery; verify procedures in an isolated drill. <a class="resource-details" href="/start-here/resource-catalog/#hro-sre-emergencies" aria-label="Resource details for Google SRE: Emergency Response">Resource details</a>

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
