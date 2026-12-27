---
title: "Sensitive-data handling"
description: "Privacy and trust depend on how data is used and copied, not only whether the primary database is encrypted."
sidebar:
  order: 17
---

## What it is

Sensitive-data handling follows information from collection through use, sharing, storage, telemetry, and deletion. Classification identifies protection needs; minimization asks whether data or a derived copy is necessary at all. Personal, credential, financial, and confidential business data may need different controls.

Map every recipient and plaintext path, including support tools, test datasets, exports, analytics, caches, and backups. Encryption and access control complement purpose limits and minimization. Masking or pseudonymization may reduce exposure without making data anonymous. Organizational requirements and applicable obligations must be identified for the actual context, not inferred from one generic checklist.

## Why it matters

Privacy and trust depend on how data is used and copied, not only whether the primary database is encrypted.

## What to know

- [ ] Classification, purpose, minimization, ownership, and data-flow inventory
- [ ] Collection, consent or other applicable authority, access, sharing, and processors
- [ ] Test/analytics/export/log copies, redaction, tokenization, and pseudonymization limits
- [ ] Encryption, access review, regional constraints, retention, and deletion
- [ ] Privacy risk assessment, incident scope, verification, and contextual requirements

## Depth and priority

**Depth:** Defend. **Priority:** Core for this track. **Prerequisites:** Threat modeling; authorization; data lifecycle.

## Learn

Start with the highlighted pick, then use the other resources to close specific gaps in **What to know**. You do not need to finish them all.
### Watch

- [OWASP: Striding your way to LINDDUN](https://www.youtube.com/watch?v=P1mpVL1lXlM) — Video · Select privacy-threat examples covering disclosure, identifiability, and data lifecycle.
- [OWASP: Five philosophies for better application logs](https://www.youtube.com/watch?v=8LTpLhRJZVI) — Video · Focus on event quality, useful context, and investigation needs.

### Read and practice

- **Start with this:** [W3C: Privacy principles](https://www.w3.org/TR/privacy-principles/) — Concept guide · Select data minimization, purpose, transparency, and accountability sections.
- **Explore:** [LINDDUN: Getting started](https://linddun.org/) — Illustrated method · Add privacy threats and data subjects to security-focused diagrams.
- **Explore:** [OpenTelemetry: Handling sensitive data](https://opentelemetry.io/docs/security/handling-sensitive-data/) — Practical guide · Inspect collection boundaries, redaction, and processor choices.
- **Explore:** [OWASP: Logging](https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html) — Practical guide · Select event fields, redaction, integrity, and failure behavior.
- **Explore:** [Amazon S3: Security best practices](https://docs.aws.amazon.com/AmazonS3/latest/userguide/security-best-practices.html) — Practical checklist · Focus on access boundaries, encryption, and audit.
- **Explore:** [Amazon S3: Managing your storage lifecycle](https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-lifecycle-mgmt.html) — Guide · Select expiration, storage transitions, and versioned-object behavior.

### Further reading and reference

- **Reference:** [NIST Privacy Framework](https://www.nist.gov/privacy-framework) — Use privacy risk, data processing, governance, and lifecycle resources; a framework does not establish legal compliance by itself. <a class="resource-details" href="/start-here/resource-catalog/#pse-privacy-framework" aria-label="Resource details for NIST Privacy Framework">Resource details</a>
- **Reference:** [OWASP: User Privacy Protection Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/User_Privacy_Protection_Cheat_Sheet.html) — Study privacy-oriented protection and data-handling controls; contextual obligations need organization-specific requirements. <a class="resource-details" href="/start-here/resource-catalog/#pse-privacy-cheatsheet" aria-label="Resource details for OWASP: User Privacy Protection Cheat Sheet">Resource details</a>

## Practice

- Map a document's content and extracted fields through storage, workers, search, analytics, support access, and backups.
- Remove unnecessary personal fields from a telemetry proposal and assess whether remaining identifiers permit reidentification.
- Define approved test-data and export handling with owners, access limits, retention, and deletion evidence.

## Readiness check

Trace necessary sensitive data and its copies, justify purpose and recipients, and show enforceable protection and lifecycle controls.

## Related topics

- [Privacy engineering and impact assessment](/designing-and-operating-systems/security-privacy-and-trust/privacy-engineering-and-assessment/)
- [Retention and deletion](/designing-and-operating-systems/security-privacy-and-trust/retention-and-deletion/)
- [Encryption and key management](/designing-and-operating-systems/security-privacy-and-trust/encryption-and-key-management/)
- [Audit logging](/designing-and-operating-systems/security-privacy-and-trust/audit-logging/)
- [Data governance](/technical-foundations/databases-and-storage/data-governance/)

[Back to Security, privacy, and trust](/designing-and-operating-systems/security-privacy-and-trust/)
