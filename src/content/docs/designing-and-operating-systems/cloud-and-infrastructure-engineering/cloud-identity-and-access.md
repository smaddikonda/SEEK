---
title: "Cloud IAM and workload identity"
description: "Reason about principal, policy, resource, trust, and short-lived credentials across cloud services."
sidebar:
  order: 10
---

## What it is

Cloud identity and access management connects principals such as people, services, and workloads to authorized actions on resources. Permissions can be granted through role assignments, identity policies, or resource policies, with inheritance and denial rules that vary across providers. A scoped service identity should not be confused with the person who deployed it.

Workload identity and federation can replace persistent access keys with short-lived credentials obtained through a trust relationship. Least privilege requires checking both the actions allowed and who can assume the identity.

## Why it matters

Reason about principal, policy, resource, trust, and short-lived credentials across cloud services.

## What to know

- [ ] Principals, roles, actions, resources, scope, and policy conditions
- [ ] Identity versus resource policy; inherited guardrails and explicit denies
- [ ] Human federation, workload identities, and short-lived credentials
- [ ] Trust policies, token exchange, cross-project or cross-account access
- [ ] Permission review, audit, rotation, and unintended privilege paths

## Depth and priority

**Depth:** Defend. **Priority:** Core for this track. **Prerequisites:** Authentication, authorization, least privilege.

## Learn

Start with the highlighted pick, then use the other resources to close specific gaps in **What to know**. You do not need to finish them all.

- **Start with this · Read · guide:** [Google Cloud: IAM overview](https://docs.cloud.google.com/iam/docs/overview) — Understand principals, roles, resource policies, and inheritance.
- **Watch · YouTube:** [AWS: Empowering developers to implement least-privilege IAM permissions](https://www.youtube.com/watch?v=y2eB2EZSoGs) — Select access analysis and permission review examples.
- **Watch · YouTube:** [Goodbye Service Account Keys, Hello Workload Identity Federation](https://www.youtube.com/watch?v=XcKT_0kFqBw) — Follow credential exchange and the avoidance of persistent keys.
- **Read · guide:** [AWS: IAM policy evaluation logic](https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic.html) — Trace permission boundaries and explicit deny in one provider.
- **Read · guide:** [AWS: IAM roles](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles.html) — Compare trusted principals and temporary credentials.
- **Read · guide:** [Google Cloud: Identities for workloads](https://docs.cloud.google.com/iam/docs/workload-identities) — Compare identity types for software workloads.
- **Read · guide:** [Google Cloud: Workload Identity Federation](https://docs.cloud.google.com/iam/docs/workload-identity-federation) — Follow exchanging external identities for short-lived credentials.
- **Read · guide:** [Microsoft Entra: Workload identity federation](https://learn.microsoft.com/en-us/entra/workload-id/workload-identity-federation) — Compare trust configuration and credential-free access.
- **Read · guide:** [Microsoft: What is Azure RBAC?](https://learn.microsoft.com/en-ca/azure/role-based-access-control/overview) — Trace role assignment and scope.

## Practice

- Design read-only access for a worker writing logs and fetching an object from another account or project; keep trust and permission separate.
- Draw the credential exchange for a deployment pipeline using external federation; identify audience, scope, and expiration.

## Readiness check

Evaluate a hypothetical permission request and explain which policies grant access, which limit it, and how to verify least privilege.

## Related topics

- [Identity governance and privileged access](/designing-and-operating-systems/security-privacy-and-trust/identity-governance-and-privileged-access/)
- [Zero trust architecture](/designing-and-operating-systems/security-privacy-and-trust/zero-trust-architecture/)
- [Cloud landing zones, resource hierarchy, and governance](/designing-and-operating-systems/cloud-and-infrastructure-engineering/landing-zones-and-governance/)
- [Infrastructure provisioning, state, and drift](/designing-and-operating-systems/cloud-and-infrastructure-engineering/infrastructure-as-code/)
- [Least privilege](/designing-and-operating-systems/security-privacy-and-trust/least-privilege/)

[Back to Cloud and infrastructure engineering](/designing-and-operating-systems/cloud-and-infrastructure-engineering/)
