---
title: "Audit logging"
description: "A field guide to Audit logging."
sidebar:
  order: 15
---

## Definition

Audit logging records security- or business-significant actions so authorized reviewers can reconstruct who did what, to which resource, with which outcome and context. It differs from verbose diagnostic logging, though they may share infrastructure. Identity, delegation, tenant, time, correlation, and policy decisions are important evidence.

An audit trail needs controlled access, appropriate integrity protection, retention, clock interpretation, and a policy for collection failure. Avoid recording secrets or unnecessary personal data. Logging a request does not prove its effect committed, so event semantics must distinguish attempt, acceptance, completion, and failure. Test whether the trail supports real investigations.

## Why it matters

Trustworthy audit evidence supports detection and accountability without creating a new sensitive-data leak.

## What to know

- [ ] Actor/action/resource/outcome, delegated identity, tenant, and correlation
- [ ] Attempt versus committed effect; failures, privilege changes, exports, and key use
- [ ] Time/ordering, integrity, access restrictions, collection reliability, and monitoring
- [ ] Redaction, minimization, sensitive fields, retention, and deletion obligations
- [ ] Investigation queries, alerting, failure policy, ownership, and verification

## Depth and priority

**Depth:** Implement. **Priority:** Core for this track. **Prerequisites:** Authorization; structured logs; incident response.

## Learn

- **Primary:** [OWASP: Logging Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html) — Study security-event meaning, identity, integrity, sensitive fields, and collection failure behavior. <a class="resource-details" href="/start-here/resource-catalog/#pse-logging" aria-label="Resource details for OWASP: Logging Cheat Sheet">Resource details</a>

## Practice

- Define audit events for privileged grant changes, data exports, failed access, and decryption with clear outcome semantics.
- Reconstruct one cross-service action from a test audit trail without requiring raw tokens or sensitive payloads.
- Test unavailable audit collection and tampered events; define buffering, alerts, and whether a sensitive operation may proceed.

## Readiness check

Reconstruct a significant action reliably while demonstrating controlled access, useful integrity evidence, and minimized sensitive content.

## Related topics

[Authorization](/designing-and-operating-systems/security-privacy-and-trust/authorization/) · [Sensitive-data handling](/designing-and-operating-systems/security-privacy-and-trust/sensitive-data-handling/) · [Security incident considerations](/designing-and-operating-systems/security-privacy-and-trust/security-incident-considerations/)

[Back to Security, privacy, and trust](/designing-and-operating-systems/security-privacy-and-trust/)

_Resources reviewed: December 12, 2026._
