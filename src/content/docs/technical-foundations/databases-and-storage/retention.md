---
title: "Retention"
description: "A field guide to Retention."
sidebar:
  order: 21
---

## Definition

Retention defines how long different classes of data remain available and when they become eligible for archival or deletion. It applies to operational tables, events, derived datasets, logs, snapshots, and backups. Business needs, privacy obligations, incident response, and cost can require different policies for each class.

A TTL or expiry marker is not always an immediate physical deletion guarantee. Copies may remain in caches, replicas, versioned objects, or backups until separate policies act. Legal holds and recovery requirements can override ordinary expiry. Retention therefore needs an ownership model and evidence of how deletion propagates.

## Why it matters

Unclear retention creates unnecessary cost, privacy exposure, and surprising gaps in investigation or recovery.

## What to know

- [ ] Data classification, policy ownership, minimum/maximum retention, and holds
- [ ] TTL versus physical deletion; soft deletion and tombstones
- [ ] Time partition expiry, object versions, replicas, caches, and backups
- [ ] Archive/retrieval needs, deletion evidence, and policy exceptions
- [ ] Cost, late-arriving data, event time versus processing time, and auditability

## Depth and priority

**Depth:** Apply. **Priority:** Core for this track. **Prerequisites:** Data storage basics; backups.


## Learn

- **Primary:** [Amazon S3: Managing your storage lifecycle](https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-lifecycle-mgmt.html) — Study transition and expiration rules, object versions, and operational limitations; general retention also needs application and backup policies. <a class="resource-details" href="/start-here/resource-catalog/#db-lifecycle-doc" aria-label="Resource details for Amazon S3: Managing your storage lifecycle">Resource details</a>

## Practice

- Define retention for raw events, aggregates, user records, and recovery backups. Document why the durations differ.
- Trace deletion of one user's data through operational and analytical copies, including a backup restore.
- Design partition expiry with late events and a legal hold. Verify the expiry job cannot remove held data.

## Readiness check

Explain when a record disappears from each relevant copy and which evidence demonstrates policy execution.

## Related topics

[Data lifecycle](/technical-foundations/databases-and-storage/data-lifecycle/) · [Access control, privacy, retention, and deletion](/technical-foundations/databases-and-storage/data-governance/) · [Backups](/technical-foundations/databases-and-storage/backups/)

[Back to Databases, storage, and data platforms](/technical-foundations/databases-and-storage/)

_Resources reviewed: December 12, 2026._
