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
