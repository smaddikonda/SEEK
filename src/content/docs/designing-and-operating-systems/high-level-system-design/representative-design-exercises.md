---
title: "Representative design exercises"
description: "A field guide to Representative design exercises."
sidebar:
  order: 20
---

## Definition

Representative design exercises combine requirements, quantitative reasoning, contracts, data ownership, failure behavior, and operations in one scenario. They are a way to test whether foundational concepts can support a coherent architecture rather than a catalog of memorized component diagrams.

A useful exercise changes constraints after a first design: add a hot tenant, stricter durability, regional loss, delayed events, or a migration. Work through a small set deeply, then transfer the reasoning to a new domain. Record assumptions, access paths, limiting resources, unresolved risks, and the evidence needed before production. Practice articulation alongside the technical work.

## Why it matters

End-to-end exercises reveal gaps between knowing individual patterns and defending a complete system.

## What to know

- [ ] Request-heavy: URL shortening, search, rate limiting, and metadata services
- [ ] Fan-out/realtime: feeds, notifications, chat, and collaboration
- [ ] Stateful workflows: reservations, payments, jobs, and idempotent APIs
- [ ] Data-heavy: uploads, media processing, telemetry, and analytical pipelines
- [ ] Failure/growth variants; security, cost, migration, recovery, and clear explanation

## Depth and priority

**Depth:** Defend. **Priority:** Core for this track. **Prerequisites:** The core system-design topics; networking, storage, and distributed systems.

## Learn


Choose resources for your checklist gaps; completing every item is optional. Start with a visual explanation, then use the focused guides and examples. For longer talks or chapters, follow the suggested scope.

- **Video:** [ByteByteGo: Scalability Simply Explained in 10 Minutes](https://www.youtube.com/watch?v=EWS_CIxttVw) — Connect bottlenecks, workload growth, caching, and partitioning.
- **Video:** [ByteByteGo: Good APIs Vs Bad APIs](https://www.youtube.com/watch?v=_gQaygjm_hg) — A short visual introduction to contract design choices.

- **Illustrated pattern:** [Enterprise Integration Patterns: Scatter-Gather](https://www.enterpriseintegrationpatterns.com/patterns/messaging/BroadcastAggregate.html) — Follow concurrent requests, reply correlation, and completion policy.
- **Pattern tutorial:** [Microsoft: Sharding](https://learn.microsoft.com/en-us/azure/architecture/patterns/sharding) — Compare range, lookup, and hash routing and movement costs.
- **Engineering article:** [AWS Builders’ Library: Caching challenges and strategies](https://aws.amazon.com/builders-library/caching-challenges-and-strategies/) — Start with modal behavior, cold caches, and source protection.
- **Open book chapter:** [Google SRE Workbook: Implementing SLOs](https://sre.google/workbook/implementing-slos/) — Read the user-journey and SLI specification examples first.

- **Primary:** [Google SRE Workbook: Non-Abstract Large System Design](https://sre.google/workbook/non-abstract-design/) — Use quantitative design, concrete requirements, and failure-domain reasoning; adapt the worked example rather than memorizing it. <a class="resource-details" href="/start-here/resource-catalog/#hro-nalsd" aria-label="Resource details for Google SRE Workbook: Non-Abstract Large System Design">Resource details</a>
- **Complementary:** [ByteByteGo: 8 Most Important System Design Concepts You Should Know](https://www.youtube.com/watch?v=BTjxUS_PylA) — A compact visual refresher on common design building blocks; practice requirements and failure reasoning beyond the component overview. <a class="resource-details" href="/start-here/resource-catalog/#hro-design-video" aria-label="Resource details for ByteByteGo: 8 Most Important System Design Concepts You Should Know">Resource details</a>

## Practice

- Design a URL service or notification platform. State critical journeys, scale assumptions, API/data contracts, and one dominant bottleneck.
- Design a feed or chat system, then introduce a celebrity account, disconnected clients, and a failed region. Revisit order and freshness guarantees.
- Design uploads plus processing or a durable job scheduler. Walk through duplicate requests, poison work, a restore, and a staged migration.

## Readiness check

Defend an unfamiliar design end to end and revise it coherently when a major assumption changes.

## Related topics

[Requirements clarification](/designing-and-operating-systems/high-level-system-design/requirements-clarification/) · [Failure analysis](/designing-and-operating-systems/high-level-system-design/failure-analysis/) · [Tradeoff communication](/designing-and-operating-systems/high-level-system-design/tradeoff-communication/)

[Back to High-level system design](/designing-and-operating-systems/high-level-system-design/)

_Resources reviewed: December 12, 2026._

