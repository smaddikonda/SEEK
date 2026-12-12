---
title: "Threat modeling"
description: "A field guide to Threat modeling."
sidebar:
  order: 1
---

## Definition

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

- **Primary:** [OWASP: Threat Modeling Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Threat_Modeling_Cheat_Sheet.html) — Study assets, data flows, threats, controls, and continuous review; tailor the method to the workload. <a class="resource-details" href="/start-here/resource-catalog/#pse-threat" aria-label="Resource details for OWASP: Threat Modeling Cheat Sheet">Resource details</a>
- **Complementary:** [Threat Modeling Manifesto](https://www.threatmodelingmanifesto.org/) — A concise set of values and principles for useful, collaborative threat modeling; not a complete assessment checklist. <a class="resource-details" href="/start-here/resource-catalog/#pse-threat-manifesto" aria-label="Resource details for Threat Modeling Manifesto">Resource details</a>

## Practice

- Threat-model file upload and processing with a data-flow diagram, external fetches, worker identities, and storage access.
- Review a new third-party integration and identify changes to data exposure, delegated authority, and revocation.
- Turn three prioritized threats into verifiable controls with owners and explicitly recorded remaining risk.

## Readiness check

Produce an actionable model that connects trust boundaries to prioritized threats, controls, tests, and accountable decisions.

## Related topics

[Authorization](/designing-and-operating-systems/security-privacy-and-trust/authorization/) · [Sensitive-data handling](/designing-and-operating-systems/security-privacy-and-trust/sensitive-data-handling/) · [Security incident considerations](/designing-and-operating-systems/security-privacy-and-trust/security-incident-considerations/)

[Back to Security, privacy, and trust](/designing-and-operating-systems/security-privacy-and-trust/)

_Resources reviewed: December 12, 2026._
