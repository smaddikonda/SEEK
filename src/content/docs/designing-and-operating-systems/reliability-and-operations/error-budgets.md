---
title: "Error budgets"
description: "A field guide to Error budgets."
sidebar:
  order: 2
---

## Definition

An error budget is the amount of bad service behavior permitted by an SLO within its window. For a good-event fraction objective, the allowed bad fraction is one minus the target. The budget is a decision tool for balancing reliability improvement with product change, not permission to ignore affected users.

Burn rate compares observed bad-event rate with the allowed rate under the chosen measurement model. Rolling and calendar windows behave differently. A useful policy names decision owners, release or capacity responses, exceptions, and recovery conditions. Budget calculations must use the same denominator and eligibility rules as the SLI.

## Why it matters

A shared budget converts vague reliability disputes into explicit policies and measurable priorities.

## What to know

- [ ] Allowed versus observed bad events; request and time-based budgets
- [ ] Burn rate, remaining budget, window type, and traffic variation
- [ ] Budget policies, release decisions, exceptions, and accountability
- [ ] Fast/slow burn, detection and response time, and low traffic
- [ ] Dependency contribution, measurement gaps, resets, and recovery conditions

## Depth and priority

**Depth:** Apply. **Priority:** Core for this track. **Prerequisites:** SLIs and SLOs; ratios and monitoring.

## Learn

- **Primary:** [Google SRE Workbook: Example Error Budget Policy](https://sre.google/workbook/error-budget-policy/) — Study a concrete reliability decision policy; adapt thresholds, ownership, exceptions, and reset behavior to the service. <a class="resource-details" href="/start-here/resource-catalog/#hro-budget-policy" aria-label="Resource details for Google SRE Workbook: Example Error Budget Policy">Resource details</a>
- **Complementary:** [Google SRE Workbook: Alerting on SLOs](https://sre.google/workbook/alerting-on-slos/) — Study burn rates, precision, detection time, and multiwindow alerting; account for low traffic and missing data. <a class="resource-details" href="/start-here/resource-catalog/#hro-slo-alerts" aria-label="Resource details for Google SRE Workbook: Alerting on SLOs">Resource details</a>

## Practice

- Calculate allowed bad events for a 99.9% objective and compare two incidents at different traffic levels.
- Design a release policy for fast budget burn, slow burn, and exhausted budget, including an emergency-fix exception.
- Replay a rolling-window incident and explain why budget recovery differs from a calendar reset.

## Readiness check

Derive budget and burn rate from an SLI and use an explicit policy to justify a reliability or release decision.

## Related topics

[SLIs, SLOs, and SLAs](/designing-and-operating-systems/reliability-and-operations/slis-slos-and-slas/) · [Alert quality](/designing-and-operating-systems/reliability-and-operations/alert-quality/) · [Operational ownership](/designing-and-operating-systems/reliability-and-operations/operational-ownership/)

[Back to Reliability and production operations](/designing-and-operating-systems/reliability-and-operations/)

_Resources reviewed: December 12, 2026._
