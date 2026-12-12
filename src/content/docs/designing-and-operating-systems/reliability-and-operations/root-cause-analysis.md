---
title: "Root-cause analysis"
description: "A field guide to Root-cause analysis."
sidebar:
  order: 10
---

## Definition

Root-cause analysis reconstructs how an incident emerged from interacting conditions and why existing protections did not contain it. A trigger, a contributing condition, and an organizational or technical safeguard are different parts of the explanation. Most complex failures have several relevant causes rather than one uniquely sufficient label.

Analysis separates observed evidence from inference, records uncertainty, and tests competing explanations. Human actions should be understood in the context of available information and system design. The useful outcome is a set of changes that reduce recurrence or impact, not a story that stops at a person, typo, or vendor outage.

## Why it matters

Accurate causal reasoning targets durable improvements rather than convenient blame or speculative fixes.

## What to know

- [ ] Trigger, timeline, contributing conditions, and failed/missing safeguards
- [ ] Evidence versus hypothesis; counterfactuals and alternative explanations
- [ ] Change correlation versus causation; reproducibility and test limits
- [ ] Human factors, information available at the time, and systemic conditions
- [ ] Corrective actions, verification, residual uncertainty, and avoiding single-cause narratives

## Depth and priority

**Depth:** Apply. **Priority:** Core for this track. **Prerequisites:** Incident timelines; observability; system behavior.

## Learn

Start with an explanation or demo, then use the focused guides to close gaps in **What to know**. These are alternatives and complements; you do not need to finish every resource. Videos drawn from longer courses are for the indicated section, not the entire course.

- **Open book chapter:** [Google SRE: Postmortem Culture](https://sre.google/sre-book/postmortem-culture/) — Evidence, contributing conditions, and owned actions.
- **Open book chapter:** [Google SRE: Effective Troubleshooting](https://sre.google/sre-book/effective-troubleshooting/) — Use hypotheses and tests rather than change correlation alone.
- **Open book chapter:** [Google SRE: Postmortem Culture in Practice](https://sre.google/workbook/postmortem-culture/) — Action quality, review, and organizational adoption.
- **Open book chapter:** [Google SRE: Incident Response](https://sre.google/workbook/incident-response/) — Roles, coordination, and communication.
- **Open book chapter:** [Google SRE: Monitoring Distributed Systems](https://sre.google/sre-book/monitoring-distributed-systems/) — Read the four golden signals and alert philosophy.
- **Open book chapter:** [Google SRE: Emergency Response](https://sre.google/sre-book/emergency-response/) — Contain impact and practice response before an outage.
- **YouTube video:** [SREcon: Incident Analysis — Sue Lueder](https://www.youtube.com/watch?v=3v5-IRbenHc) — Learn from operational evidence and recurring incident patterns.
- **YouTube video:** [SREcon: Postmortem Action Items](https://www.youtube.com/watch?v=wp3JySvBknM) — Turn incident lessons into owned, verifiable work.

## Practice

- Analyze an outage triggered by a bad configuration but amplified by broad rollout and missing validation. Separate each contribution.
- Create two plausible hypotheses for a latency spike and identify evidence that could disprove each.
- Review an explanation ending in operator error and identify what safer defaults, feedback, or containment could have changed the outcome.

## Readiness check

Produce an evidence-backed causal account with uncertainty and improvements tied to specific failed safeguards.

## Related topics

[Postmortems](/designing-and-operating-systems/reliability-and-operations/postmortems/) · [Failure analysis](/designing-and-operating-systems/high-level-system-design/failure-analysis/) · [Operational ownership](/designing-and-operating-systems/reliability-and-operations/operational-ownership/)

[Back to Reliability and production operations](/designing-and-operating-systems/reliability-and-operations/)

_Resources reviewed: December 12, 2026._

