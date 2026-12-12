---
title: "Queue operations"
description: "A field guide to Queue operations."
sidebar:
  order: 16
---

## Definition

Queue operations keep asynchronous work timely, recoverable, and bounded. Operators need to distinguish enqueue rate, completion rate, outstanding work, age, attempts, and poison messages. A short queue can still contain one old critical task, and a large queue can be healthy if it drains before its deadlines.

Visibility or leases, acknowledgements, offsets, retention, and dead-letter behavior differ by platform. Recovery must account for duplicates and external effects. Scaling workers is limited by partitions, task costs, and downstream capacity. Replays and purges are changes to business processing and need selection, ownership, and validation.

## Why it matters

Asynchronous acceptance is only useful when work completes safely within the required time and can be recovered.

## What to know

- [ ] Depth, oldest age, enqueue/completion rates, attempts, and lag
- [ ] Leases/visibility, acknowledgements, offsets, duplicates, and expiration
- [ ] Poison records, retries, dead letters, quarantine, and replay
- [ ] Workers, partitions, sink limits, backpressure, and backlog drain time
- [ ] Retention runway, alerts, runbooks, safe purge, and reconciliation

## Depth and priority

**Depth:** Implement. **Priority:** Core for this track. **Prerequisites:** Messaging semantics; idempotency; capacity.

## Learn

- **Primary:** [AWS Builders' Library: Avoiding insurmountable queue backlogs](https://aws.amazon.com/builders-library/avoiding-insurmountable-queue-backlogs/) — Study backlog growth, recovery rates, work age, and protective limits; queue depth alone is insufficient. <a class="resource-details" href="/start-here/resource-catalog/#hro-queue-backlog" aria-label="Resource details for AWS Builders' Library: Avoiding insurmountable queue backlogs">Resource details</a>
- **Complementary:** [RabbitMQ: Consumer Acknowledgements and Publisher Confirms](https://www.rabbitmq.com/docs/confirms) — Study publisher acceptance versus consumer processing, acknowledgement modes, and redelivery; behavior depends on queue type and configuration. <a class="resource-details" href="/start-here/resource-catalog/#ds-rabbit-confirms" aria-label="Resource details for RabbitMQ: Consumer Acknowledgements and Publisher Confirms">Resource details</a>

## Practice

- Estimate backlog drain time from arrival and completion rates and account for a slower downstream database.
- Recover expired worker ownership with a duplicate-safe handler and an observable acknowledgement boundary.
- Replay a selected dead-letter batch with preserved identity, rate limits, a dry run, and business reconciliation.

## Readiness check

Diagnose queue health from age and flow, then execute a bounded recovery without losing or duplicating business effects.

## Related topics

[Retry policies](/designing-and-operating-systems/reliability-and-operations/retry-policies/) · [Capacity planning](/designing-and-operating-systems/reliability-and-operations/capacity-planning/) · [Runbooks](/designing-and-operating-systems/reliability-and-operations/runbooks/)

[Back to Reliability and production operations](/designing-and-operating-systems/reliability-and-operations/)

_Resources reviewed: December 12, 2026._
