---
title: "Least privilege"
description: "A field guide to Least privilege."
sidebar:
  order: 6
---

## Definition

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

- **Primary:** [AWS IAM: Security best practices](https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html) — Study least privilege, temporary credentials, roles, and permission review in a concrete identity platform. <a class="resource-details" href="/start-here/resource-catalog/#pse-least-privilege" aria-label="Resource details for AWS IAM: Security best practices">Resource details</a>
- **Complementary:** [NIST SP 800-207: Zero Trust Architecture](https://csrc.nist.gov/pubs/sp/800/207/final) — Study explicit trust evaluation and resource-focused access; a product label does not establish zero-trust properties. <a class="resource-details" href="/start-here/resource-catalog/#pse-zero-trust" aria-label="Resource details for NIST SP 800-207: Zero Trust Architecture">Resource details</a>

## Practice

- Design separate runtime, deployment, and support roles and test that none can silently assume the others' authority.
- Replace a broad storage grant with scoped actions, resources, conditions, and short-lived identity.
- Document an emergency-access flow with approval, expiry, audit, and later review while preserving recovery capability.

## Readiness check

Show effective allowed and denied operations across the full trust chain and explain how excess authority is removed safely.

## Related topics

[Authorization](/designing-and-operating-systems/security-privacy-and-trust/authorization/) · [Secrets](/designing-and-operating-systems/security-privacy-and-trust/secrets/) · [Audit logging](/designing-and-operating-systems/security-privacy-and-trust/audit-logging/)

[Back to Security, privacy, and trust](/designing-and-operating-systems/security-privacy-and-trust/)

_Resources reviewed: December 12, 2026._
