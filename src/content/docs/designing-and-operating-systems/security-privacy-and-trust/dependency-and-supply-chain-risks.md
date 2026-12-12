---
title: "Dependency and supply-chain risks"
description: "A field guide to Dependency and supply-chain risks."
sidebar:
  order: 14
---

## Definition

Software supply-chain risk includes the code, artifacts, tools, identities, and services used to build and deliver a system. A vulnerable package is one case; compromised maintainers, build steps, plugins, credentials, or artifact substitution can affect an otherwise correct application.

Inventory and lockfiles help reproducibility but do not prove trust or absence of vulnerabilities. Provenance, signatures, and attestations support verification only when the expected builder and policy are checked. Reduce build permissions, pin appropriate inputs, protect release paths, review updates, and maintain a response process. An SBOM helps locate affected software; it is not a security verdict.

## Why it matters

The system's trust boundary extends through its build and delivery inputs, not only its runtime code.

## What to know

- [ ] Dependency inventory, transitive reach, lockfiles, versions, and update ownership
- [ ] Vulnerability evidence, reachability, malicious packages, and lifecycle risk
- [ ] Build identities, workflow permissions, protected releases, and secret exposure
- [ ] SBOM, provenance, artifact signatures, trusted builders, and policy verification
- [ ] Reproducibility, isolation, patch/rollback, deployment inventory, and incident response

## Depth and priority

**Depth:** Defend. **Priority:** Core for this track. **Prerequisites:** Dependencies; CI/CD; identity and least privilege.

## Learn

- **Primary:** [SLSA: Specification](https://slsa.dev/spec/) — Study source/build tracks, provenance, assurance levels, and verification policy in the current specification; provenance alone is not a safety verdict. <a class="resource-details" href="/start-here/resource-catalog/#pse-slsa" aria-label="Resource details for SLSA: Specification">Resource details</a>
- **Complementary:** [NIST: Secure Software Development Framework](https://csrc.nist.gov/projects/ssdf) — Use the published framework and implementation resources for development and supply-chain practices; distinguish final publications from drafts. <a class="resource-details" href="/start-here/resource-catalog/#pse-ssdf" aria-label="Resource details for NIST: Secure Software Development Framework">Resource details</a>
- **Complementary:** [OWASP: Vulnerable Dependency Management Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Vulnerable_Dependency_Management_Cheat_Sheet.html) — Study inventory, advisory response, prioritization, and update processes; scanners do not prove the absence of risk. <a class="resource-details" href="/start-here/resource-catalog/#pse-dependency-security" aria-label="Resource details for OWASP: Vulnerable Dependency Management Cheat Sheet">Resource details</a>

## Practice

- Trace one production artifact to source, dependency resolution, build identity, and promotion checks.
- Review a pull-request build so untrusted contributions cannot obtain release credentials or modify protected artifacts.
- Rehearse a dependency advisory: identify deployed exposure, prioritize remediation, rebuild and verify artifacts, and record residual risk.

## Readiness check

Demonstrate artifact and dependency traceability with verified trust policy, bounded build authority, and an executable remediation path.

## Related topics

[Least privilege](/designing-and-operating-systems/security-privacy-and-trust/least-privilege/) · [Secrets](/designing-and-operating-systems/security-privacy-and-trust/secrets/) · [Security incident considerations](/designing-and-operating-systems/security-privacy-and-trust/security-incident-considerations/)

[Back to Security, privacy, and trust](/designing-and-operating-systems/security-privacy-and-trust/)

_Resources reviewed: December 12, 2026._
