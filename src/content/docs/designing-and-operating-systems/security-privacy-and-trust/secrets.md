---
title: "Secrets"
description: "A field guide to Secrets."
sidebar:
  order: 8
---

## Definition

Secrets are values whose disclosure enables unauthorized access or action, such as credentials, tokens, signing material, and private keys. They need controlled creation, distribution, use, rotation, revocation, and retirement. A secret manager centralizes some controls but does not prevent exposure in source, build artifacts, logs, memory, or client code.

Prefer workload identity and short-lived credentials where appropriate. Secret delivery must preserve availability without broadening access or caching indefinitely. Rotation needs overlapping validity or another compatible transition and evidence that consumers adopted the new value. After exposure, removing a file is not equivalent to revoking the authority it contained.

## Why it matters

Credential lifecycle failures can bypass otherwise correct application controls and prolong incident exposure.

## What to know

- [ ] Secret identification, ownership, storage, delivery, and access scope
- [ ] Workload identity, short-lived credentials, bootstrap, and environment boundaries
- [ ] Rotation, overlap, adoption verification, revocation, and recovery
- [ ] Source/build/log/client exposure, scanning, redaction, and local development
- [ ] Secret-manager outages, caching bounds, audit, deletion, and incident handling

## Depth and priority

**Depth:** Implement. **Priority:** Core for this track. **Prerequisites:** Least privilege; deployment and workload identity.

## Learn

Choose resources by gaps in **What to know**. Start with an explanation, try a worked example, and consult the reference when you need precision. Full courses and conference talks are optional; use the scope notes below.

### Watch

- [HashiCorp: Introduction to Vault](https://www.youtube.com/watch?v=eA_9WwYwXp0) — Video · Focus on centralized secret custody, controlled access, rotation, and dynamic credentials.
- [HashiCorp: Introduction to HashiCorp Vault](https://www.youtube.com/watch?v=yslvvApj8LA) — Video · Follow the secrets-management architecture and credential-delivery model.

### Read and practice

- **Start here:** [AWS Secrets Manager: Rotate secrets](https://docs.aws.amazon.com/secretsmanager/latest/userguide/rotating-secrets.html) — Tutorial · Trace rotation steps, overlapping credentials, and adoption verification.
- **Explore:** [AWS Secrets Manager: Best practices](https://docs.aws.amazon.com/secretsmanager/latest/userguide/best-practices.html) — Practical guide · Select access scope, caching, rotation, and monitoring.
- **Explore:** [GitHub: About secret scanning](https://docs.github.com/en/code-security/secret-scanning/introduction/about-secret-scanning) — Concept guide · Connect detection with revocation and remediation.
- **Explore:** [HashiCorp Vault: Lease, renew, and revoke](https://developer.hashicorp.com/vault/docs/concepts/lease) — Illustrated guide · Trace dynamic secret lifetimes and revocation.
- **Explore:** [SPIFFE: Overview](https://spiffe.io/docs/latest/spiffe-about/overview/) — Illustrated guide · Trace workload identity, trust domains, and short-lived credentials.
- **Explore:** [AWS IAM: Temporary security credentials](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_temp.html) — Concept guide · Trace lifetime, delegation, and session scope.
- **Explore:** [OpenTelemetry: Handling sensitive data](https://opentelemetry.io/docs/security/handling-sensitive-data/) — Practical guide · Inspect collection boundaries, redaction, and processor choices.

### Further reading and reference

- **Reference:** [OWASP: Secrets Management Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html) — Study creation, delivery, access, rotation, revocation, and detection of exposed secrets. <a class="resource-details" href="/start-here/resource-catalog/#pse-secrets" aria-label="Resource details for OWASP: Secrets Management Cheat Sheet">Resource details</a>

## Practice

- Replace a long-lived application credential with scoped workload identity or an appropriate short-lived mechanism.
- Rotate a shared secret with old and new consumers active, then prove the old value is no longer accepted.
- Rehearse an exposed-token response: contain use, revoke authority, inspect access, remove copies, and verify recovery.

## Readiness check

Show how a secret is delivered, rotated, revoked, and recovered without uncontrolled distribution or hidden stale copies.

## Related topics

[Least privilege](/designing-and-operating-systems/security-privacy-and-trust/least-privilege/) · [Encryption and key management](/designing-and-operating-systems/security-privacy-and-trust/encryption-and-key-management/) · [Security incident considerations](/designing-and-operating-systems/security-privacy-and-trust/security-incident-considerations/)

[Back to Security, privacy, and trust](/designing-and-operating-systems/security-privacy-and-trust/)

_Resources reviewed: December 12, 2026._

