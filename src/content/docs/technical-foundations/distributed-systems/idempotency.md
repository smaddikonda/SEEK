---
title: "Idempotency"
description: "Idempotency makes retry-based recovery safer without confusing repeated transport attempts with repeated business intent."
sidebar:
  order: 10
---

## What it is

An operation is idempotent when repeating it has the same intended effect as applying it once. In remote APIs, a client-provided operation key often identifies retries of one business intent. The server must bind that identity to the request and its durable outcome.

Checking a cache before acting is insufficient under concurrency or crashes. The idempotency record and protected effect need an atomic relationship or a recovery protocol. Key scope, conflicting payloads, in-progress requests, expiration, and lost responses are part of the contract. A new legitimate action must use a different identity even if its payload resembles a previous one.

## Why it matters

Idempotency makes retry-based recovery safer without confusing repeated transport attempts with repeated business intent.

## What to know

- [ ] Mathematical versus API idempotency; effect and response contracts
- [ ] Client intent, key scope, payload binding, and concurrent requests
- [ ] Atomic claim/effect/result; in-progress and unknown outcomes
- [ ] Retention, expiry, replay horizon, and reuse conflicts
- [ ] Idempotent external APIs, conditional writes, testing, and reconciliation

## Depth and priority

**Depth:** Implement. **Priority:** Core for this track. **Prerequisites:** Transactions; partial failure.

## Learn

Start with the highlighted pick, then use the other resources to close specific gaps in **What to know**. You do not need to finish them all.
- **Start with this · Engineering article:** [AWS Builders' Library: Making retries safe with idempotent APIs](https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/) — Study stable caller intent, concurrent duplicates, atomic result tracking, and late requests.
- **YouTube lecture:** [Martin Kleppmann: Replication](https://www.youtube.com/watch?v=mBUCF1WGI_I) — Watch the remote-state examples and compare idempotent versus non-idempotent operations.
- **YouTube lesson:** [Confluent: What is a Kafka Consumer and How does it work?](https://www.youtube.com/watch?v=XgmJWoXQVvY) — Follow offsets, partition assignment, and consumer-group ownership.
- **Short API guide:** [Stripe: Idempotent requests](https://docs.stripe.com/api/idempotent_requests) — Read key reuse, parameter matching, replayed results, and retention in a real payment API.
- **Short pattern article:** [Chris Richardson: Idempotent Consumer](https://microservices.io/patterns/communication-style/idempotent-consumer.html) — Implement a processed-message table in the same transaction as the business effect.
- **Scoped tutorial:** [PostgreSQL: Constraints](https://www.postgresql.org/docs/current/ddl-constraints.html) — Read unique, primary-key, and exclusion constraints as durable duplicate guards.
- **Scoped SQL reference:** [PostgreSQL: INSERT](https://www.postgresql.org/docs/current/sql-insert.html) — Work through ON CONFLICT examples and define the unique business-operation key.
- **Scoped implementation tutorial:** [Stripe: Webhooks](https://docs.stripe.com/webhooks) — Read duplicate events, event ordering, retries, signature verification, and local testing.

## Practice

- Build an idempotent order endpoint and race concurrent requests with one key. Verify one durable order and stable results.
- Reject the same key with a changed payload. Define responses while the first request is still running.
- Crash after an external payment succeeds but before saving its result. Recover through provider identity or reconciliation.

## Readiness check

Demonstrate safe concurrent retries and explain behavior after a crash and after the key-retention window.

## Related topics

- [Deduplication](/technical-foundations/distributed-systems/deduplication/)
- [Transactional outbox](/technical-foundations/distributed-systems/transactional-outbox/)
- [Reconciliation](/technical-foundations/distributed-systems/reconciliation/)

[Back to Distributed systems](/technical-foundations/distributed-systems/)
