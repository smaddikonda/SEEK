---
title: "Zero trust architecture"
description: "Network location alone is not sufficient evidence of trust."
sidebar:
  order: 22
---

## What it is

Zero trust treats access as an explicit, constrained decision based on authenticated identity, target resource, device or workload context and policy. A decision point evaluates context; enforcement points mediate requests. Segmentation limits lateral movement but is not authorization. Plan revocation, availability and emergency operations when identity or policy control planes fail.

## Why it matters

Network location alone is not sufficient evidence of trust.

## What to know

- [ ] Resource-oriented access and no implicit network trust
- [ ] Policy decision and enforcement points; contextual signals
- [ ] Short-lived credentials, workload identity and segmentation
- [ ] Continuous evaluation, revocation and policy distribution
- [ ] Control-plane outages, migration and observability

## Depth and priority

**Depth:** Defend. **Priority:** Role-dependent. **Prerequisites:** Authentication, authorization and network segmentation.

## Learn

Start with the highlighted pick, then use the other resources to close specific gaps in **What to know**. You do not need to finish them all.

- **Start with this · Read · guide:** [NIST: Zero trust architecture](https://csrc.nist.gov/pubs/sp/800/207/final) — Review trust decisions and policy enforcement.
- **Read · article or guide:** [CISA: Zero trust maturity model](https://www.cisa.gov/resources-tools/resources/zero-trust-maturity-model) — Compare identity, network, device and data controls.
- **Read · article or guide:** [AWS: IAM best practices](https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html) — Compare temporary credentials and access analysis.
- **Read · article or guide:** [SPIFFE: Concepts](https://spiffe.io/docs/latest/spiffe-about/spiffe-concepts/) — Understand workload identity and trust domains.
- **Read · article or guide:** [OWASP: Authorization cheat sheet](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html) — Inspect least privilege and enforcement.
- **Read · article or guide:** [Google Cloud: Security foundations blueprint](https://docs.cloud.google.com/architecture/blueprints/security-foundations) — Review organizational guardrails.
- **Watch · YouTube:** [NIST zero trust architecture explained](https://www.youtube.com/watch?v=5Kq64vOgE10) — Review policy enforcement.
- **Watch · YouTube:** [RSAC: Inside the making of a zero trust architecture](https://www.youtube.com/watch?v=dsZdOgqms18) — Follow architecture decisions.

## Practice

- Model an internal service request with separate identity, policy and routing decisions.
- Compare network allowlisting alone with scoped workload authorization.
- Design fail behavior and emergency access during policy-service outage.

## Readiness check

Draw a zero-trust access path and defend the scope, availability and revocation characteristics.

## Related topics

- [Firewalls, stateful filtering, and network segmentation](/technical-foundations/networking-and-web-foundations/firewalls-and-network-segmentation/)
- [Workload identity, mutual TLS, and certificate lifecycle](/designing-and-operating-systems/delivery-testing-and-platform/mesh-identity/)
- [Identity governance and privileged access](/designing-and-operating-systems/security-privacy-and-trust/identity-governance-and-privileged-access/)

[Back to Security, privacy, and trust](/designing-and-operating-systems/security-privacy-and-trust/)
