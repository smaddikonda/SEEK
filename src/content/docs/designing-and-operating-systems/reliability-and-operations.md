---
title: "Reliability and production operations"
description: "Set user-centered goals, diagnose incidents, protect capacity, and verify production recovery."
sidebar:
  order: 2
---

Reliability is evidence that a service provides the behavior users need under its stated operating and failure conditions. Production operations makes that evidence measurable, actionable, and sustainable for an accountable team.

This track covers **22 topics**. Each page includes a definition, concept checklist, learning links, three practical scenarios, and an observable readiness check. Pair the reading with a small instrumented service and controlled operational exercises.

## Topic pages

| Topic | Focus | Depth | Priority |
|---|---|---|---|
| [SLIs, SLOs, and SLAs](/designing-and-operating-systems/reliability-and-operations/slis-slos-and-slas/) | User journeys, SLI specification versus implementation, and measurement location | Implement | Core |
| [Error budgets](/designing-and-operating-systems/reliability-and-operations/error-budgets/) | Allowed versus observed bad events; request and time-based budgets | Apply | Core |
| [Availability and durability](/designing-and-operating-systems/reliability-and-operations/availability-and-durability/) | Useful success, measurement windows, correctness, and degradation | Defend | Core |
| [Observability](/designing-and-operating-systems/reliability-and-operations/observability/) | User symptoms, hypotheses, known alerts, and exploratory diagnosis | Apply | Core |
| [Metrics, logs, and traces](/designing-and-operating-systems/reliability-and-operations/metrics-logs-and-traces/) | Counters, gauges, histograms, rates, resets, and percentile aggregation | Implement | Core |
| [Alert quality](/designing-and-operating-systems/reliability-and-operations/alert-quality/) | User symptoms versus causes; paging, tickets, dashboards, and ownership | Implement | Core |
| [Telemetry cardinality](/designing-and-operating-systems/reliability-and-operations/telemetry-cardinality/) | Label combinations, series counts, churn, and histogram bucket multiplication | Apply | Core |
| [Incident response](/designing-and-operating-systems/reliability-and-operations/incident-response/) | Triage, severity, impact, incident declaration, and escalation | Apply | Core |
| [Mitigation](/designing-and-operating-systems/reliability-and-operations/mitigation/) | Containment, rollback/forward, feature flags, traffic shifts, and degradation | Defend | Core |
| [Root-cause analysis](/designing-and-operating-systems/reliability-and-operations/root-cause-analysis/) | Trigger, timeline, contributing conditions, and failed/missing safeguards | Apply | Core |
| [Postmortems](/designing-and-operating-systems/reliability-and-operations/postmortems/) | Incident selection, impact, timeline, evidence, and contributing conditions | Apply | Core |
| [Retry policies](/designing-and-operating-systems/reliability-and-operations/retry-policies/) | Transient/permanent/unknown outcomes; safe operations and idempotency | Implement | Core |
| [Circuit breakers](/designing-and-operating-systems/reliability-and-operations/circuit-breakers/) | Closed/open/half-open behavior; thresholds, windows, and minimum samples | Apply | Core |
| [Bulkheads](/designing-and-operating-systems/reliability-and-operations/bulkheads/) | Resource/failure boundaries: pools, workers, queues, tenants, and cells | Defend | Core |
| [Load shedding](/designing-and-operating-systems/reliability-and-operations/load-shedding/) | Admission versus late cancellation; rate, concurrency, and queue bounds | Defend | Core |
| [Queue operations](/designing-and-operating-systems/reliability-and-operations/queue-operations/) | Depth, oldest age, enqueue/completion rates, attempts, and lag | Implement | Core |
| [Capacity planning](/designing-and-operating-systems/reliability-and-operations/capacity-planning/) | Forecasts, peaks/bursts, seasonality, growth, and uncertainty | Defend | Core |
| [Disaster recovery](/designing-and-operating-systems/reliability-and-operations/disaster-recovery/) | Disaster scope, critical journeys, dependencies, and RPO/RTO | Defend | Core |
| [Recovery objectives](/designing-and-operating-systems/reliability-and-operations/recovery-objectives/) | RPO versus RTO; scope, scenario, starting point, and end condition | Apply | Core |
| [Restore testing](/designing-and-operating-systems/reliability-and-operations/restore-testing/) | Backup integrity versus usable restore; full, selective, and point-in-time drills | Implement | Core |
| [Runbooks](/designing-and-operating-systems/reliability-and-operations/runbooks/) | Triggers, symptoms, scope, prerequisites, permissions, and ownership | Implement | Core |
| [Operational ownership](/designing-and-operating-systems/reliability-and-operations/operational-ownership/) | Service catalog, accountable team, authority, dependency contacts, and escalation | Defend | Core |

