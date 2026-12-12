---
title: "APIs"
description: "A field guide to APIs."
sidebar:
  order: 4
---

## Definition

An API is a contract between independently changing callers and implementations. It defines operations, representations, errors, identity, authorization, and compatibility. In high-level design, the contract should make business semantics and failure behavior understandable without requiring callers to know internal storage or deployment details.

HTTP, RPC, and asynchronous events provide different interaction patterns. Pagination, idempotency, concurrency checks, deadlines, rate limits, and schema evolution often matter more than naming conventions. A successful response must have a clear meaning: accepted for later work is different from completed. Design the contract around the caller's needs and observable guarantees.

## Why it matters

API decisions shape correctness, coupling, abuse resistance, and the ability to evolve services.

## What to know

- [ ] Resource/operation boundaries; HTTP versus RPC versus events
- [ ] Request/response schemas, validation, errors, and acceptance versus completion
- [ ] Authentication, authorization, tenant context, quotas, and abuse controls
- [ ] Idempotency, conditional updates, pagination, filtering, and deadlines
- [ ] Versioning, compatibility, deprecation, ownership, and contract tests

## Depth and priority

**Depth:** Defend. **Priority:** Core for this track. **Prerequisites:** HTTP; serialization; requirements.

## Learn

- **Primary:** [Microsoft: Web API design best practices](https://learn.microsoft.com/en-us/azure/architecture/best-practices/api-design) — Study semantics, resources, errors, pagination, versioning, and long-running work; distinguish HTTP conventions from business invariants. <a class="resource-details" href="/start-here/resource-catalog/#hro-api-design" aria-label="Resource details for Microsoft: Web API design best practices">Resource details</a>

## Practice

- Design create, status, cancel, and retry operations for an asynchronous export with clear state transitions.
- Specify pagination over a changing dataset, including stable ordering and cursor expiry.
- Evolve an API used by older clients without silently changing the meaning of a successful operation.

## Readiness check

Defend an API contract that handles authorization, concurrency, retries, partial failure, and mixed client versions.

## Related topics

[Data models](/designing-and-operating-systems/high-level-system-design/data-models/) · [Synchronous versus asynchronous workflows](/designing-and-operating-systems/high-level-system-design/synchronous-versus-asynchronous-workflows/) · [Migration planning](/designing-and-operating-systems/high-level-system-design/migration-planning/)

[Back to High-level system design](/designing-and-operating-systems/high-level-system-design/)

_Resources reviewed: December 12, 2026._
