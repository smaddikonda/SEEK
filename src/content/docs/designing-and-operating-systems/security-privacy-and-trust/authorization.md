---
title: "Authorization"
description: "Many serious data exposures occur after successful authentication because object or action checks are missing."
sidebar:
  order: 3
---

## What it is

Authorization decides whether an identified actor may perform a particular action on a resource in context. Role-, attribute-, and relationship-based policies organize these decisions differently. A token with a valid signature proves neither ownership of a requested object nor permission for every action.

Enforcement must cover every entry point and background path, including list queries, exports, updates, and indirect references. Default-deny, server-side checks, trusted tenant context, and least privilege reduce accidental access. Policy caches and long-lived credentials introduce revocation delays. Design tests around actor, action, resource, and context combinations, including cross-tenant and administrative cases.

## Why it matters

Many serious data exposures occur after successful authentication because object or action checks are missing.

## What to know

- [ ] Actor/action/resource/context; RBAC, ABAC, relationship policies, and deny rules
- [ ] Object-, function-, and field-level enforcement; list/filter/export behavior
- [ ] Trusted context, ownership, tenant boundaries, and confused-deputy risks
- [ ] Policy location, service identities, caches, revocation, and audit decisions
- [ ] Default deny, negative tests, privilege transitions, and administrative access

## Depth and priority

**Depth:** Implement. **Priority:** Core for this track. **Prerequisites:** Authentication; trust boundaries; resource ownership.

## Learn

Start with the highlighted pick, then use the other resources to close specific gaps in **What to know**. You do not need to finish them all.
### Watch

- [Jim Manico and Jimmy Mesta: Access control design](https://www.youtube.com/watch?v=MmEa4r5STfM) — Video · Compare authentication, authorization, RBAC, and ABAC with application examples.
- [AWS: Empowering developers to implement least-privilege IAM permissions](https://www.youtube.com/watch?v=y2eB2EZSoGs) — Video · Select Access Analyzer and permission-review examples; conference deep dive is optional.

### Read and practice

- **Start with this:** [PortSwigger Academy: Access control](https://portswigger.net/web-security/access-control) — Tutorial and labs · Trace vertical, horizontal, and object-level authorization failures. Read the explanation, then try one relevant lab.
- **Explore:** [OWASP API1: Broken object level authorization](https://owasp.org/API-Security/editions/2023/en/0xa1-broken-object-level-authorization/) — Short worked example · Bind object access to the trusted caller and tenant.
- **Explore:** [Open Policy Agent: HTTP API authorization](https://www.openpolicyagent.org/docs/http-api-authorization) — Hands-on tutorial · Build and test explicit actor/action/resource decisions.
- **Explore:** [AWS IAM: Policy evaluation logic](https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic.html) — Illustrated guide · Trace allows, explicit denies, and multiple policy types.
- **Explore:** [Cedar: Authorization tutorial](https://docs.cedarpolicy.com/overview/terminology.html) — Concept guide · Model principals, actions, resources, context, and policy decisions.
- **Explore:** [Google: Zanzibar](https://research.google/pubs/zanzibar-googles-consistent-global-authorization-system/) — Optional paper · Read the model and consistency introduction; detailed protocol is a later deep dive.

### Further reading and reference

- **Reference:** [OWASP: Authorization Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html) — Study deny-by-default enforcement, object checks, policy models, and testing across every entry point. <a class="resource-details" href="/start-here/resource-catalog/#pse-authorization" aria-label="Resource details for OWASP: Authorization Cheat Sheet">Resource details</a>
- **Reference:** [OWASP API Security Top 10](https://owasp.org/www-project-api-security/) — Use the current project guidance to identify API risk classes; a top-ten list is not a complete verification standard. <a class="resource-details" href="/start-here/resource-catalog/#pse-api-security" aria-label="Resource details for OWASP API Security Top 10">Resource details</a>

## Practice

- Build a permission matrix for read, edit, list, export, and delete across owner, collaborator, outsider, and administrator.
- Test two authorized users from different tenants against every resource path, including cached and queued work.
- Revoke a collaborator and define when policy caches, active sessions, exports, and background actions stop being allowed.

## Readiness check

Demonstrate server-side enforcement for every operation and resource, including negative and cross-tenant cases.

## Related topics

- [API security design and assurance](/designing-and-operating-systems/security-privacy-and-trust/api-security-assurance/)
- [Identity governance and privileged access](/designing-and-operating-systems/security-privacy-and-trust/identity-governance-and-privileged-access/)
- [Least privilege](/designing-and-operating-systems/security-privacy-and-trust/least-privilege/)
- [Tenant isolation](/designing-and-operating-systems/security-privacy-and-trust/tenant-isolation/)
- [Audit logging](/designing-and-operating-systems/security-privacy-and-trust/audit-logging/)

[Back to Security, privacy, and trust](/designing-and-operating-systems/security-privacy-and-trust/)
