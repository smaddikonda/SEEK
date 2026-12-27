---
title: "Privacy engineering and impact assessment"
description: "Privacy harms can result from authorized processing, even without unauthorized access."
sidebar:
  order: 29
---

## What it is

Privacy engineering limits adverse effects of data processing using purpose limitation, minimization, transparency, controlled sharing and lifecycle design. Map individuals, data flows and linkability; assess risks such as inference and secondary use. Pseudonymization reduces direct identification but does not guarantee anonymity. Validate controls against contextual requirements with responsible privacy stakeholders.

## Why it matters

Privacy harms can result from authorized processing, even without unauthorized access.

## What to know

- [ ] Privacy versus confidentiality; data processing and individual impact
- [ ] Data-flow inventory, necessity and purpose limitation
- [ ] Privacy threat models, linkability and inference
- [ ] Pseudonymization, aggregation, re-identification and retention trade-offs
- [ ] Impact assessment, safeguards, transparency and verification

## Depth and priority

**Depth:** Defend. **Priority:** Role-dependent. **Prerequisites:** Sensitive-data handling, threat modeling and data lifecycle.

## Learn

Start with the highlighted pick, then use the other resources to close specific gaps in **What to know**. You do not need to finish them all.

- **Start with this · Read · guide:** [NIST: Privacy Framework risk practices](https://www.nist.gov/privacy-framework/privacy-framework-11-privacy-risk-management-practices) — Distinguish privacy risk from security events.
- **Read · article or guide:** [LINDDUN: PRO instructions](https://linddun.org/instructions-for-pro/) — Apply privacy threat categories to flows.
- **Read · article or guide:** [NIST: LINDDUN privacy threat modeling](https://www.nist.gov/privacy-framework/linddun-privacy-threat-modeling-framework) — Review method and purpose.
- **Read · article or guide:** [OWASP: User privacy protection cheat sheet](https://cheatsheetseries.owasp.org/cheatsheets/User_Privacy_Protection_Cheat_Sheet.html) — Review minimization and user-facing controls.
- **Read · article or guide:** [NIST: De-identification of government datasets](https://csrc.nist.gov/pubs/sp/800/188/final) — Consider re-identification and release risk.
- **Read · article or guide:** [Threat Modeling Manifesto](https://www.threatmodelingmanifesto.org/) — Identify assets, threats and mitigations.
- **Watch · YouTube:** [NIST: Privacy Framework](https://www.youtube.com/watch?v=izdDPlEmhJc) — Review privacy risk.
- **Watch · YouTube:** [OWASP: Threat modeling for privacy](https://www.youtube.com/watch?v=P1mpVL1lXlM) — Apply LINDDUN concepts.

## Practice

- Map a fictional analytics feature and identify unnecessary personal attributes.
- Compare raw, tokenized and aggregated datasets for utility and re-identification risk.
- Write an impact assessment with safeguards, assumptions and an owner for unresolved risks.

## Readiness check

Explain a privacy harm that occurs with valid authorization and propose measurable mitigations.

## Related topics

- [Sensitive-data handling](/designing-and-operating-systems/security-privacy-and-trust/sensitive-data-handling/)
- [Retention and deletion](/designing-and-operating-systems/security-privacy-and-trust/retention-and-deletion/)
- [Access control, privacy, retention, and deletion](/technical-foundations/databases-and-storage/data-governance/)

[Back to Security, privacy, and trust](/designing-and-operating-systems/security-privacy-and-trust/)
