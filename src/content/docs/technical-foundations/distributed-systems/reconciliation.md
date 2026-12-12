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

- **Primary:** [Google SRE: Data Integrity — What You Read Is What You Wrote](https://sre.google/sre-book/data-integrity/) — Study end-to-end validation, integrity checks, and recovery; derive application-specific authority and repair rules. <a class="resource-details" href="/start-here/resource-catalog/#ds-reconcile" aria-label="Resource details for Google SRE: Data Integrity — What You Read Is What You Wrote">Resource details</a>
- **Complementary:** [AWS Builders' Library: Making retries safe with idempotent APIs](https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/) — Study caller intent, stable identity, atomic outcome tracking, and duplicate requests; adapt retention to the actual replay horizon. <a class="resource-details" href="/start-here/resource-catalog/#ds-idempotent" aria-label="Resource details for AWS Builders' Library: Making retries safe with idempotent APIs">Resource details</a>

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
