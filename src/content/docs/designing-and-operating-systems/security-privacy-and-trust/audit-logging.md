---
title: "Audit logging"
description: "Trustworthy audit evidence supports detection and accountability without creating a new sensitive-data leak."
sidebar:
  order: 15
---

## What it is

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

Start with the highlighted pick, then use the other resources to close specific gaps in **What to know**. You do not need to finish them all.
### Watch

- [OWASP: Five philosophies for better application logs](https://www.youtube.com/watch?v=8LTpLhRJZVI) — Video · Focus on event quality, useful context, and investigation needs.
- [OWASP: What does sufficient logging and monitoring mean?](https://www.youtube.com/watch?v=7RPh7JWaS9o) — Video · Select API evidence, sensitive fields, and monitoring examples.

### Read and practice

- **Start with this:** [AWS CloudTrail: CloudTrail record contents](https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-event-reference-record-contents.html) — Worked event reference · Select actor, action, resource, outcome, and correlation fields.
- **Explore:** [AWS CloudTrail: Validating log file integrity](https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-log-file-validation-intro.html) — Concept guide · Distinguish integrity evidence from collection completeness.
- **Explore:** [OpenTelemetry: Logs data model](https://opentelemetry.io/docs/specs/otel/logs/data-model/) — Focused reference · Select timestamps, severity, trace context, and attributes.
- **Explore:** [OpenTelemetry: Handling sensitive data](https://opentelemetry.io/docs/security/handling-sensitive-data/) — Practical guide · Inspect collection boundaries, redaction, and processor choices.
- **Explore:** [Amazon S3: Object Lock](https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-lock.html) — Concept guide · Compare retention, legal holds, and deletion restrictions.
- **Explore:** [Amazon S3: Managing your storage lifecycle](https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-lifecycle-mgmt.html) — Guide · Select expiration, storage transitions, and versioned-object behavior.
- **Explore:** [Google SRE: Managing incidents](https://sre.google/sre-book/managing-incidents/) — Open book chapter · Select command roles, communication, and operational coordination.

### Further reading and reference

- **Reference:** [OWASP: Logging Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html) — Study security-event meaning, identity, integrity, sensitive fields, and collection failure behavior. <a class="resource-details" href="/start-here/resource-catalog/#pse-logging" aria-label="Resource details for OWASP: Logging Cheat Sheet">Resource details</a>

## Practice

- Define audit events for privileged grant changes, data exports, failed access, and decryption with clear outcome semantics.
- Reconstruct one cross-service action from a test audit trail without requiring raw tokens or sensitive payloads.
- Test unavailable audit collection and tampered events; define buffering, alerts, and whether a sensitive operation may proceed.

## Readiness check

Reconstruct a significant action reliably while demonstrating controlled access, useful integrity evidence, and minimized sensitive content.

## Related topics

- [Security monitoring and detection engineering](/designing-and-operating-systems/security-privacy-and-trust/security-monitoring-and-detection-engineering/)
- [Authorization](/designing-and-operating-systems/security-privacy-and-trust/authorization/)
- [Sensitive-data handling](/designing-and-operating-systems/security-privacy-and-trust/sensitive-data-handling/)
- [Security incident considerations](/designing-and-operating-systems/security-privacy-and-trust/security-incident-considerations/)

[Back to Security, privacy, and trust](/designing-and-operating-systems/security-privacy-and-trust/)