Core means a foundation for this track. Apply the stated depth to a representative service rather than memorizing every monitoring or cloud product. The [topic format](/start-here/topic-format/) defines depth and priority labels.

## Suggested routes

- **Define useful reliability:** [SLIs, SLOs, and SLAs](/designing-and-operating-systems/reliability-and-operations/slis-slos-and-slas/) → [Error budgets](/designing-and-operating-systems/reliability-and-operations/error-budgets/) → [Availability and durability](/designing-and-operating-systems/reliability-and-operations/availability-and-durability/). Agree on user journeys, eligibility, targets, and decision owners.
- **Build diagnostic evidence:** [Metrics, logs, and traces](/designing-and-operating-systems/reliability-and-operations/metrics-logs-and-traces/) → [Observability](/designing-and-operating-systems/reliability-and-operations/observability/) → [Telemetry cardinality](/designing-and-operating-systems/reliability-and-operations/telemetry-cardinality/) → [Alert quality](/designing-and-operating-systems/reliability-and-operations/alert-quality/). Verify both the telemetry path and the alert-delivery path.
- **Respond and learn:** [Incident response](/designing-and-operating-systems/reliability-and-operations/incident-response/) → [Mitigation](/designing-and-operating-systems/reliability-and-operations/mitigation/) → [Root-cause analysis](/designing-and-operating-systems/reliability-and-operations/root-cause-analysis/) → [Postmortems](/designing-and-operating-systems/reliability-and-operations/postmortems/). Separate reducing current impact from explaining and improving the system.
- **Protect capacity:** [Retry policies](/designing-and-operating-systems/reliability-and-operations/retry-policies/) → [Circuit breakers](/designing-and-operating-systems/reliability-and-operations/circuit-breakers/) → [Bulkheads](/designing-and-operating-systems/reliability-and-operations/bulkheads/) → [Load shedding](/designing-and-operating-systems/reliability-and-operations/load-shedding/) → [Queue operations](/designing-and-operating-systems/reliability-and-operations/queue-operations/) → [Capacity planning](/designing-and-operating-systems/reliability-and-operations/capacity-planning/). Test overload and recovery, including the downstream bottleneck.
- **Prove recoverability:** [Recovery objectives](/designing-and-operating-systems/reliability-and-operations/recovery-objectives/) → [Disaster recovery](/designing-and-operating-systems/reliability-and-operations/disaster-recovery/) → [Restore testing](/designing-and-operating-systems/reliability-and-operations/restore-testing/) → [Runbooks](/designing-and-operating-systems/reliability-and-operations/runbooks/) → [Operational ownership](/designing-and-operating-systems/reliability-and-operations/operational-ownership/). Include identity, keys, tooling, data integrity, and sustainable team coverage.

These are study routes rather than strict prerequisites. Revisit individual failure and instrumentation concepts as your exercises reveal gaps.

## Practice approach

Keep a small evidence pack: an SLI specification, budget policy, dashboard, actionable alert, incident timeline, overload result, runbook, restore record, and owned improvement list. Measure user-visible behavior rather than relying only on infrastructure health.

Use a local or disposable environment for fault injection, load tests, mutation, replay, and restore exercises. Isolate outbound actions so a restored or replayed workflow cannot charge real accounts or send real customer notifications. Record the expected invariant, actual observations, recovery time, and remaining gaps.

## Learning resources

Sources include the Google SRE books, OpenTelemetry, Prometheus, original production articles, and official pattern documentation. A Google Cloud Tech video introduces service-level terminology. Product examples have their scope recorded in the [resource catalog](/start-here/resource-catalog/); the practices apply across platforms.

## Books for deeper study

