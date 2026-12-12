---
title: "Retention and deletion"
description: "A field guide to Retention and deletion."
sidebar:
  order: 18
---

## Definition

Retention defines how long data is needed or required; deletion implements the end of permitted use or storage under the applicable policy. Data classes, business purposes, recovery needs, holds, and organizational obligations can require different schedules. A TTL marker or hidden UI record is not evidence that every copy has disappeared.

Deletion must account for replicas, caches, indexes, exports, versions, logs, and backups. Recovery can resurrect previously deleted information unless restoration includes the deletion history or another enforcement mechanism. Cryptographic erasure has key-scope and copy assumptions. Define exceptions, owners, verification, and bounded completion rather than promising universal instantaneous deletion.

## Why it matters

Lifecycle controls protect privacy while preserving justified recovery and audit requirements.

## What to know

- [ ] Purpose-based schedules, policy ownership, holds, exceptions, and contextual requirements
- [ ] Soft/hard deletion, TTL versus physical removal, and asynchronous completion
- [ ] Derived copies, replicas, versions, exports, logs, backups, and processors
- [ ] Restored deletions, tombstones, replay, and cryptographic-erasure limits
- [ ] Verification evidence, completion targets, failures, access restriction, and review

## Depth and priority

**Depth:** Apply. **Priority:** Core for this track. **Prerequisites:** Data lifecycle; backups; sensitive-data handling.

## Learn

Choose resources by gaps in **What to know**. Start with an explanation, try a worked example, and consult the reference when you need precision. Full courses and conference talks are optional; use the scope notes below.

### Watch

- [AWS: Understanding Amazon S3 lifecycle management policies](https://www.youtube.com/watch?v=c5PKWc_n2Kc) — Video · Follow transition and expiration rules; distinguish storage cleanup from application-level deletion.
- [OWASP: Striding your way to LINDDUN](https://www.youtube.com/watch?v=P1mpVL1lXlM) — Video · Select privacy-threat examples covering disclosure, identifiability, and data lifecycle.

### Read and practice

- **Start here:** [W3C: Privacy principles](https://www.w3.org/TR/privacy-principles/) — Concept guide · Select data minimization, purpose, transparency, and accountability sections.
- **Explore:** [Amazon S3: Using versioning](https://docs.aws.amazon.com/AmazonS3/latest/userguide/Versioning.html) — Guide · Trace version IDs, delete markers, and recovery.
- **Explore:** [Amazon S3: Object Lock](https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-lock.html) — Concept guide · Compare retention, legal holds, and deletion restrictions.
- **Explore:** [Apache Iceberg: Maintenance](https://iceberg.apache.org/docs/latest/maintenance/) — Practical guide · Select snapshot expiry, orphan cleanup, and compaction safety.
- **Explore:** [Google SRE: Data integrity](https://sre.google/sre-book/data-integrity/) — Open book chapter · Focus on recovery, restore tests, and corruption detection.
- **Explore:** [OWASP: User privacy protection](https://cheatsheetseries.owasp.org/cheatsheets/User_Privacy_Protection_Cheat_Sheet.html) — Practical guide · Apply minimization, user data protection, and lifecycle controls.
- **Explore:** [OpenLineage: Object model](https://openlineage.io/docs/spec/object-model/) — Illustrated guide · Trace identifiers, facets, runs, and input/output datasets.

### Further reading and reference

- **Reference:** [Amazon S3: Managing your storage lifecycle](https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-lifecycle-mgmt.html) — Study object transition, expiration, and version behavior; application copies, backups, and policy obligations need separate handling. <a class="resource-details" href="/start-here/resource-catalog/#db-lifecycle-doc" aria-label="Resource details for Amazon S3: Managing your storage lifecycle">Resource details</a>
- **Reference:** [NIST Privacy Framework](https://www.nist.gov/privacy-framework) — Use privacy risk, data processing, governance, and lifecycle resources; a framework does not establish legal compliance by itself. <a class="resource-details" href="/start-here/resource-catalog/#pse-privacy-framework" aria-label="Resource details for NIST Privacy Framework">Resource details</a>

## Practice

- Trace a user deletion across an operational store, search, object versions, analytics, exports, and backups.
- Restore an old backup in isolation and apply deletion history before allowing normal processing.
- Compare key destruction with physical deletion for shared encrypted objects and explain assumptions that prevent a blanket erasure claim.

## Readiness check

Explain when each copy becomes inaccessible or removed and demonstrate how failures, exceptions, and restores preserve the policy.

## Related topics

[Sensitive-data handling](/designing-and-operating-systems/security-privacy-and-trust/sensitive-data-handling/) · [Encryption and key management](/designing-and-operating-systems/security-privacy-and-trust/encryption-and-key-management/) · [Security incident considerations](/designing-and-operating-systems/security-privacy-and-trust/security-incident-considerations/) · [Restore testing](/designing-and-operating-systems/reliability-and-operations/restore-testing/)

[Back to Security, privacy, and trust](/designing-and-operating-systems/security-privacy-and-trust/)

_Resources reviewed: December 12, 2026._

