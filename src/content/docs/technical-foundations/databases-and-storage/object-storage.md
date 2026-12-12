---
title: "Object storage"
description: "A field guide to Object storage."
sidebar:
  order: 15
---

## Definition

Object storage stores data as objects addressed by keys, typically with bytes and metadata. A bucket or namespace provides organization and policy, but a prefix is not generally a filesystem directory. Large analytical files, media, exports, and backups are common uses.

Operations and guarantees vary by service. Strong visibility for individual object writes does not imply atomic transactions across many objects or table-level updates. Applications must reason about conditional writes, versioning, multipart uploads, listing, checksums, and permissions. Object immutability and append-oriented file layouts pair well with analytic engines, but require separate metadata to coordinate table changes.

## Why it matters

Many data platforms depend on object semantics, request costs, and security rather than filesystem assumptions.

## What to know

- [ ] Object keys, prefixes, metadata, checksums, and multipart uploads
- [ ] Per-object consistency, conditional writes, versioning, and concurrency
- [ ] Access policies, encryption, signed URLs, and credential scope
- [ ] Request/transfer/storage costs; lifecycle tiers and retrieval constraints
- [ ] Listing, partial failures, abandoned uploads, and multi-object commit limitations

## Depth and priority

**Depth:** Apply. **Priority:** Core for this track. **Prerequisites:** HTTP; basic access control.


## Learn

- **Primary:** [Amazon S3: Working with objects](https://docs.aws.amazon.com/AmazonS3/latest/userguide/UsingObjects.html) — Study keys, metadata, uploads, consistency, and object operations; S3 guarantees do not automatically apply to other object stores. <a class="resource-details" href="/start-here/resource-catalog/#db-object-doc" aria-label="Resource details for Amazon S3: Working with objects">Resource details</a>

## Practice

- Design an upload flow with size limits, checksums, scoped permissions, and cleanup after incomplete multipart uploads.
- Publish a multi-file export using a manifest or commit pointer. Explain what readers see if one upload fails.
- Estimate cost for many tiny objects versus fewer large ones, including requests, transfer, and retrieval behavior.

## Readiness check

Defend a safe publication and read protocol without assuming atomic rename or multi-object transactions.

## Related topics

[Data lakes](/technical-foundations/databases-and-storage/data-lakes/) · [File formats: Parquet, ORC, and Avro](/technical-foundations/databases-and-storage/file-formats/) · [Data lifecycle](/technical-foundations/databases-and-storage/data-lifecycle/)

[Back to Databases, storage, and data platforms](/technical-foundations/databases-and-storage/)

_Resources reviewed: December 12, 2026._
