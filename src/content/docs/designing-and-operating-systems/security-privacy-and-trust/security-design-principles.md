---
title: "Security design principles and assurance"
description: "Security engineering protects explicit properties despite adversarial or accidental failure."
sidebar:
  order: 20
---

## What it is

Confidentiality, integrity and availability are security goals; authenticity and accountability often matter too. Threats exploit weaknesses to violate a property. Minimize attack surface, default to deny, isolate components, mediate access consistently, fail safely, and use independent layers. Assurance is evidence that controls work under stated assumptions, not an absence of known incidents.

## Why it matters

Security engineering protects explicit properties despite adversarial or accidental failure.

## What to know

- [ ] Assets, CIA properties, threat, vulnerability, exposure and risk
- [ ] Least privilege, complete mediation and fail-safe defaults
- [ ] Defense in depth, separation of duties and attack surface
- [ ] Trust boundaries, secure defaults and usable controls
- [ ] Preventive, detective and corrective controls; assurance evidence

## Depth and priority

**Depth:** Defend. **Priority:** Core for this track. **Prerequisites:** Trust boundaries and basic system design.

## Learn

Start with the highlighted pick, then use the other resources to close specific gaps in **What to know**. You do not need to finish them all.

- **Start with this · Read · guide:** [Saltzer and Schroeder: Protection principles](https://www.cs.virginia.edu/~evans/cs551/saltzer/) — Read the design principles section.
- **Read · article or guide:** [OWASP: Secure product design cheat sheet](https://cheatsheetseries.owasp.org/cheatsheets/Secure_Product_Design_Cheat_Sheet.html) — Translate principles to design decisions.
- **Read · article or guide:** [Threat Modeling Manifesto](https://www.threatmodelingmanifesto.org/) — Identify assets, threats and mitigations.
- **Read · article or guide:** [OWASP: Application security verification standard](https://owasp.org/www-project-application-security-verification-standard/) — Select requirements relevant to the system.
- **Read · article or guide:** [NIST: Zero trust architecture](https://csrc.nist.gov/pubs/sp/800/207/final) — Review trust decisions and policy enforcement.
- **Read · article or guide:** [OWASP: Authorization cheat sheet](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html) — Inspect least privilege and enforcement.
- **Watch · YouTube:** [Security design principles — Codific](https://www.youtube.com/watch?v=LUW8FCTgS2I) — Compare design principles.
- **Watch · YouTube:** [Security principles and zero trust](https://www.youtube.com/watch?v=Plc7VBCaVKw) — Connect security goals and controls.

## Practice

- Identify properties for an account recovery workflow and map a control to each.
- Compare a single authorization gate with independent boundary checks.
- Describe evidence that a control fails closed without harming required availability.

## Readiness check

Defend controls and residual risk for a system, distinguishing security goals from mechanisms.

## Related topics

- [Threat modeling](/designing-and-operating-systems/security-privacy-and-trust/threat-modeling/)
- [Least privilege](/designing-and-operating-systems/security-privacy-and-trust/least-privilege/)
- [Zero trust architecture](/designing-and-operating-systems/security-privacy-and-trust/zero-trust-architecture/)

[Back to Security, privacy, and trust](/designing-and-operating-systems/security-privacy-and-trust/)
