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

- **Primary:** [Google SRE: Postmortem Culture — Learning from Failure](https://sre.google/sre-book/postmortem-culture/) — Study incident learning, evidence, and owned actions; investigate contributing conditions rather than assigning personal blame. <a class="resource-details" href="/start-here/resource-catalog/#hro-postmortem" aria-label="Resource details for Google SRE: Postmortem Culture — Learning from Failure">Resource details</a>
- **Complementary:** [Google SRE: Effective Troubleshooting](https://sre.google/sre-book/effective-troubleshooting/) — Study hypothesis-driven diagnosis and evidence; distinguish correlated changes from established causes. <a class="resource-details" href="/start-here/resource-catalog/#hro-troubleshooting" aria-label="Resource details for Google SRE: Effective Troubleshooting">Resource details</a>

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
