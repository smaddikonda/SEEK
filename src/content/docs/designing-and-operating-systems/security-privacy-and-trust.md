---
title: "Security, privacy, and trust"
description: "Reason about identity, authority, trust boundaries, data protection, and secure recovery."
sidebar:
  order: 4
---

Security reasoning identifies what a system must protect, which identities and inputs it trusts, and how its controls behave during normal use, change, and failure. Privacy adds purpose, minimization, recipients, and lifecycle responsibilities for data.

This track covers **30 topics**. Each page includes a definition, checklist, learning links, three practical scenarios, and a readiness check. Treat controls as verifiable properties across the full data and authority path. Specialist topics deepen identity governance, secure development, cloud security, privacy engineering, and detection.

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

## Specialist security competencies

### Principles and identity

| Topic | Focus | Depth | Priority |
|---|---|---|---|
| [Security design principles and assurance](/designing-and-operating-systems/security-privacy-and-trust/security-design-principles/) | Assets, CIA properties, threat, vulnerability, exposure and risk | Defend | Core |
| [Identity governance and privileged access](/designing-and-operating-systems/security-privacy-and-trust/identity-governance-and-privileged-access/) | Joiner, mover, leaver events; provisioning and deprovisioning | Defend | Role-dependent |
| [Zero trust architecture](/designing-and-operating-systems/security-privacy-and-trust/zero-trust-architecture/) | Resource-oriented access and no implicit network trust | Defend | Role-dependent |

### Application assurance and lifecycle

| Topic | Focus | Depth | Priority |
|---|---|---|---|
| [Secure software development lifecycle](/designing-and-operating-systems/security-privacy-and-trust/secure-software-development-lifecycle/) | Security requirements and design review before implementation | Defend | Core |
| [Security testing and analysis: SAST, DAST, SCA, and review](/designing-and-operating-systems/security-privacy-and-trust/security-testing-and-analysis/) | Static, dynamic, interactive and dependency analysis scopes | Apply | Core |
| [API security design and assurance](/designing-and-operating-systems/security-privacy-and-trust/api-security-assurance/) | Object-, function- and property-level authorization | Implement | Core |
| [Vulnerability management and risk prioritization](/designing-and-operating-systems/security-privacy-and-trust/vulnerability-management/) | Asset inventory, discovery, duplicates and affected-version evidence | Defend | Core |

### Cloud and infrastructure security

| Topic | Focus | Depth | Priority |
|---|---|---|---|
| [Cloud security posture and preventive guardrails](/designing-and-operating-systems/security-privacy-and-trust/cloud-security-posture-and-guardrails/) | Shared responsibility across infrastructure, managed services and SaaS | Defend | Role-dependent |
| [Workload and runtime hardening](/designing-and-operating-systems/security-privacy-and-trust/workload-and-runtime-hardening/) | Host, VM and container trust and isolation boundaries | Apply | Role-dependent |

### Data protection and security operations

| Topic | Focus | Depth | Priority |
|---|---|---|---|
| [Privacy engineering and impact assessment](/designing-and-operating-systems/security-privacy-and-trust/privacy-engineering-and-assessment/) | Privacy versus confidentiality; data processing and individual impact | Defend | Role-dependent |
| [Security monitoring and detection engineering](/designing-and-operating-systems/security-privacy-and-trust/security-monitoring-and-detection-engineering/) | Telemetry sources, event schemas, timestamps and identity correlation | Apply | Role-dependent |

## Suggested routes

