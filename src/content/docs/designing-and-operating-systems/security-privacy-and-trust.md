---
title: "Security, privacy, and trust"
description: "Reason about identity, authority, trust boundaries, data protection, and secure recovery."
sidebar:
  order: 4
---

Security reasoning identifies what a system must protect, which identities and inputs it trusts, and how its controls behave during normal use, change, and failure. Privacy adds purpose, minimization, recipients, and lifecycle responsibilities for data.

This track covers **19 topics**. Each page includes a definition, checklist, learning links, three practical scenarios, and a readiness check. Treat controls as verifiable properties across the full data and authority path.

## Topic pages

| Topic | Focus | Depth | Priority |
|---|---|---|---|
| [Threat modeling](/designing-and-operating-systems/security-privacy-and-trust/threat-modeling/) | Assets, actors, data flows, entry points, trust boundaries, and assumptions | Defend | Core |
| [Authentication](/designing-and-operating-systems/security-privacy-and-trust/authentication/) | Identity proof versus authenticator control; user versus workload identity | Defend | Core |
| [Authorization](/designing-and-operating-systems/security-privacy-and-trust/authorization/) | Actor/action/resource/context; RBAC, ABAC, relationship policies, and deny rules | Implement | Core |
| [Identity federation](/designing-and-operating-systems/security-privacy-and-trust/identity-federation/) | Identity provider/relying party; assertions, issuer, audience, and trust metadata | Defend | Core |
| [OAuth and OIDC concepts](/designing-and-operating-systems/security-privacy-and-trust/oauth-oidc-concepts/) | OAuth roles, scopes, access/refresh tokens, consent, and OIDC ID tokens | Implement | Core |
| [Least privilege](/designing-and-operating-systems/security-privacy-and-trust/least-privilege/) | Task-based actions/resources/conditions; default deny and credential lifetime | Defend | Core |
| [Tenant isolation](/designing-and-operating-systems/security-privacy-and-trust/tenant-isolation/) | Trusted tenant binding in identity, APIs, data keys, caches, and events | Implement | Core |
| [Secrets](/designing-and-operating-systems/security-privacy-and-trust/secrets/) | Secret identification, ownership, storage, delivery, and access scope | Implement | Core |
| [Encryption and key management](/designing-and-operating-systems/security-privacy-and-trust/encryption-and-key-management/) | Encryption versus hashing/password hashing/signing; confidentiality and integrity | Defend | Core |
| [Input validation](/designing-and-operating-systems/security-privacy-and-trust/input-validation/) | Syntactic versus semantic rules; schemas, types, sizes, and bounds | Implement | Core |
| [Injection](/designing-and-operating-systems/security-privacy-and-trust/injection/) | Instruction/data separation across SQL, shell, templates, and other interpreters | Implement | Core |
| [Server-side request forgery (SSRF)](/designing-and-operating-systems/security-privacy-and-trust/ssrf/) | Attacker-controlled URLs, indirect fetches, webhooks, and privileged reachability | Implement | Core |
| [Common web vulnerabilities](/designing-and-operating-systems/security-privacy-and-trust/common-web-vulnerabilities/) | XSS contexts, output encoding, trusted sanitization, and CSP as defense in depth | Apply | Core |
| [Dependency and supply-chain risks](/designing-and-operating-systems/security-privacy-and-trust/dependency-and-supply-chain-risks/) | Dependency inventory, transitive reach, lockfiles, versions, and update ownership | Defend | Core |
| [Audit logging](/designing-and-operating-systems/security-privacy-and-trust/audit-logging/) | Actor/action/resource/outcome, delegated identity, tenant, and correlation | Implement | Core |
| [Abuse prevention](/designing-and-operating-systems/security-privacy-and-trust/abuse-prevention/) | Abuse cases, incentives, protected resources, and attacker cost | Defend | Core |
| [Sensitive-data handling](/designing-and-operating-systems/security-privacy-and-trust/sensitive-data-handling/) | Classification, purpose, minimization, ownership, and data-flow inventory | Defend | Core |
| [Retention and deletion](/designing-and-operating-systems/security-privacy-and-trust/retention-and-deletion/) | Purpose-based schedules, policy ownership, holds, exceptions, and contextual requirements | Apply | Core |
| [Security incident considerations](/designing-and-operating-systems/security-privacy-and-trust/security-incident-considerations/) | Declaration/escalation, security roles, incident command, and scoped access | Apply | Core |

Core means a foundation for this track; it does not mean every engineer must implement an identity provider or cryptographic primitive. Use maintained components and verify their configuration and integration. The [topic format](/start-here/topic-format/) defines depth labels.

## Suggested routes

