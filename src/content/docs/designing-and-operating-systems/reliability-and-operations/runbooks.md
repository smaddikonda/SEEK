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

- **Primary:** [Google SRE Workbook: On-Call](https://sre.google/workbook/on-call/) — Study sustainable response, preparation, and operational knowledge; adapt coverage to organization and service needs. <a class="resource-details" href="/start-here/resource-catalog/#hro-oncall" aria-label="Resource details for Google SRE Workbook: On-Call">Resource details</a>
- **Complementary:** [Google SRE Workbook: Incident Response](https://sre.google/workbook/incident-response/) — Study coordination, roles, communication, and learning from exercises; adapt severity and authority to the organization. <a class="resource-details" href="/start-here/resource-catalog/#hro-incident" aria-label="Resource details for Google SRE Workbook: Incident Response">Resource details</a>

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
