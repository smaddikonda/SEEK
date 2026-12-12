---
title: "Postmortems"
description: "A field guide to Postmortems."
sidebar:
  order: 11
---

## Definition

A postmortem records a consequential incident so an organization can learn and reduce future harm. It includes user impact, the timeline, detection and response, contributing conditions, and prioritized follow-up. A blameless approach examines decisions in their context while retaining clear ownership of improvement work.

A document alone does not improve reliability. Actions need owners, completion criteria, priority, and evidence that they work. Reviews should identify successful defenses as well as gaps and share lessons beyond the immediate team. Follow-up can improve detection, containment, recovery, design, or organizational coordination rather than only prevent the exact trigger.

## Why it matters

Learning becomes operational improvement only when evidence leads to owned, validated changes.

## What to know

- [ ] Incident selection, impact, timeline, evidence, and contributing conditions
- [ ] Blameless review, uncertainty, successful defenses, and response gaps
- [ ] Action quality, owners, priorities, deadlines, and verification criteria
- [ ] Recurrence versus impact reduction; sharing and tracking lessons
- [ ] Review culture, action backlog, trend analysis, and closure

## Depth and priority

**Depth:** Apply. **Priority:** Core for this track. **Prerequisites:** Incident response; root-cause analysis.

## Learn

- **Primary:** [Google SRE: Postmortem Culture — Learning from Failure](https://sre.google/sre-book/postmortem-culture/) — Study incident learning, evidence, and owned actions; investigate contributing conditions rather than assigning personal blame. <a class="resource-details" href="/start-here/resource-catalog/#hro-postmortem" aria-label="Resource details for Google SRE: Postmortem Culture — Learning from Failure">Resource details</a>
- **Complementary:** [Google SRE Workbook: Postmortem Culture — Learning from Failure](https://sre.google/workbook/postmortem-culture/) — Study practical postmortem adoption and follow-through; success requires validated actions rather than document count. <a class="resource-details" href="/start-here/resource-catalog/#hro-postmortem-culture" aria-label="Resource details for Google SRE Workbook: Postmortem Culture — Learning from Failure">Resource details</a>

## Practice

- Write a postmortem from a tabletop timeline and distinguish verified facts from remaining hypotheses.
- Replace vague actions such as be more careful and add monitoring with measurable improvements and named owners.
- Review an old incident whose actions are complete and test whether detection or containment actually improved.

## Readiness check

Deliver a concise incident account and prioritized actions whose completion can be verified against future risk.

## Related topics

[Root-cause analysis](/designing-and-operating-systems/reliability-and-operations/root-cause-analysis/) · [Incident response](/designing-and-operating-systems/reliability-and-operations/incident-response/) · [Operational ownership](/designing-and-operating-systems/reliability-and-operations/operational-ownership/)

[Back to Reliability and production operations](/designing-and-operating-systems/reliability-and-operations/)

_Resources reviewed: December 12, 2026._
