---
title: "Threat modeling"
description: "Explicit threat reasoning reveals missing controls before security depends on accidental implementation behavior."
sidebar:
  order: 1
---

## What it is

Threat modeling is a structured way to identify what a system must protect, who or what could harm it, and how design decisions reduce that risk. It starts with assets, data flows, identities, trust boundaries, and assumptions, then considers plausible misuse and failure paths.

Frameworks such as STRIDE can organize questions but do not replace understanding the workload. A useful model connects each important threat to controls, verification, an owner, and residual risk. Revisit it when data, integrations, permissions, deployment, or attacker opportunities change. The output is actionable design reasoning rather than a diagram filed after launch.

## Why it matters

Explicit threat reasoning reveals missing controls before security depends on accidental implementation behavior.

## What to know

- [ ] Assets, actors, data flows, entry points, trust boundaries, and assumptions
- [ ] STRIDE or another structured method; misuse and abuse cases
- [ ] Risk prioritization, likelihood/impact assumptions, and defense in depth
- [ ] Controls, verification, owners, accepted residual risk, and change review
- [ ] Privacy threats, operational access, third parties, and recovery paths

## Depth and priority

**Depth:** Defend. **Priority:** Core for this track. **Prerequisites:** Architecture diagrams; identity and data flows.

## Learn

Start with the highlighted pick, then use the other resources to close specific gaps in **What to know**. You do not need to finish them all.
### Watch

- [OWASP: Threat modeling for developers](https://www.youtube.com/watch?v=ekwOAPlkf9c) — Video · Select the four-question method and examples connecting threats to engineering decisions.
- [OWASP: Striding your way to LINDDUN](https://www.youtube.com/watch?v=P1mpVL1lXlM) — Video · Select privacy-threat examples covering disclosure, identifiability, and data lifecycle.

### Read and practice

- **Start with this:** [AWS: How to approach threat modeling](https://aws.amazon.com/blogs/security/how-to-approach-threat-modeling/) — Original engineering article · Trace scope, assets, threats, mitigations, and validation.
- **Explore:** [Microsoft: Threats in the threat modeling tool](https://learn.microsoft.com/en-us/azure/security/develop/threat-modeling-tool-threats) — Worked guide · Apply STRIDE categories to a data-flow diagram.
- **Explore:** [OWASP Threat Dragon: Getting started](https://www.threatdragon.com/docs/) — Hands-on tutorial · Draw data flows, trust boundaries, and linked threats.
- **Explore:** [LINDDUN: Getting started](https://linddun.org/) — Illustrated method · Add privacy threats and data subjects to security-focused diagrams.
- **Explore:** [PortSwigger Academy: Business logic vulnerabilities](https://portswigger.net/web-security/logic-flaws) — Tutorial and labs · Trace trusted workflow assumptions and invalid state transitions. Read the explanation, then try one relevant lab.
- **Explore:** [OWASP: Automated threats to web applications](https://owasp.org/www-project-automated-threats-to-web-applications/) — Threat collection · Select credential stuffing, scraping, and workflow-abuse cases.

### Further reading and reference

- **Reference:** [OWASP: Threat Modeling Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Threat_Modeling_Cheat_Sheet.html) — Study assets, data flows, threats, controls, and continuous review; tailor the method to the workload. <a class="resource-details" href="/start-here/resource-catalog/#pse-threat" aria-label="Resource details for OWASP: Threat Modeling Cheat Sheet">Resource details</a>
- **Reference:** [Threat Modeling Manifesto](https://www.threatmodelingmanifesto.org/) — A concise set of values and principles for useful, collaborative threat modeling; not a complete assessment checklist. <a class="resource-details" href="/start-here/resource-catalog/#pse-threat-manifesto" aria-label="Resource details for Threat Modeling Manifesto">Resource details</a>

## Practice

- Threat-model file upload and processing with a data-flow diagram, external fetches, worker identities, and storage access.
- Review a new third-party integration and identify changes to data exposure, delegated authority, and revocation.
- Turn three prioritized threats into verifiable controls with owners and explicitly recorded remaining risk.

## Readiness check

Produce an actionable model that connects trust boundaries to prioritized threats, controls, tests, and accountable decisions.

## Related topics

- [Security design principles and assurance](/designing-and-operating-systems/security-privacy-and-trust/security-design-principles/)
- [Secure software development lifecycle](/designing-and-operating-systems/security-privacy-and-trust/secure-software-development-lifecycle/)
- [Privacy engineering and impact assessment](/designing-and-operating-systems/security-privacy-and-trust/privacy-engineering-and-assessment/)
- [Authorization](/designing-and-operating-systems/security-privacy-and-trust/authorization/)
- [Sensitive-data handling](/designing-and-operating-systems/security-privacy-and-trust/sensitive-data-handling/)
- [Security incident considerations](/designing-and-operating-systems/security-privacy-and-trust/security-incident-considerations/)

[Back to Security, privacy, and trust](/designing-and-operating-systems/security-privacy-and-trust/)
