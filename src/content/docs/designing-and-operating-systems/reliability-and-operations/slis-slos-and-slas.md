---
title: "SLIs, SLOs, and SLAs"
description: "A field guide to SLIs, SLOs, and SLAs."
sidebar:
  order: 1
---

## Definition

A service-level indicator measures an aspect of service behavior, such as the fraction of eligible requests that complete correctly within a latency bound. A service-level objective sets a target for that indicator over a defined window. A service-level agreement is an agreement whose obligations and consequences depend on its actual terms.

An objective should reflect user journeys and specify eligibility, good events, measurement location, aggregation, and exclusions. A server returning HTTP success does not prove that a workflow completed correctly. Event-based and time-based indicators answer different questions, especially with uneven traffic. Targets need product and engineering ownership.

## Why it matters

Explicit service goals make reliability work measurable and connect engineering signals to user experience.

## What to know

- [ ] User journeys, SLI specification versus implementation, and measurement location
- [ ] Good/eligible events, correctness, latency thresholds, freshness, and windows
- [ ] Request/event-based versus time-based availability; low/no-traffic cases
- [ ] SLO targets, aggregation, exclusions, uncertainty, and ownership
- [ ] SLAs versus internal objectives; dependencies and end-to-end success

## Depth and priority

**Depth:** Implement. **Priority:** Core for this track. **Prerequisites:** Metrics; service behavior; basic ratios.

## Learn

Start with an explanation or demo, then use the focused guides to close gaps in **What to know**. These are alternatives and complements; you do not need to finish every resource. Videos drawn from longer courses are for the indicated section, not the entire course.

- **Open book chapter:** [Google SRE: Implementing SLOs](https://sre.google/workbook/implementing-slos/) — Choose good events, windows, and target users.
- **Open book chapter:** [Google SRE: Monitoring Distributed Systems](https://sre.google/sre-book/monitoring-distributed-systems/) — Read the four golden signals and alert philosophy.
- **Open book chapter:** [Google SRE: Error Budget Policy](https://sre.google/workbook/error-budget-policy/) — Adapt the sample decision policy and escalation rules.
- **Open book chapter:** [Google SRE: Alerting on SLOs](https://sre.google/workbook/alerting-on-slos/) — Focus on burn rates and multiple windows.
- **Open book chapter:** [Google SRE: Monitoring](https://sre.google/workbook/monitoring/) — Choose useful signals and investigate gaps.
- **YouTube video:** [Google Cloud Tech: SLIs, SLOs, SLAs, oh my!](https://www.youtube.com/watch?v=tEylFyxbDLE) — Start with indicators, objectives, and agreements; then define an example for your service.
- **YouTube video:** [SREcon: Service Levels and Error Budgets](https://www.youtube.com/watch?v=iOoxtpVBQ4I) — Connect reliability targets with product decisions.
- **YouTube video:** [SREcon: Error Budgets and Risks](https://www.youtube.com/watch?v=zmhjJmHD8x4) — Reason about reliability investment and acceptable risk.

## Practice

- Define a checkout SLI with eligible events, successful completion, latency bound, measurement point, and window.
- Compare request-based and minute-based availability for a service with a quiet night and a large daytime outage.
- Specify an asynchronous job SLO that includes correctness and completion time rather than only successful acceptance.

## Readiness check

Write an SLI/SLO specification that two independent implementations could measure consistently and explain how it differs from an SLA.

## Related topics

[Error budgets](/designing-and-operating-systems/reliability-and-operations/error-budgets/) · [Availability and durability](/designing-and-operating-systems/reliability-and-operations/availability-and-durability/) · [Alert quality](/designing-and-operating-systems/reliability-and-operations/alert-quality/)

[Back to Reliability and production operations](/designing-and-operating-systems/reliability-and-operations/)

_Resources reviewed: December 12, 2026._

