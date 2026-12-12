---
title: "Access control, privacy, retention, and deletion"
description: "A field guide to Access control, privacy, retention, and deletion."
sidebar:
  order: 40
---

## Definition

Data governance defines accountable rules for how data is accessed, used, retained, and removed across systems. Technical controls translate classification and purpose into permissions, row or column filtering, encryption, audit records, and lifecycle automation. Governance must follow copies rather than stop at the source database.

A dataset can be exposed through direct storage access even when an analytical engine enforces a careful policy. Exports, service identities, caches, and restored backups create additional paths. Deletion may require propagation and documented exceptions such as legal holds. Applicable legal duties need organization-specific interpretation; engineering makes the chosen policy enforceable and observable.

## Why it matters

Shared data platforms increase the number of access paths and copies that must obey an explicit policy.

## What to know

- [ ] Classification, purpose, ownership, least privilege, and identity lifecycle
- [ ] Storage versus engine permissions; row/column policies and masking
- [ ] Encryption/key access, audit trails, exports, and service accounts
- [ ] Deletion propagation, retention, legal holds, and restored copies
- [ ] Cross-account sharing, policy testing, evidence, and incident response

## Depth and priority

**Depth:** Defend. **Priority:** Core for this track. **Prerequisites:** Access control basics; retention; data lineage.


## Learn

Choose resources by gaps in **What to know**. Start with an explanation, try a worked example, and consult the reference when you need precision. Full courses and conference talks are optional; use the scope notes below.

### Watch

- [DataHub: Lineage 101](https://www.youtube.com/watch?v=rONGpsndzRw) — Video · Trace upstream/downstream dependencies and impact analysis; compare captured lineage with missing external copies.
- [OWASP: Striding your way to LINDDUN](https://www.youtube.com/watch?v=P1mpVL1lXlM) — Video · Select privacy-threat examples covering disclosure, identifiability, and data lifecycle.

### Read and practice

- **Start here:** [DataHub: Architecture](https://docs.datahub.com/docs/architecture/architecture) — Illustrated guide · Separate metadata ingestion, search, and serving.
- **Explore:** [dbt: Model contracts](https://docs.getdbt.com/docs/mesh/govern/model-contracts) — Guide · Distinguish schema contracts from semantic quality guarantees.
- **Explore:** [Amazon S3: Security best practices](https://docs.aws.amazon.com/AmazonS3/latest/userguide/security-best-practices.html) — Practical checklist · Focus on access boundaries, encryption, and audit.
- **Explore:** [Amazon S3: Object Lock](https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-lock.html) — Concept guide · Compare retention, legal holds, and deletion restrictions.
- **Explore:** [OpenLineage: Facets](https://openlineage.io/docs/spec/facets/) — Focused guide · Select schema, ownership, quality, and version metadata.
- **Explore:** [AWS Glue: Data Catalog](https://docs.aws.amazon.com/glue/latest/dg/catalog-and-crawler.html) — Concept guide · Trace metadata, crawlers, ownership, and discovery.
- **Explore:** [Google SRE: Data integrity](https://sre.google/sre-book/data-integrity/) — Open book chapter · Focus on recovery, restore tests, and corruption detection.

### Further reading and reference

- **Reference:** [AWS Lake Formation: What is Lake Formation?](https://docs.aws.amazon.com/lake-formation/latest/dg/what-is-lake-formation.html) — A concrete governance model for cataloged lake data; follow permission and access-control chapters and inspect direct-storage access paths. <a class="resource-details" href="/start-here/resource-catalog/#db-governance-doc" aria-label="Resource details for AWS Lake Formation: What is Lake Formation?">Resource details</a>
- **Reference:** [Amazon S3: Managing your storage lifecycle](https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-lifecycle-mgmt.html) — Study transition and expiration rules, object versions, and operational limitations; general retention also needs application and backup policies. <a class="resource-details" href="/start-here/resource-catalog/#db-lifecycle-doc" aria-label="Resource details for Amazon S3: Managing your storage lifecycle">Resource details</a>

## Practice

- Design permissions for analysts, pipeline writers, support staff, and a query engine. Check direct object access cannot bypass restrictions.
- Trace a deletion request through raw data, curated tables, search, exports, and backups. Define exceptions and verification evidence.
- Test row/column restrictions with representative identities and inspect audit evidence for reads, exports, and privilege changes.

## Readiness check

Defend an enforceable access and deletion policy across storage, query engines, derived copies, and recovery.

## Related topics

[Retention](/technical-foundations/databases-and-storage/retention/) · [Data lineage, provenance, and discoverability](/technical-foundations/databases-and-storage/data-lineage/) · [Catalogs, schemas, and metadata management](/technical-foundations/databases-and-storage/data-catalogs/)

[Back to Databases, storage, and data platforms](/technical-foundations/databases-and-storage/)

_Resources reviewed: December 12, 2026._

