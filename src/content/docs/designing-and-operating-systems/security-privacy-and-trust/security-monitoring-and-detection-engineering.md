---
title: "Security monitoring and detection engineering"
description: "Security alerts require validated behavior signals, not merely a pile of logs."
sidebar:
  order: 30
---

## What it is

Security monitoring collects and normalizes events across identities, applications, workloads and cloud control planes. Detection engineering defines hypotheses, rules or analytics, tests them against representative evidence, tunes false positives and links alerts to investigation. A SIEM correlates telemetry; response automation must be bounded and auditable. Missing signals can look like a quiet system.

## Why it matters

Security alerts require validated behavior signals, not merely a pile of logs.

## What to know

- [ ] Telemetry sources, event schemas, timestamps and identity correlation
- [ ] Detection hypotheses, behavior mapping and rule-as-code
- [ ] Expected benign behavior, false positives and missed detections
- [ ] Alert enrichment, triage, escalation and response ownership
- [ ] Coverage tests, log integrity, retention and response validation

## Depth and priority

**Depth:** Apply. **Priority:** Role-dependent. **Prerequisites:** Audit logging, observability and incident response.

## Learn

Start with the highlighted pick, then use the other resources to close specific gaps in **What to know**. You do not need to finish them all.

- **Start with this · Read · guide:** [OWASP: Logging cheat sheet](https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html) — Select security events and avoid sensitive data.
- **Read · article or guide:** [MITRE ATT&CK: Enterprise techniques](https://attack.mitre.org/matrices/enterprise/) — Map defensive detection coverage to behaviors.
- **Read · article or guide:** [Sigma: Rules basics](https://sigmahq.io/docs/basics/rules.html) — Study portable detection rule structure.
- **Read · article or guide:** [NIST: Incident response recommendations](https://csrc.nist.gov/pubs/sp/800/61/r3/final) — Read detection, response and recovery.
- **Read · article or guide:** [Google Cloud: Security Command Center overview](https://docs.cloud.google.com/security-command-center/docs/security-command-center-overview) — Compare posture findings and threat findings.
- **Read · article or guide:** [AWS: GuardDuty findings](https://docs.aws.amazon.com/guardduty/latest/ug/guardduty_findings.html) — Inspect alert evidence and finding context.
- **Watch · YouTube:** [Detection engineering and detection-as-code](https://www.youtube.com/watch?v=Uw0r7lGN__Q) — Consider rule lifecycle.
- **Watch · YouTube:** [SANS: Detection engineering in cloud](https://www.youtube.com/watch?v=1yG49PfRZmQ) — Identify cloud telemetry and context.

## Practice

- Design detections for unusual privileged access in synthetic event logs.
- Create benign and concerning test events; evaluate false alerts and missing fields.
- Write triage instructions and verify safe escalation rather than automatic irreversible response.

## Readiness check

Demonstrate a tested detection with its telemetry assumptions, blind spots and response owner.

## Related topics

- [Audit logging](/designing-and-operating-systems/security-privacy-and-trust/audit-logging/)
- [Security incident considerations](/designing-and-operating-systems/security-privacy-and-trust/security-incident-considerations/)
- [Observability](/designing-and-operating-systems/reliability-and-operations/observability/)
- [Cloud security posture and preventive guardrails](/designing-and-operating-systems/security-privacy-and-trust/cloud-security-posture-and-guardrails/)

[Back to Security, privacy, and trust](/designing-and-operating-systems/security-privacy-and-trust/)
