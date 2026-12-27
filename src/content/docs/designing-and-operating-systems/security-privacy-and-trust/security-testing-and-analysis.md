---
title: "Security testing and analysis: SAST, DAST, SCA, and review"
description: "No single scanner establishes that an application is secure."
sidebar:
  order: 24
---

## What it is

Static application security testing (SAST) examines code or intermediate representations; dynamic testing (DAST) observes a running application; software composition analysis (SCA) identifies component risks. Interactive analysis and human code review expose additional evidence. Authorized penetration testing explores control failures in context. Triage results for reachability, confidence and business impact; verify remediation with repeatable tests.

## Why it matters

No single scanner establishes that an application is secure.

## What to know

- [ ] Static, dynamic, interactive and dependency analysis scopes
- [ ] False positives, false negatives, reachability and configuration
- [ ] Threat-driven manual review and authorized test scope
- [ ] Finding triage, test evidence and remediation verification
- [ ] Pipeline placement, gating and explicit risk exceptions

## Depth and priority

**Depth:** Apply. **Priority:** Core for this track. **Prerequisites:** Common web vulnerabilities, threat modeling and test levels.

## Learn

Start with the highlighted pick, then use the other resources to close specific gaps in **What to know**. You do not need to finish them all.

- **Start with this · Read · guide:** [OWASP: Application security verification standard](https://owasp.org/www-project-application-security-verification-standard/) — Select requirements relevant to the system.
- **Read · article or guide:** [OWASP: Web security testing guide](https://owasp.org/www-project-web-security-testing-guide/stable/) — Choose relevant defensive verification cases.
- **Read · article or guide:** [ZAP: Getting started](https://www.zaproxy.org/getting-started/) — Use only an authorized disposable target.
- **Read · article or guide:** [GitHub: About code scanning](https://docs.github.com/en/code-security/code-scanning/introduction-to-code-scanning/about-code-scanning) — Understand static scanning and triage.
- **Read · article or guide:** [OWASP: Dependency-Check](https://owasp.org/www-project-dependency-check/) — Understand dependency inventory and known vulnerabilities.
- **Read · article or guide:** [NIST: Secure software development framework](https://csrc.nist.gov/Pubs/sp/800/218/Final) — Select preparation, protection, production and response.
- **Watch · YouTube:** [Aikido: SAST versus DAST](https://www.youtube.com/watch?v=91E7i65YT1g) — Compare evidence types.
- **Watch · YouTube:** [Semi Yulianto: Application security testing](https://www.youtube.com/watch?v=_6VVW7IRys0) — Inspect static/dynamic workflow.

## Practice

- Compare scanner evidence for a locally owned demonstration with seeded harmless test defects.
- Create a negative authorization test for a mock service and compare it with static review.
- Draft a triage record with affected boundary, evidence, owner and verification criteria.

## Readiness check

Select complementary testing methods for a service and explain blind spots and safe scope.

## Related topics

- [Secure software development lifecycle](/designing-and-operating-systems/security-privacy-and-trust/secure-software-development-lifecycle/)
- [Vulnerability management and risk prioritization](/designing-and-operating-systems/security-privacy-and-trust/vulnerability-management/)
- [Fuzz testing](/designing-and-operating-systems/software-testing-and-quality-engineering/fuzz-testing/)

[Back to Security, privacy, and trust](/designing-and-operating-systems/security-privacy-and-trust/)
