---
title: "Dependency and supply-chain risks"
description: "The system's trust boundary extends through its build and delivery inputs, not only its runtime code."
sidebar:
  order: 14
---

## What it is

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

Start with the highlighted pick, then use the other resources to close specific gaps in **What to know**. You do not need to finish them all.
### Watch

- [OWASP: Practical software supply chain security solutions](https://www.youtube.com/watch?v=GHJWTLJmf6I) — Video · Select inventory, build authority, provenance, and verification examples.
- [Securing the software supply chain with Tekton and Sigstore](https://www.youtube.com/watch?v=XiYxxywdUbg) — Video · Focus on signed provenance and verification in a concrete build pipeline.

### Read and practice

- **Start with this:** [SLSA: About](https://slsa.dev/) — Illustrated overview · Identify provenance, build trust, and verification responsibilities.
- **Explore:** [GitHub: About supply chain security](https://docs.github.com/en/code-security/supply-chain-security/understanding-your-software-supply-chain/about-supply-chain-security) — Concept guide · Compare dependency inventory, advisories, updates, and SBOMs.
- **Explore:** [GitHub: Security hardening for GitHub Actions](https://docs.github.com/en/actions/security-for-github-actions/security-guides/security-hardening-for-github-actions) — Practical guide · Select token scope, untrusted input, pinned dependencies, and build secrets.
- **Explore:** [SLSA: Verifying artifacts](https://slsa.dev/spec/v1.0/verifying-artifacts) — Worked guide · Check provenance against expected source and builder rather than only signature presence.
- **Explore:** [Sigstore: Keyless signing overview](https://docs.sigstore.dev/cosign/signing/overview/) — Tutorial · Trace identity, certificates, signatures, and verification.
- **Explore:** [GitHub: About secret scanning](https://docs.github.com/en/code-security/secret-scanning/introduction/about-secret-scanning) — Concept guide · Connect detection with revocation and remediation.
- **Explore:** [OWASP: Secrets management](https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html) — Practical guide · Trace ownership, delivery, rotation, audit, and emergency revocation.

### Further reading and reference

- **Reference:** [SLSA: Specification](https://slsa.dev/spec/) — Study source/build tracks, provenance, assurance levels, and verification policy in the current specification; provenance alone is not a safety verdict. <a class="resource-details" href="/start-here/resource-catalog/#pse-slsa" aria-label="Resource details for SLSA: Specification">Resource details</a>
- **Reference:** [NIST: Secure Software Development Framework](https://csrc.nist.gov/projects/ssdf) — Use the published framework and implementation resources for development and supply-chain practices; distinguish final publications from drafts. <a class="resource-details" href="/start-here/resource-catalog/#pse-ssdf" aria-label="Resource details for NIST: Secure Software Development Framework">Resource details</a>
- **Reference:** [OWASP: Vulnerable Dependency Management Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Vulnerable_Dependency_Management_Cheat_Sheet.html) — Study inventory, advisory response, prioritization, and update processes; scanners do not prove the absence of risk. <a class="resource-details" href="/start-here/resource-catalog/#pse-dependency-security" aria-label="Resource details for OWASP: Vulnerable Dependency Management Cheat Sheet">Resource details</a>

## Practice

- Trace one production artifact to source, dependency resolution, build identity, and promotion checks.
- Review a pull-request build so untrusted contributions cannot obtain release credentials or modify protected artifacts.
- Rehearse a dependency advisory: identify deployed exposure, prioritize remediation, rebuild and verify artifacts, and record residual risk.

## Readiness check

Demonstrate artifact and dependency traceability with verified trust policy, bounded build authority, and an executable remediation path.

## Related topics

- [Vulnerability management and risk prioritization](/designing-and-operating-systems/security-privacy-and-trust/vulnerability-management/)
- [Security testing and analysis: SAST, DAST, SCA, and review](/designing-and-operating-systems/security-privacy-and-trust/security-testing-and-analysis/)
- [Least privilege](/designing-and-operating-systems/security-privacy-and-trust/least-privilege/)
- [Secrets](/designing-and-operating-systems/security-privacy-and-trust/secrets/)
- [Security incident considerations](/designing-and-operating-systems/security-privacy-and-trust/security-incident-considerations/)

[Back to Security, privacy, and trust](/designing-and-operating-systems/security-privacy-and-trust/)
