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

Start with an explanation or demo, then use the focused guides to close gaps in **What to know**. These are alternatives and complements; you do not need to finish every resource. Videos drawn from longer courses are for the indicated section, not the entire course.

- **Practitioner article:** [AWS Builders’ Library: Avoiding insurmountable queue backlogs](https://aws.amazon.com/builders-library/avoiding-insurmountable-queue-backlogs/) — Work age, drain rate, and recovery runway.
- **Guide:** [RabbitMQ: Acknowledgements and confirms](https://www.rabbitmq.com/docs/confirms) — Publisher acceptance, consumer completion, and redelivery.
- **Guide:** [Amazon SQS: Dead-letter queues](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-dead-letter-queues.html) — Set retry limits and investigate poison messages.
- **Guide:** [Amazon SQS: Visibility timeout](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-visibility-timeout.html) — Leases, progress, redelivery, and duplicate work.
- **Guide:** [Amazon SQS: Dead-letter queue redrive](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-configure-dead-letter-queue-redrive.html) — Control replay rate and validate downstream safety.
- **Open book chapter:** [Google SRE: Data Processing Pipelines](https://sre.google/sre-book/data-processing-pipelines/) — Select retry, checkpoint, and data-correctness sections.
- **YouTube video:** [AWS Supports You: Message Patterns and SQS Queues](https://www.youtube.com/watch?v=RAf6uniKOX4) — Watch 3:50–19:04 for queue behavior versus streaming; the later regional demo is optional.
- **YouTube video:** [AWS: Why messages reach an SQS dead-letter queue](https://www.youtube.com/watch?v=ilqSaeQ_Ebc) — A focused troubleshooting example for poison messages and retry limits.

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

