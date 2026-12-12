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

Choose resources by gaps in **What to know**. Start with an explanation, try a worked example, and consult the reference when you need precision. Full courses and conference talks are optional; use the scope notes below.

### Watch

- [AWS: Upload a large file in multiple parts to S3](https://www.youtube.com/watch?v=y9wdBwUmRaM) — Video · Follow part upload, completion, and cleanup in a disposable test bucket.
- [AWS: Optimize large file uploads to S3](https://www.youtube.com/watch?v=xuiEBO8pkck) — Video · Focus on multipart thresholds, part size, and parallel upload behavior.

### Read and practice

- **Start here:** [Amazon S3: Multipart upload overview](https://docs.aws.amazon.com/AmazonS3/latest/userguide/mpuoverview.html) — Tutorial · Trace parts, checksums, completion, and abandoned-upload cleanup.
- **Explore:** [Amazon S3: Conditional writes](https://docs.aws.amazon.com/AmazonS3/latest/userguide/conditional-writes.html) — Worked guide · Use preconditions to prevent accidental object overwrites.
- **Explore:** [Amazon S3: Using versioning](https://docs.aws.amazon.com/AmazonS3/latest/userguide/Versioning.html) — Guide · Trace version IDs, delete markers, and recovery.
- **Explore:** [Amazon S3: Managing your storage lifecycle](https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-lifecycle-mgmt.html) — Guide · Select expiration, storage transitions, and versioned-object behavior.
- **Explore:** [Amazon S3: Object Lock](https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-lock.html) — Concept guide · Compare retention, legal holds, and deletion restrictions.
- **Explore:** [Amazon S3: Security best practices](https://docs.aws.amazon.com/AmazonS3/latest/userguide/security-best-practices.html) — Practical checklist · Focus on access boundaries, encryption, and audit.
- **Explore:** [Amazon S3: Data consistency model](https://docs.aws.amazon.com/AmazonS3/latest/userguide/Welcome.html#ConsistencyModel) — Focused section · Identify the object-level consistency boundary.

### Further reading and reference

- **Reference:** [Amazon S3: Working with objects](https://docs.aws.amazon.com/AmazonS3/latest/userguide/UsingObjects.html) — Study keys, metadata, uploads, consistency, and object operations; S3 guarantees do not automatically apply to other object stores. <a class="resource-details" href="/start-here/resource-catalog/#db-object-doc" aria-label="Resource details for Amazon S3: Working with objects">Resource details</a>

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

