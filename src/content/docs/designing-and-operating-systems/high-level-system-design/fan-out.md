---
title: "Fan-out"
description: "A field guide to Fan-out."
sidebar:
  order: 11
---

## Definition

Fan-out expands one request or event into multiple downstream operations. It appears in search aggregation, social feeds, notifications, and dependency calls. Read-time fan-out assembles results when requested; write-time fan-out prepares derived work in advance.

More parallel calls can reduce one kind of latency while increasing total demand and sensitivity to slow dependencies. Tail latency, stragglers, partial results, retry amplification, and cancellation must be addressed. A high-follower entity can dominate write-time cost, while cold readers may waste precomputation. Hybrid strategies need explicit freshness, delivery, and reconciliation rules.

## Why it matters

Fan-out multiplies resource demand and failure exposure beyond the apparent incoming request rate.

## What to know

- [ ] Read-time versus write-time fan-out; hybrid approaches
- [ ] Downstream request multiplication, concurrency, and tail latency
- [ ] Stragglers, deadlines, partial results, cancellation, and retry budgets
- [ ] Large audiences, skew, batching, queues, and precomputation
- [ ] Consistency, duplication, backfill, freshness, and cost per useful result

## Depth and priority

**Depth:** Defend. **Priority:** Core for this track. **Prerequisites:** Capacity estimation; asynchronous workflows.

## Learn


Choose resources for your checklist gaps; completing every item is optional. Start with a visual explanation, then use the focused guides and examples. For longer talks or chapters, follow the suggested scope.

- **Video:** [Jeff Dean: Taming Latency Variability](https://www.youtube.com/watch?v=S9twUcX1Zp0) — Watch the latency-variability and redundant-request sections; skip the separate deep-learning segment.
- **Video:** [Martin Kleppmann: Event Sourcing and Stream Processing at Scale](https://www.youtube.com/watch?v=avi-TZI9t2I) — Focus on derived state, streams, and keeping copies synchronized.

- **Illustrated pattern:** [Enterprise Integration Patterns: Recipient List](https://www.enterpriseintegrationpatterns.com/patterns/messaging/RecipientList.html) — Trace dynamic fan-out and recipient selection.
- **Illustrated pattern:** [Enterprise Integration Patterns: Scatter-Gather](https://www.enterpriseintegrationpatterns.com/patterns/messaging/BroadcastAggregate.html) — Follow concurrent requests, reply correlation, and completion policy.
- **Illustrated pattern:** [Enterprise Integration Patterns: Aggregator](https://www.enterpriseintegrationpatterns.com/patterns/messaging/Aggregator.html) — Choose correlation, completeness, and aggregation rules.
- **Focused guide:** [gRPC: Deadlines](https://grpc.io/docs/guides/deadlines/) — Propagate end-to-end deadlines and cancel work that is no longer useful.
- **Engineering article:** [AWS Builders’ Library: Avoiding insurmountable queue backlogs](https://aws.amazon.com/builders-library/avoiding-insurmountable-queue-backlogs/) — Read backlog age, drain time, and workload isolation examples.

- **Optional deeper reference:** [Google Research: The Tail at Scale](https://research.google/pubs/the-tail-at-scale/) — Study latency variability and fan-out; techniques such as redundant requests have extra load and side-effect constraints. <a class="resource-details" href="/start-here/resource-catalog/#hro-tail-scale" aria-label="Resource details for Google Research: The Tail at Scale">Resource details</a>
- **Complementary:** [Microsoft: Asynchronous Request-Reply pattern](https://learn.microsoft.com/en-us/azure/architecture/patterns/async-request-reply) — Study acceptance, status, completion, errors, and client behavior; define cancellation and idempotency separately. <a class="resource-details" href="/start-here/resource-catalog/#hro-async-request" aria-label="Resource details for Microsoft: Asynchronous Request-Reply pattern">Resource details</a>

## Practice

- Compare read-time and write-time feed generation for ordinary users and celebrity accounts.
- Aggregate five dependencies under a shared deadline with bounded concurrency and an explicit partial-result contract.
- Estimate notification fan-out, including retries and inactive recipients, and design backlog controls.

## Readiness check

Defend where fan-out occurs and bound its concurrency, tail latency, failure impact, and cost.

## Related topics

[Capacity estimation](/designing-and-operating-systems/high-level-system-design/capacity-estimation/) · [Queues and streams](/designing-and-operating-systems/high-level-system-design/queues-and-streams/) · [Hot spots](/designing-and-operating-systems/high-level-system-design/hot-spots/)

[Back to High-level system design](/designing-and-operating-systems/high-level-system-design/)

_Resources reviewed: December 12, 2026._