- **Application security:** [Security design principles and assurance](/designing-and-operating-systems/security-privacy-and-trust/security-design-principles/) → [Secure software development lifecycle](/designing-and-operating-systems/security-privacy-and-trust/secure-software-development-lifecycle/) → [API security design and assurance](/designing-and-operating-systems/security-privacy-and-trust/api-security-assurance/) → [Security testing and analysis: SAST, DAST, SCA, and review](/designing-and-operating-systems/security-privacy-and-trust/security-testing-and-analysis/) → [Vulnerability management and risk prioritization](/designing-and-operating-systems/security-privacy-and-trust/vulnerability-management/).
- **Cloud security:** [Cloud IAM and workload identity](/designing-and-operating-systems/cloud-and-infrastructure-engineering/cloud-identity-and-access/) → [Identity governance and privileged access](/designing-and-operating-systems/security-privacy-and-trust/identity-governance-and-privileged-access/) → [Zero trust architecture](/designing-and-operating-systems/security-privacy-and-trust/zero-trust-architecture/) → [Cloud security posture and preventive guardrails](/designing-and-operating-systems/security-privacy-and-trust/cloud-security-posture-and-guardrails/) → [Workload and runtime hardening](/designing-and-operating-systems/security-privacy-and-trust/workload-and-runtime-hardening/) → [Security monitoring and detection engineering](/designing-and-operating-systems/security-privacy-and-trust/security-monitoring-and-detection-engineering/).
- **Privacy engineering:** [Sensitive-data handling](/designing-and-operating-systems/security-privacy-and-trust/sensitive-data-handling/) → [Privacy engineering and impact assessment](/designing-and-operating-systems/security-privacy-and-trust/privacy-engineering-and-assessment/) → [Retention and deletion](/designing-and-operating-systems/security-privacy-and-trust/retention-and-deletion/).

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


## Books for deeper study

Choose a book for a connected treatment across this track; topic pages offer shorter entry points. Commercial books are optional and may be available through a library.

| Book | Best for | Suggested route |
|---|---|---|
| [Security Engineering — Ross Anderson](https://www.cl.cam.ac.uk/archive/rja14/book.html) | Threats, usability, cryptography, access control, boundaries, privacy, and assurance | Free third-edition chapters are available from the author's university page. Start with opponents, access control, and boundaries, then select relevant domains. |
| [Secure by Design — Dan Bergh Johnsson, Daniel Deogun, and Daniel Sawano](https://www.manning.com/books/secure-by-design) | Making domain models, invariants, and software design carry security responsibilities | Read alongside input validation, authorization, and threat-modeling exercises. Commercial book. |
| [Real-World Cryptography — David Wong](https://www.manning.com/books/real-world-cryptography) | Cryptographic primitives, protocols, authentication, and practical application choices | Start with hashes, authenticated encryption, and key exchange; use maintained libraries for implementation. Commercial book. |
| [The Application Security Program Handbook — Derek Fisher](https://www.manning.com/books/application-security-program-handbook) | Secure lifecycle, risk ownership and security program practices | Paid book; use chapters on verification and vulnerability response |

## Courses and resources across the track

| Resource | Format and scope | How to use it |
|---|---|---|
| [PortSwigger Web Security Academy](https://portswigger.net/web-security) | Free explanatory tutorials and interactive labs | Choose authentication, access control, injection, SSRF, and browser-security paths; practice on the supplied labs. |
| [OWASP Cheat Sheet Series](https://cheatsheetseries.owasp.org/) | Free practical implementation guides | Read the relevant cheat sheet after a demonstration and turn it into concrete review questions. |
| [Threat Modeling Manifesto](https://www.threatmodelingmanifesto.org/) | Short original method and values | Use its questions to connect system diagrams, threats, mitigations, and verification. |
| [LINDDUN](https://linddun.org/) | Free privacy threat-modeling method and materials | Add privacy risks and data lifecycle questions to security threat models. |
| [OWASP Application Security Verification Standard](https://owasp.org/www-project-application-security-verification-standard/) | Free verification framework | Select requirements after learning the concepts; record the applicable version and scope. |
| [OWASP SAMM model](https://owaspsamm.org/model/) | Free maturity model | Map secure development activities and measures to a team’s delivery flow. |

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

- [Mobile application engineering](/specialization-paths/mobile-application-engineering/)
[Networking and web foundations](/technical-foundations/networking-and-web-foundations/) covers TLS, browser policy, cookies, and sessions. [Databases, storage, and data platforms](/technical-foundations/databases-and-storage/) covers governance, deletion, and recovery. [System design](/designing-and-operating-systems/high-level-system-design/) establishes architecture and tenant boundaries. [Production operations](/designing-and-operating-systems/reliability-and-operations/) supplies incident coordination and drills. [Delivery, testing, and platform engineering](/designing-and-operating-systems/delivery-testing-and-platform/) contains the related delivery inventory.