- **Map trust and risk:** [Threat modeling](/designing-and-operating-systems/security-privacy-and-trust/threat-modeling/) → [Sensitive-data handling](/designing-and-operating-systems/security-privacy-and-trust/sensitive-data-handling/). Identify assets, identities, data copies, purpose, recipients, and prioritized misuse.
- **Protect identity and authority:** [Authentication](/designing-and-operating-systems/security-privacy-and-trust/authentication/) → [Authorization](/designing-and-operating-systems/security-privacy-and-trust/authorization/) → [Identity federation](/designing-and-operating-systems/security-privacy-and-trust/identity-federation/) → [OAuth and OIDC concepts](/designing-and-operating-systems/security-privacy-and-trust/oauth-oidc-concepts/) → [Least privilege](/designing-and-operating-systems/security-privacy-and-trust/least-privilege/) → [Tenant isolation](/designing-and-operating-systems/security-privacy-and-trust/tenant-isolation/). Test negative cases and lifecycle changes as well as successful login.
- **Control credentials and keys:** [Secrets](/designing-and-operating-systems/security-privacy-and-trust/secrets/) → [Encryption and key management](/designing-and-operating-systems/security-privacy-and-trust/encryption-and-key-management/). Include issuance, delivery, rotation, revocation, plaintext paths, and recovery.
- **Defend input and browser boundaries:** [Input validation](/designing-and-operating-systems/security-privacy-and-trust/input-validation/) → [Injection](/designing-and-operating-systems/security-privacy-and-trust/injection/) → [Server-side request forgery (SSRF)](/designing-and-operating-systems/security-privacy-and-trust/ssrf/) → [Common web vulnerabilities](/designing-and-operating-systems/security-privacy-and-trust/common-web-vulnerabilities/). Match each defense to the actual interpretation or trust context.
- **Sustain trust in operation:** [Dependency and supply-chain risks](/designing-and-operating-systems/security-privacy-and-trust/dependency-and-supply-chain-risks/) → [Audit logging](/designing-and-operating-systems/security-privacy-and-trust/audit-logging/) → [Abuse prevention](/designing-and-operating-systems/security-privacy-and-trust/abuse-prevention/) → [Retention and deletion](/designing-and-operating-systems/security-privacy-and-trust/retention-and-deletion/) → [Security incident considerations](/designing-and-operating-systems/security-privacy-and-trust/security-incident-considerations/). Include build identities, data copies, evidence, and clean recovery.

These are study sequences rather than strict prerequisites. Use the networking and data tracks for transport, browser, storage, and recovery mechanisms.

## Practice approach

Keep a data-flow/threat model, actor/action/resource permission matrix, tenant-boundary tests, token-validation cases, secret/key rotation record, audit-event schema, and deletion/incident tabletop.

Use owned local demonstrations or explicitly authorized test environments for vulnerability and abuse exercises. The purpose is to verify controls and failure behavior. Connect a test to a specific threat and evidence of the protected property, then keep it as a regression check.

## Learning resources

Sources prioritize OWASP, NIST, IETF OAuth security guidance, OpenID Connect, and original supply-chain specifications. Selected ByteByteGo and Computerphile videos explain delegated access and injection visually; older demonstrations are paired with current implementation guidance. The [resource catalog](/start-here/resource-catalog/) records scope, prerequisites, and suggested study time.

Frameworks and standards help structure engineering decisions. Applicable organizational, contractual, and legal requirements must be identified for the actual data, people, and service context; a checklist does not establish universal compliance.

## Track readiness

- [ ] Produce a prioritized threat model with controls, verification, owners, and residual risk.
- [ ] Distinguish identity authentication, delegated access, local authorization, and tenant binding.
- [ ] Validate federation and token protocols using the correct issuer, audience, recipient, and lifecycle semantics.
- [ ] Enforce least privilege and tenant isolation across APIs, lists, caches, queues, storage, and administrative paths.
- [ ] Rotate and revoke credentials and keys while preserving required availability and verification.
- [ ] Defend input interpretation, browser credentials, server fetches, and application boundaries with context-specific controls.
- [ ] Trace production artifacts through dependencies, build authority, provenance verification, and remediation.
- [ ] Record useful audit evidence and prevent abuse without unnecessary data collection or excessive legitimate-user harm.
- [ ] Apply purpose, minimization, retention, and deletion to derived copies and restored data.
- [ ] Coordinate containment and clean recovery while preserving evidence and assessing continued access or exposure.

## Connected tracks

[Networking and web foundations](/technical-foundations/networking-and-web-foundations/) covers TLS, browser policy, cookies, and sessions. [Databases, storage, and data platforms](/technical-foundations/databases-and-storage/) covers governance, deletion, and recovery. [System design](/designing-and-operating-systems/high-level-system-design/) establishes architecture and tenant boundaries. [Production operations](/designing-and-operating-systems/reliability-and-operations/) supplies incident coordination and drills. [Delivery, testing, and platform engineering](/designing-and-operating-systems/delivery-testing-and-platform/) contains the related delivery inventory.
