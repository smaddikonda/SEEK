---
title: "Encryption and key management"
description: "A field guide to Encryption and key management."
sidebar:
  order: 9
---

## Definition

Encryption protects confidentiality under a defined threat model; authenticated encryption also detects unauthorized modification. Hashing, password hashing, signatures, and encryption serve different purposes and are not interchangeable. Protection in transit, at rest, and during processing has different boundaries.

The key lifecycle determines who can decrypt or sign, where material exists, how it rotates, and what happens during loss or compromise. Envelope encryption separates data-encryption keys from higher-level wrapping keys but still needs access control and context binding. Use maintained cryptographic libraries and platform services. Encryption alone does not prevent an authorized application from leaking plaintext.

## Why it matters

Data protection depends on keys, identities, and plaintext paths as much as the chosen algorithm.

## What to know

- [ ] Encryption versus hashing/password hashing/signing; confidentiality and integrity
- [ ] TLS boundaries, at-rest protection, authenticated encryption, and maintained libraries
- [ ] Envelope encryption, key hierarchy, context binding, and nonce requirements
- [ ] Key generation/custody/access, rotation, revocation, backup, and destruction
- [ ] Plaintext copies, metadata, compromise, recovery, and availability tradeoffs

## Depth and priority

**Depth:** Defend. **Priority:** Core for this track. **Prerequisites:** TLS; identity; data classification.

## Learn

- **Primary:** [OWASP: Cryptographic Storage Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Cryptographic_Storage_Cheat_Sheet.html) — Study threat-driven storage protection and library/service selection; do not implement custom cryptographic primitives. <a class="resource-details" href="/start-here/resource-catalog/#pse-crypto-storage" aria-label="Resource details for OWASP: Cryptographic Storage Cheat Sheet">Resource details</a>
- **Complementary:** [OWASP: Key Management Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Key_Management_Cheat_Sheet.html) — Study generation, custody, use, rotation, destruction, and recovery as a lifecycle. <a class="resource-details" href="/start-here/resource-catalog/#pse-key-management" aria-label="Resource details for OWASP: Key Management Cheat Sheet">Resource details</a>

## Practice

- Draw plaintext and key boundaries for an uploaded document, its processing worker, temporary files, and backups.
- Design envelope-key access with separate runtime and administrator roles and auditable decryption.
- Plan rotation and a lost or compromised key, including which old data remains readable and what recovery is actually possible.

## Readiness check

Defend encryption boundaries and the entire key lifecycle without assuming encryption substitutes for application authorization.

## Related topics

[Secrets](/designing-and-operating-systems/security-privacy-and-trust/secrets/) · [Sensitive-data handling](/designing-and-operating-systems/security-privacy-and-trust/sensitive-data-handling/) · [Retention and deletion](/designing-and-operating-systems/security-privacy-and-trust/retention-and-deletion/)

[Back to Security, privacy, and trust](/designing-and-operating-systems/security-privacy-and-trust/)

_Resources reviewed: December 12, 2026._