Begin with the Workbook for concrete practice, then use a second book for the failure modes or operating questions you face. Topic pages provide shorter entry points; reading these books cover to cover is optional.

| Book | Best use in this track | Access |
|---|---|---|
| [Site Reliability Engineering — Betsy Beyer, Chris Jones, Jennifer Petoff, and Niall Richard Murphy, editors](https://sre.google/sre-book/table-of-contents/) | Foundations: service objectives, overload, incidents, data integrity, and sustainable operations; this link is the original free online edition | Free online original edition; print editions paid |
| [The Site Reliability Workbook — Betsy Beyer, Niall Richard Murphy, David K. Rensin, Kent Kawahara, and Stephen Thorne, editors](https://sre.google/workbook/table-of-contents/) | Implement SLOs, alerts, incident response, canaries, and toil reduction through worked examples | Free online |
| [Release It! — Michael Nygard](https://pragprog.com/titles/mnee2/release-it-second-edition/) | Failure containment, connection pools, circuit breakers, capacity, and production stability patterns | Paid book; publisher excerpt |
| [Observability Engineering — Charity Majors, Liz Fong-Jones, and George Miranda](https://www.oreilly.com/library/view/observability-engineering/9781492076438/) | Diagnostic questions, instrumentation, high-cardinality evidence, and production feedback | Paid book or subscription; publisher preview |
| [Building Secure and Reliable Systems — Heather Adkins and coauthors](https://google.github.io/building-secure-and-reliable-systems/) | Design, recovery, incidents, and operating practices where security and reliability meet | Free online |

## Overarching courses and resources

- **Practitioner video collection:** [Google SRE video gallery](https://sre.google/resources/videos/). Choose a talk on capacity, incident analysis, service levels, or monitoring to complement the matching topic exercise.
- **Short terminology introduction:** [Google Cloud Tech: SLIs, SLOs, SLAs, oh my!](https://www.youtube.com/watch?v=tEylFyxbDLE). Follow it by writing a user-centered SLI and SLO using the Workbook.
- **Production experience:** [AWS Builders’ Library](https://aws.amazon.com/builders-library/). Read the focused articles on retries, load shedding, queue backlogs, and rollback safety as your service exercises expose those issues.
- **Instrumentation practice:** [OpenTelemetry demo](https://opentelemetry.io/docs/demo/). Trace a request through a small distributed application, inspect instrumentation and sampling, and compare the signals.
- **Metrics practice:** [Prometheus getting started](https://prometheus.io/docs/prometheus/latest/getting_started/). Collect local measurements, then add a histogram and a bounded-label alert.
- **Response practice:** [Google SRE Workbook: Incident Response](https://sre.google/workbook/incident-response/). Use its coordination model for a tabletop incident and retain a timeline, mitigation decision, and recovery evidence.

## Track readiness

- [ ] Specify SLIs, SLOs, and budgets from user outcomes and explain how an SLA differs.
- [ ] Instrument a cross-component journey and interpret rates, histograms, logs, traces, and sampling correctly.
- [ ] Control cardinality and privacy without losing necessary diagnostic coverage.
- [ ] Test that an actionable alert reaches an owner with enough time and context to respond.
- [ ] Coordinate a simulated incident, choose a bounded mitigation, and verify full recovery.
- [ ] Write an evidence-backed causal account and owned improvements that can be validated.
- [ ] Bound retries, dependency failures, queue growth, noisy neighbors, and overload.
- [ ] Plan capacity from measured limits, failure headroom, uncertainty, quotas, and lead times.
- [ ] Meet scenario-specific recovery objectives in an isolated restore or recovery drill.
- [ ] Maintain executable runbooks and sustainable ownership across deployment, operation, and retirement.

## Connected tracks

[High-level system design](/designing-and-operating-systems/high-level-system-design/) explains architectural choices. [Distributed systems](/technical-foundations/distributed-systems/) covers the guarantees behind retries, ownership, and delivery. [Databases, storage, and data platforms](/technical-foundations/databases-and-storage/) covers integrity, backups, CDC, and data-pipeline operations. Continue to [Performance and efficiency](/designing-and-operating-systems/performance-and-efficiency/) and [Delivery, testing, and platform engineering](/designing-and-operating-systems/delivery-testing-and-platform/) for their inventories.

