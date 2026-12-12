---
title: "Backups"
description: "A field guide to Backups."
sidebar:
  order: 20
---

## Definition

A backup is a recoverable copy of data and the metadata needed to restore it. Full, incremental, physical, and logical backups support different recovery paths. Point-in-time recovery usually combines a base backup with a continuous change-log history.

Recovery point objective describes tolerable data loss; recovery time objective describes tolerable restoration time. Meeting them requires validated restores, not merely successful backup jobs. Encryption keys, database versions, access policies, and dependency state can determine whether a copy is usable. Replicas and snapshots can contribute to a recovery strategy, but their failure and deletion boundaries must be understood.

## Why it matters

A backup strategy is only useful if it can restore correct data within the business's recovery limits.

## What to know

- [ ] Full/incremental; physical/logical; snapshot and log-based recovery
- [ ] RPO/RTO, point-in-time recovery, and log continuity
- [ ] Isolation, immutability, encryption keys, permissions, and failure domains
- [ ] Restore drills, integrity checks, throughput, and application validation
- [ ] Retention, accidental deletion, corruption, regional loss, and recovery runbooks

## Depth and priority

**Depth:** Defend. **Priority:** Core for this track. **Prerequisites:** Transactions; replication; storage basics.


## Learn

Choose resources by gaps in **What to know**. Start with an explanation, try a worked example, and consult the reference when you need precision. Full courses and conference talks are optional; use the scope notes below.

### Watch

- [CMU Database Group: Database Recovery](https://www.youtube.com/watch?v=yVpzHdAP0TY) — University video · Select redo/undo and checkpoint examples. Full lecture is optional.
- [CMU Database Group: Database Logging](https://www.youtube.com/watch?v=mbelzgz-97s) — University video · Select write-ahead logging and commit durability. Full lecture is optional.

### Read and practice

- **Start here:** [Google SRE: Data integrity](https://sre.google/sre-book/data-integrity/) — Open book chapter · Focus on recovery, restore tests, and corruption detection.
- **Explore:** [PostgreSQL: Continuous archiving and point-in-time recovery](https://www.postgresql.org/docs/current/continuous-archiving.html) — Hands-on guide · Follow backup prerequisites and recovery-target examples.
- **Explore:** [PostgreSQL: pg_dump](https://www.postgresql.org/docs/current/app-pgdump.html) — Tool tutorial · Focus on format, consistency, restore scope, and version compatibility.
- **Explore:** [PostgreSQL: pg_restore](https://www.postgresql.org/docs/current/app-pgrestore.html) — Tool guide · Practice restoring a disposable database and checking the result.
- **Explore:** [Amazon S3: Object Lock](https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-lock.html) — Concept guide · Compare retention, legal holds, and deletion restrictions.

### Further reading and reference

- **Reference:** [PostgreSQL: Backup and Restore](https://www.postgresql.org/docs/current/backup.html) — Compare logical dumps, filesystem backups, continuous archiving, and point-in-time recovery; test full restoration. <a class="resource-details" href="/start-here/resource-catalog/#db-backups-doc" aria-label="Resource details for PostgreSQL: Backup and Restore">Resource details</a>

## Practice

- Restore a disposable database from backup and replay to just before an accidental deletion. Record recovery time and lost work.
- Design protection against a compromised production account deleting both live data and backups.
- Run a recovery review that includes missing keys, a changed database version, unavailable dependencies, and application-level integrity checks.

## Readiness check

Demonstrate a restore and show measured evidence that RPO/RTO and data validation requirements are met.

## Related topics

[Replication](/technical-foundations/databases-and-storage/replication/) · [Retention](/technical-foundations/databases-and-storage/retention/) · [Data lifecycle](/technical-foundations/databases-and-storage/data-lifecycle/)

[Back to Databases, storage, and data platforms](/technical-foundations/databases-and-storage/)

_Resources reviewed: December 12, 2026._

