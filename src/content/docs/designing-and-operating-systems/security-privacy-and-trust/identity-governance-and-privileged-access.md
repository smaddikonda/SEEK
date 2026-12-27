---
title: "Identity governance and privileged access"
description: "Privilege accumulates unless access is explicitly governed across its lifecycle."
sidebar:
  order: 21
---

## What it is

Identity governance connects identity creation, entitlement assignment, review and revocation to a trusted lifecycle. Privileged access management limits sensitive administrative access through approved, time-bound elevation, separation of duties, logging and carefully controlled emergency access. Service identities require equivalent ownership and revocation. Authentication strength alone does not prevent excessive entitlement.

## Why it matters

Privilege accumulates unless access is explicitly governed across its lifecycle.

## What to know

- [ ] Joiner, mover, leaver events; provisioning and deprovisioning
- [ ] Access requests, recertification, role design and toxic combinations
- [ ] Just-in-time and just-enough access; break-glass controls
- [ ] Machine identity ownership, stale grants and orphan accounts
- [ ] Audit evidence, revocation latency and emergency recovery

## Depth and priority

**Depth:** Defend. **Priority:** Role-dependent. **Prerequisites:** Authentication, authorization, federation and cloud IAM.

## Learn

Start with the highlighted pick, then use the other resources to close specific gaps in **What to know**. You do not need to finish them all.

- **Start with this · Read · guide:** [NIST: Digital identity guidelines, authentication](https://pages.nist.gov/800-63-4/sp800-63b.html) — Focus on authenticator lifecycle and recovery.
- **Read · article or guide:** [Microsoft: Privileged Identity Management](https://learn.microsoft.com/en-us/entra/id-governance/privileged-identity-management/pim-configure) — Illustrate time-bound privilege and approval.
- **Read · article or guide:** [Microsoft: Access reviews](https://learn.microsoft.com/en-us/entra/id-governance/access-reviews-overview) — See recertification and removal.
- **Read · article or guide:** [Okta: SCIM concepts](https://developer.okta.com/docs/concepts/scim/) — Understand provisioning and deprovisioning.
- **Read · article or guide:** [AWS: IAM best practices](https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html) — Compare temporary credentials and access analysis.
- **Read · article or guide:** [OWASP: Authorization cheat sheet](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html) — Inspect least privilege and enforcement.
- **Watch · YouTube:** [Microsoft: Identity governance and privileged access](https://www.youtube.com/watch?v=J0mqqj2IVyI) — Select time-bound privilege discussion.
- **Watch · YouTube:** [Microsoft: Identity governance deep dive](https://www.youtube.com/watch?v=Ed52wc54aS0) — View access review examples.

## Practice

- Design an administrator elevation request with approval, expiry and audit evidence.
- Trace access removal after a worker changes teams, including downstream grants.
- Review a service account inventory and identify unused or ownerless privileges.

## Readiness check

Explain how an organization discovers, grants, reviews and removes privileged access with measurable revocation evidence.

## Related topics

- [Least privilege](/designing-and-operating-systems/security-privacy-and-trust/least-privilege/)
- [Identity federation](/designing-and-operating-systems/security-privacy-and-trust/identity-federation/)
- [Cloud IAM and workload identity](/designing-and-operating-systems/cloud-and-infrastructure-engineering/cloud-identity-and-access/)

[Back to Security, privacy, and trust](/designing-and-operating-systems/security-privacy-and-trust/)
