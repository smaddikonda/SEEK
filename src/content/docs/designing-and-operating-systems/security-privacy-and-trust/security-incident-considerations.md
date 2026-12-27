---
title: "Security incident considerations"
description: "A service can be available again while its identities, artifacts, or data remain untrustworthy."
sidebar:
  order: 19
---

## What it is

Security incident handling adds adversarial uncertainty, evidence protection, credential or key compromise, and exposure assessment to ordinary operational response. Restoring availability is important, but may not remove attacker access or establish the scope of affected data. Investigation and containment need coordinated authority and an auditable timeline.

Actions such as revocation, isolation, key rotation, artifact replacement, and clean rebuilds have different consequences. Preserve useful evidence while avoiding unnecessary spread of sensitive data. Communication and notification duties depend on the organization and applicable context. Recovery should verify restored trust and close the access path, followed by owned improvements.

## Why it matters

A service can be available again while its identities, artifacts, or data remain untrustworthy.

## What to know

- [ ] Declaration/escalation, security roles, incident command, and scoped access
- [ ] Containment, isolation, revocation, rotation, and preserving critical evidence
- [ ] Compromise scope, data exposure, identity/artifact trust, and timelines
- [ ] Clean recovery, persistence removal, validation, monitoring, and controlled return
- [ ] Contextual communication obligations, coordination, post-incident learning, and ownership

## Depth and priority

**Depth:** Apply. **Priority:** Core for this track. **Prerequisites:** Incident response; audit logs; identity and recovery.

## Learn

Start with the highlighted pick, then use the other resources to close specific gaps in **What to know**. You do not need to finish them all.
### Watch

- [AWS: Getting started with Security Incident Response](https://www.youtube.com/watch?v=-GfiHIbfGfI) — Video · Focus on investigation, containment, and recovery workflow; managed-service enrollment is optional.
- [AWS: Introducing Security Incident Response](https://www.youtube.com/watch?v=t8-HzxOw42A) — Video · Compare preparation, escalation, and response roles through a managed-service example.

### Read and practice

- **Start with this:** [Google SRE: Managing incidents](https://sre.google/sre-book/managing-incidents/) — Open book chapter · Select command roles, communication, and operational coordination.
- **Explore:** [AWS: Incident response guide for CloudTrail investigations](https://aws.amazon.com/blogs/security/incident-response-guide-for-aws-cloudtrail-investigations-part-1/) — Original engineering walkthrough · Trace active access, affected data, blast radius, and investigation queries.
- **Explore:** [AWS: Prepare forensic capabilities](https://docs.aws.amazon.com/wellarchitected/latest/framework/fnd05-bp10.html) — Focused guide · Prepare isolated investigation environments and preserve evidence integrity.
- **Explore:** [AWS: Manage IAM access keys securely](https://repost.aws/en/knowledge-center/manage-iam-access-keys-securely) — Practical guide · Select the compromised-key response steps, activity review, and credential replacement.
- **Explore:** [AWS Secrets Manager: Rotate secrets](https://docs.aws.amazon.com/secretsmanager/latest/userguide/rotating-secrets.html) — Tutorial · Trace rotation steps, overlapping credentials, and adoption verification.
- **Explore:** [AWS CloudTrail: CloudTrail record contents](https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-event-reference-record-contents.html) — Worked event reference · Select actor, action, resource, outcome, and correlation fields.
- **Explore:** [AWS CloudTrail: Validating log file integrity](https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-log-file-validation-intro.html) — Concept guide · Distinguish integrity evidence from collection completeness.
- **Explore:** [Google SRE: Data integrity](https://sre.google/sre-book/data-integrity/) — Open book chapter · Focus on recovery, restore tests, and corruption detection.

### Further reading and reference

- **Reference:** [NIST SP 800-61 Revision 3: Incident Response Recommendations and Considerations](https://csrc.nist.gov/pubs/sp/800/61/r3/final) — Study cybersecurity response within risk management and clean recovery; adapt roles, evidence, and notification decisions to context. <a class="resource-details" href="/start-here/resource-catalog/#pse-incident-security" aria-label="Resource details for NIST SP 800-61 Revision 3: Incident Response Recommendations and Considerations">Resource details</a>
- **Reference:** [Google SRE Workbook: Incident Response](https://sre.google/workbook/incident-response/) — Study command, coordination, communication, and recovery; security incidents additionally require adversarial containment and evidence handling. <a class="resource-details" href="/start-here/resource-catalog/#hro-incident" aria-label="Resource details for Google SRE Workbook: Incident Response">Resource details</a>

## Practice

- Run a tabletop leaked runtime credential with uncertain data access; coordinate containment, scope queries, rotation, and recovery.
- Compare rolling back an application with rebuilding and verifying artifacts after build-system compromise.
- Define evidence preservation and escalation for possible personal-data exposure without inventing a universal notification deadline.

## Readiness check

Present a coordinated containment and clean-recovery plan that addresses continued access, evidence, affected data, and restored trust.

## Related topics

- [Security monitoring and detection engineering](/designing-and-operating-systems/security-privacy-and-trust/security-monitoring-and-detection-engineering/)
- [Secrets](/designing-and-operating-systems/security-privacy-and-trust/secrets/)
- [Audit logging](/designing-and-operating-systems/security-privacy-and-trust/audit-logging/)
- [Dependency and supply-chain risks](/designing-and-operating-systems/security-privacy-and-trust/dependency-and-supply-chain-risks/)
- [Production incident response](/designing-and-operating-systems/reliability-and-operations/incident-response/)

[Back to Security, privacy, and trust](/designing-and-operating-systems/security-privacy-and-trust/)
