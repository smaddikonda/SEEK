---
title: "Authorization"
description: "A field guide to Authorization."
sidebar:
  order: 3
---

## Definition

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

- **Primary:** [OWASP: Authorization Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html) — Study deny-by-default enforcement, object checks, policy models, and testing across every entry point. <a class="resource-details" href="/start-here/resource-catalog/#pse-authorization" aria-label="Resource details for OWASP: Authorization Cheat Sheet">Resource details</a>
- **Complementary:** [OWASP API Security Top 10](https://owasp.org/www-project-api-security/) — Use the current project guidance to identify API risk classes; a top-ten list is not a complete verification standard. <a class="resource-details" href="/start-here/resource-catalog/#pse-api-security" aria-label="Resource details for OWASP API Security Top 10">Resource details</a>

## Practice

- Build a permission matrix for read, edit, list, export, and delete across owner, collaborator, outsider, and administrator.
- Test two authorized users from different tenants against every resource path, including cached and queued work.
- Revoke a collaborator and define when policy caches, active sessions, exports, and background actions stop being allowed.

## Readiness check

Demonstrate server-side enforcement for every operation and resource, including negative and cross-tenant cases.

## Related topics

[Least privilege](/designing-and-operating-systems/security-privacy-and-trust/least-privilege/) · [Tenant isolation](/designing-and-operating-systems/security-privacy-and-trust/tenant-isolation/) · [Audit logging](/designing-and-operating-systems/security-privacy-and-trust/audit-logging/)

[Back to Security, privacy, and trust](/designing-and-operating-systems/security-privacy-and-trust/)

_Resources reviewed: December 12, 2026._
