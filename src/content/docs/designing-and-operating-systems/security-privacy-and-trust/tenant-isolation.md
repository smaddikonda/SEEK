---
title: "Tenant isolation"
description: "A field guide to Tenant isolation."
sidebar:
  order: 7
---

## Definition

Tenant isolation prevents one customer or organizational context from accessing or disrupting another beyond the explicitly shared service contract. It spans data, identity, compute, storage, caches, messages, logs, administration, and recovery. Infrastructure separation is one control, not the complete policy.

Tenant identity must come from a trusted authenticated context and remain bound to every resource and background operation. Shared keys, exports, signed URLs, query filters, and support tools can bypass otherwise careful APIs. Tests should include indirect object references, cross-tenant list results, stale permissions, and restored data. Capacity isolation also protects availability from noisy neighbors.

## Why it matters

A single missed path can undermine an otherwise well-isolated multitenant architecture.

## What to know

- [ ] Trusted tenant binding in identity, APIs, data keys, caches, and events
- [ ] Pooled/siloed/bridge controls and direct-storage/administrative access
- [ ] Object/list/export/field checks, signed links, and cross-tenant references
- [ ] Background work, search/analytics copies, deletion, backup/restore, and support tools
- [ ] Noisy neighbors, quotas, audit evidence, boundary tests, and incident scope

## Depth and priority

**Depth:** Implement. **Priority:** Core for this track. **Prerequisites:** Authorization; multitenant architecture.

## Learn

Choose resources by gaps in **What to know**. Start with an explanation, try a worked example, and consult the reference when you need precision. Full courses and conference talks are optional; use the scope notes below.

### Watch

- [AWS Partner Network: Tenant isolation and data partitioning](https://www.youtube.com/watch?v=7MRugm27CJo) — Video · Compare tenant identity, resource isolation, and partitioned data access.
- [AWS: Lambda tenant isolation](https://www.youtube.com/watch?v=wicD8G0rn1Y) — Video · Focus on pooled compute boundaries and tenant context; treat Lambda as one implementation example.

### Read and practice

- **Start here:** [AWS: Multitenant data isolation with PostgreSQL row-level security](https://aws.amazon.com/blogs/database/multi-tenant-data-isolation-with-postgresql-row-level-security/) — Original hands-on article · Compare silo/bridge/pool models, then test row-level tenant filtering and bypass risks.
- **Explore:** [Microsoft: Architectural considerations in a multitenant solution](https://learn.microsoft.com/en-us/azure/architecture/guide/multitenant/overview) — Architecture guide · Select tenant boundaries, scale, isolation, and operational tradeoffs.
- **Explore:** [PortSwigger Academy: Access control](https://portswigger.net/web-security/access-control) — Tutorial and labs · Trace vertical, horizontal, and object-level authorization failures. Read the explanation, then try one relevant lab.
- **Explore:** [OWASP API1: Broken object level authorization](https://owasp.org/API-Security/editions/2023/en/0xa1-broken-object-level-authorization/) — Short worked example · Bind object access to the trusted caller and tenant.
- **Explore:** [AWS IAM: Policy evaluation logic](https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic.html) — Illustrated guide · Trace allows, explicit denies, and multiple policy types.
- **Explore:** [DynamoDB: Data modeling building blocks](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/data-modeling-blocks.html) — Worked examples · Select composite sort keys, sparse indexes, and multitenancy.
- **Explore:** [OWASP: Logging](https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html) — Practical guide · Select event fields, redaction, integrity, and failure behavior.

### Further reading and reference

- **Reference:** [OWASP: Multi-Tenant Application Security Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Multi_Tenant_Security_Cheat_Sheet.html) — Study tenant context, data boundaries, shared infrastructure, and test coverage across indirect paths. <a class="resource-details" href="/start-here/resource-catalog/#pse-multitenant-security" aria-label="Resource details for OWASP: Multi-Tenant Application Security Cheat Sheet">Resource details</a>
- **Reference:** [OWASP: Authorization Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html) — Study deny-by-default enforcement, object checks, policy models, and testing across every entry point. <a class="resource-details" href="/start-here/resource-catalog/#pse-authorization" aria-label="Resource details for OWASP: Authorization Cheat Sheet">Resource details</a>

## Practice

- Trace tenant context through login, API, cache, queue worker, object access, and search results.
- Create two-tenant negative tests for direct access, lists, exports, signed links, and background jobs.
- Restore a pooled dataset and verify that credentials, deleted records, support access, and routing do not weaken isolation.

## Readiness check

Demonstrate data and authority isolation across synchronous, asynchronous, administrative, and recovery paths.

## Related topics

[Authorization](/designing-and-operating-systems/security-privacy-and-trust/authorization/) · [Least privilege](/designing-and-operating-systems/security-privacy-and-trust/least-privilege/) · [Sensitive-data handling](/designing-and-operating-systems/security-privacy-and-trust/sensitive-data-handling/) · [Multitenant architecture](/designing-and-operating-systems/high-level-system-design/multi-tenancy/)

[Back to Security, privacy, and trust](/designing-and-operating-systems/security-privacy-and-trust/)

_Resources reviewed: December 12, 2026._

