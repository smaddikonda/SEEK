---
title: "Secure software development lifecycle"
description: "Security requirements become sustainable when embedded in everyday engineering decisions."
sidebar:
  order: 23
---

## What it is

A secure development lifecycle establishes security work at planning, design, implementation, verification, release and operation. Threat models and requirements guide controls, reviews and tests supply evidence, and artifact governance preserves trust through release. An accountable vulnerability intake and remediation loop improves future designs. Gates should follow risk, not merely tool output.

## Why it matters

Security requirements become sustainable when embedded in everyday engineering decisions.

## What to know

- [ ] Security requirements and design review before implementation
- [ ] Threat modeling, abuse cases and secure defaults
- [ ] Code review, automated scanning, testing and artifact provenance
- [ ] Release approval, exceptions, ownership and verification evidence
- [ ] Vulnerability response, regression tests and continuous improvement

## Depth and priority

**Depth:** Defend. **Priority:** Core for this track. **Prerequisites:** Threat modeling and CI/CD.

## Learn

Start with the highlighted pick, then use the other resources to close specific gaps in **What to know**. You do not need to finish them all.

- **Start with this · Read · guide:** [NIST: Secure software development framework](https://csrc.nist.gov/Pubs/sp/800/218/Final) — Select preparation, protection, production and response.
- **Read · article or guide:** [OWASP SAMM: Model](https://owaspsamm.org/model/) — Map maturity to design, implementation, verification and operations.
- **Read · article or guide:** [OWASP: Application security verification standard](https://owasp.org/www-project-application-security-verification-standard/) — Select requirements relevant to the system.
- **Read · article or guide:** [Threat Modeling Manifesto](https://www.threatmodelingmanifesto.org/) — Identify assets, threats and mitigations.
- **Read · article or guide:** [SLSA: Levels](https://slsa.dev/spec/v1.1/levels) — Compare artifact provenance and assurance.
- **Read · article or guide:** [OWASP: Web security testing guide](https://owasp.org/www-project-web-security-testing-guide/stable/) — Choose relevant defensive verification cases.
- **Watch · YouTube:** [OWASP Ottawa: Building a secure SDLC](https://www.youtube.com/watch?v=gYg7AxNhXWU) — Follow lifecycle integration.
- **Watch · YouTube:** [Microsoft Armchair Architects: Secure SDLC](https://www.youtube.com/watch?v=H-AtJx9PYLE) — Review security design and delivery.

## Practice

- Map security activities to a feature lifecycle and identify evidence at each stage.
- Define risk-based release gates and a time-limited exception workflow.
- Use a post-release defect to update a requirement, test and reusable control.

## Readiness check

Present a lightweight lifecycle for a team and explain the ownership and evidence that make it enforceable.

## Related topics

- [Threat modeling](/designing-and-operating-systems/security-privacy-and-trust/threat-modeling/)
- [Security testing and analysis: SAST, DAST, SCA, and review](/designing-and-operating-systems/security-privacy-and-trust/security-testing-and-analysis/)
- [CI/CD and infrastructure as code](/designing-and-operating-systems/delivery-testing-and-platform/ci-cd-and-iac/)

[Back to Security, privacy, and trust](/designing-and-operating-systems/security-privacy-and-trust/)
