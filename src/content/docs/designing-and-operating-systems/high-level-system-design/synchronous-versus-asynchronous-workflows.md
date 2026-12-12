---
title: "Synchronous versus asynchronous workflows"
description: "A field guide to Synchronous versus asynchronous workflows."
sidebar:
  order: 7
---

## Definition

Synchronous workflows wait for a result within an interaction; asynchronous workflows accept work whose outcome becomes available later. The distinction concerns the caller's contract, not whether an implementation uses threads or nonblocking I/O.

Asynchrony can absorb bursts and decouple availability, but introduces durable state, delivery rules, progress reporting, cancellation, and recovery. A queue does not eliminate the work or make a multi-step operation atomic. Synchronous paths also need deadlines and safe behavior when completion is unknown. Many useful designs combine a short synchronous acceptance step with an asynchronous state machine and an explicit status API.

## Why it matters

Interaction style changes user experience, failure coupling, and who owns unfinished work.

## What to know

- [ ] Immediate completion versus accepted work; latency and freshness needs
- [ ] Deadlines, dependency fan-out, cancellation, and ambiguous outcomes
- [ ] Durable queues, state machines, retries, deduplication, and idempotency
- [ ] Progress, status, callbacks, notifications, and user-visible pending states
- [ ] Backpressure, capacity, outbox, compensation, and recovery ownership

## Depth and priority

**Depth:** Defend. **Priority:** Core for this track. **Prerequisites:** APIs; partial failure; delivery semantics.

## Learn


Choose resources for your checklist gaps; completing every item is optional. Start with a visual explanation, then use the focused guides and examples. For longer talks or chapters, follow the suggested scope.

- **Video:** [Martin Kleppmann: Event Sourcing and Stream Processing at Scale](https://www.youtube.com/watch?v=avi-TZI9t2I) — Focus on derived state, streams, and keeping copies synchronized.
- **Video:** [ByteByteGo: Why is Kafka fast?](https://www.youtube.com/watch?v=UNUz1-msbOM) — A brief illustration of sequential I/O and batching.

- **Article:** [Martin Fowler: What do you mean by “Event-Driven”?](https://martinfowler.com/articles/201701-event-driven.html) — Distinguish notifications, event-carried state, sourcing, and CQRS.
- **Hands-on tutorial:** [RabbitMQ tutorial: Work queues](https://www.rabbitmq.com/tutorials/tutorial-two-python) — Run acknowledgements, durable messages, and fair dispatch examples.
- **Focused guide:** [gRPC: Deadlines](https://grpc.io/docs/guides/deadlines/) — Propagate end-to-end deadlines and cancel work that is no longer useful.
- **Engineering article:** [AWS Builders’ Library: Avoiding insurmountable queue backlogs](https://aws.amazon.com/builders-library/avoiding-insurmountable-queue-backlogs/) — Read backlog age, drain time, and workload isolation examples.

- **Primary:** [Microsoft: Asynchronous Request-Reply pattern](https://learn.microsoft.com/en-us/azure/architecture/patterns/async-request-reply) — Study acceptance, status, completion, errors, and client behavior; define cancellation and idempotency separately. <a class="resource-details" href="/start-here/resource-catalog/#hro-async-request" aria-label="Resource details for Microsoft: Asynchronous Request-Reply pattern">Resource details</a>
- **Complementary:** [Microservices.io: Transactional Outbox](https://microservices.io/patterns/data/transactional-outbox.html) — Study atomic publication intent and relay recovery; duplicate publication still requires consumer protection. <a class="resource-details" href="/start-here/resource-catalog/#ds-outbox" aria-label="Resource details for Microservices.io: Transactional Outbox">Resource details</a>

## Practice

- Design video processing with immediate acceptance, status, cancellation, and output publication.
- Compare a synchronous payment authorization with asynchronously sending a receipt. Identify independent failure policies.
- Recover a workflow whose client disconnects after acceptance. Explain why cancellation and remote completion remain separate questions.

## Readiness check

Choose interaction boundaries and show how pending, failed, cancelled, and unknown outcomes reach a durable resolution.

## Related topics

[Queues and streams](/designing-and-operating-systems/high-level-system-design/queues-and-streams/) · [APIs](/designing-and-operating-systems/high-level-system-design/apis/) · [Failure analysis](/designing-and-operating-systems/high-level-system-design/failure-analysis/)

[Back to High-level system design](/designing-and-operating-systems/high-level-system-design/)

_Resources reviewed: December 12, 2026._

