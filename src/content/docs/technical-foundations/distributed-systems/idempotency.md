---
title: "Idempotency"
description: "A field guide to Idempotency."
sidebar:
  order: 10
---

## Definition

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

- **Primary:** [AWS Builders' Library: Making retries safe with idempotent APIs](https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/) — Study caller intent, stable identity, atomic outcome tracking, and duplicate requests; adapt retention to the actual replay horizon. <a class="resource-details" href="/start-here/resource-catalog/#ds-idempotent" aria-label="Resource details for AWS Builders' Library: Making retries safe with idempotent APIs">Resource details</a>

## Practice

- Build an idempotent order endpoint and race concurrent requests with one key. Verify one durable order and stable results.
- Reject the same key with a changed payload. Define responses while the first request is still running.
- Crash after an external payment succeeds but before saving its result. Recover through provider identity or reconciliation.

## Readiness check

Demonstrate safe concurrent retries and explain behavior after a crash and after the key-retention window.

## Related topics

[Deduplication](/technical-foundations/distributed-systems/deduplication/) · [Transactional outbox](/technical-foundations/distributed-systems/transactional-outbox/) · [Reconciliation](/technical-foundations/distributed-systems/reconciliation/)

[Back to Distributed systems](/technical-foundations/distributed-systems/)

_Resources reviewed: December 12, 2026._
