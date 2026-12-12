---
title: "Reconciliation"
description: "A field guide to Reconciliation."
sidebar:
  order: 19
---

## Definition

Reconciliation compares independently meaningful observations to detect and repair disagreement. It can resolve missing events, unknown operation outcomes, diverged projections, or mismatched financial records. The process needs an authoritative rule, not simply two copies that happen to agree.

Counts and checksums are useful signals but may hide compensating errors or semantic differences. A repair should preserve version and concurrency rules so it does not overwrite newer legitimate work. Reconciliation can run periodically or be triggered by incidents, using bounded batches, durable progress, and an audit trail. It is an explicit recovery mechanism rather than a substitute for a reliable normal path.

## Why it matters

Some failure windows are best handled by discovering and resolving uncertain outcomes after the fact.

## What to know

- [ ] Authority and comparison boundaries; keys, versions, totals, and invariants
- [ ] Missing/extra/duplicate/conflicting records and semantic drift
- [ ] Unknown external outcomes, provider queries, and idempotent repair
- [ ] Concurrent updates, checkpoints, dry runs, bounded batches, and audit records
- [ ] Repair SLOs, drift monitoring, escalation, and validation after repair

## Depth and priority

**Depth:** Implement. **Priority:** Core for this track. **Prerequisites:** Idempotency; data quality; partial failure.

## Learn


Start with the videos for orientation, then choose the focused readings or local exercise that matches your checklist gaps. These are alternatives, not a requirement to finish every link.

- **YouTube lecture:** [Martin Kleppmann: Replication](https://www.youtube.com/watch?v=mBUCF1WGI_I) — Watch the remote-state examples and compare idempotent versus non-idempotent operations.
- **YouTube lesson:** [Confluent: What is a Kafka Consumer and How does it work?](https://www.youtube.com/watch?v=XgmJWoXQVvY) — Follow offsets, partition assignment, and consumer-group ownership.
- **Engineering article:** [AWS Builders' Library: Making retries safe with idempotent APIs](https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/) — Study stable caller intent, concurrent duplicates, atomic result tracking, and late requests.
- **Scoped implementation tutorial:** [Stripe: Webhooks](https://docs.stripe.com/webhooks) — Read duplicate events, event ordering, retries, signature verification, and local testing.
- **Short API guide:** [Stripe: Idempotent requests](https://docs.stripe.com/api/idempotent_requests) — Read key reuse, parameter matching, replayed results, and retention in a real payment API.
- **Short pattern article:** [Chris Richardson: Idempotent Consumer](https://microservices.io/patterns/communication-style/idempotent-consumer.html) — Implement a processed-message table in the same transaction as the business effect.
- **Illustrated guide:** [Microsoft: Compensating Transaction pattern](https://learn.microsoft.com/en-us/azure/architecture/patterns/compensating-transaction) — Design resumable, idempotent compensation that can fail or require manual repair.
- **Short pattern article:** [Chris Richardson: Transactional Outbox](https://microservices.io/patterns/data/transactional-outbox.html) — Trace local atomic publication intent, relay crashes, ordering, and duplicate delivery.
- **Scoped tutorial:** [PostgreSQL: Constraints](https://www.postgresql.org/docs/current/ddl-constraints.html) — Read unique, primary-key, and exclusion constraints as durable duplicate guards.

For precise details after the introductions:

- **Optional reference:** [Google SRE: Data Integrity — What You Read Is What You Wrote](https://sre.google/sre-book/data-integrity/) — Study end-to-end validation, integrity checks, and recovery; derive application-specific authority and repair rules. <a class="resource-details" href="/start-here/resource-catalog/#ds-reconcile" aria-label="Resource details for Google SRE: Data Integrity — What You Read Is What You Wrote">Resource details</a>

## Practice

- Compare orders, payment-provider outcomes, and notifications by business operation ID. Classify unresolved cases.
- Repair a stale projection while a new update arrives. Prevent the repair from overwriting the newer version.
- Build a resumable reconciliation job with a dry-run report and verify repair results against business totals.

## Readiness check

Produce a bounded, auditable repair plan with a defined authority and safe behavior under concurrent changes.

## Related topics

[Transactional outbox](/technical-foundations/distributed-systems/transactional-outbox/) · [Sagas](/technical-foundations/distributed-systems/sagas/) · [Deduplication](/technical-foundations/distributed-systems/deduplication/) · [Data quality and reconciliation](/technical-foundations/databases-and-storage/data-quality/)

[Back to Distributed systems](/technical-foundations/distributed-systems/)

_Resources reviewed: December 12, 2026._

