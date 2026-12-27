---
title: "Least privilege"
description: "Reducing effective authority limits the damage of mistakes, compromised identities, and confused deputies."
sidebar:
  order: 6
---

## What it is

Least privilege grants an actor only the authority required for a specific task and limits its duration and scope. It applies to users, services, pipelines, operators, and temporary support access. Small permissions are ineffective if an actor can assume a broader role or modify the policy that constrains it.

Effective authority includes resource policies, role trust, group membership, credential scope, and administrative paths. Separate duties where appropriate, use short-lived credentials, and review unused or growing permissions. Emergency access needs deliberate controls and audit rather than permanent universal access. Test both allowed work and prohibited work across the actual trust chain.

## Why it matters

Reducing effective authority limits the damage of mistakes, compromised identities, and confused deputies.

## What to know

- [ ] Task-based actions/resources/conditions; default deny and credential lifetime
- [ ] Identity and resource policies, role trust, inheritance, and escalation paths
- [ ] Human/workload/build identities, separation of duties, and temporary access
- [ ] Permission review, unused access, safe policy changes, and negative tests
- [ ] Break-glass controls, audit, revocation, ownership, and service usability

## Depth and priority

**Depth:** Defend. **Priority:** Core for this track. **Prerequisites:** Authorization; workload identities.

## Learn

Start with the highlighted pick, then use the other resources to close specific gaps in **What to know**. You do not need to finish them all.
### Watch

- [AWS: Empowering developers to implement least-privilege IAM permissions](https://www.youtube.com/watch?v=y2eB2EZSoGs) — Video · Select Access Analyzer and permission-review examples; conference deep dive is optional.
- [Jim Manico and Jimmy Mesta: Access control design](https://www.youtube.com/watch?v=MmEa4r5STfM) — Video · Compare authentication, authorization, RBAC, and ABAC with application examples.

### Read and practice

- **Start with this:** [AWS IAM: Policy evaluation logic](https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic.html) — Illustrated guide · Trace allows, explicit denies, and multiple policy types.
- **Explore:** [AWS IAM: Roles](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles.html) — Concept guide · Separate role trust from resource permissions.
- **Explore:** [AWS IAM: Access Analyzer policy validation](https://docs.aws.amazon.com/IAM/latest/UserGuide/access-analyzer-policy-validation.html) — Practical tutorial · Validate policies and understand the checks' limits.
- **Explore:** [AWS IAM: Temporary security credentials](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_temp.html) — Concept guide · Trace lifetime, delegation, and session scope.
- **Explore:** [OWASP: Authorization](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html) — Practical guide · Trace deny by default, per-object checks, and policy tests.
- **Explore:** [OWASP API1: Broken object level authorization](https://owasp.org/API-Security/editions/2023/en/0xa1-broken-object-level-authorization/) — Short worked example · Bind object access to the trusted caller and tenant.
- **Explore:** [GitHub: Security hardening for GitHub Actions](https://docs.github.com/en/actions/security-for-github-actions/security-guides/security-hardening-for-github-actions) — Practical guide · Select token scope, untrusted input, pinned dependencies, and build secrets.

### Further reading and reference

- **Reference:** [AWS IAM: Security best practices](https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html) — Study least privilege, temporary credentials, roles, and permission review in a concrete identity platform. <a class="resource-details" href="/start-here/resource-catalog/#pse-least-privilege" aria-label="Resource details for AWS IAM: Security best practices">Resource details</a>
- **Reference:** [NIST SP 800-207: Zero Trust Architecture](https://csrc.nist.gov/pubs/sp/800/207/final) — Study explicit trust evaluation and resource-focused access; a product label does not establish zero-trust properties. <a class="resource-details" href="/start-here/resource-catalog/#pse-zero-trust" aria-label="Resource details for NIST SP 800-207: Zero Trust Architecture">Resource details</a>

## Practice

- Design separate runtime, deployment, and support roles and test that none can silently assume the others' authority.
- Replace a broad storage grant with scoped actions, resources, conditions, and short-lived identity.
- Document an emergency-access flow with approval, expiry, audit, and later review while preserving recovery capability.

## Readiness check

Show effective allowed and denied operations across the full trust chain and explain how excess authority is removed safely.

## Related topics

- [Identity governance and privileged access](/designing-and-operating-systems/security-privacy-and-trust/identity-governance-and-privileged-access/)
- [Zero trust architecture](/designing-and-operating-systems/security-privacy-and-trust/zero-trust-architecture/)
- [Cloud IAM and workload identity](/designing-and-operating-systems/cloud-and-infrastructure-engineering/cloud-identity-and-access/)
- [Authorization](/designing-and-operating-systems/security-privacy-and-trust/authorization/)
- [Secrets](/designing-and-operating-systems/security-privacy-and-trust/secrets/)
- [Audit logging](/designing-and-operating-systems/security-privacy-and-trust/audit-logging/)

[Back to Security, privacy, and trust](/designing-and-operating-systems/security-privacy-and-trust/)
