---
title: "Abuse prevention"
description: "A field guide to Abuse prevention."
sidebar:
  order: 16
---

## Definition

Abuse prevention limits harmful use of legitimate features as well as invalid requests. Examples include credential stuffing, spam, scraping, automated account creation, resource exhaustion, and fraudulent workflows. A valid authenticated request can still be abusive at scale or in context.

Controls may combine quotas, rate and concurrency limits, risk signals, step-up verification, workflow restrictions, and review paths. Choose signals carefully to avoid excessive false positives, privacy intrusion, or blocking shared networks. Client IP alone is not a stable identity or fairness model. Monitoring, feedback, appeal or recovery paths, and emergency changes complete the operating policy.

## Why it matters

Protecting a feature includes constraining economically or operationally harmful uses that pass ordinary validation.

## What to know

- [ ] Abuse cases, incentives, protected resources, and attacker cost
- [ ] Per-actor/tenant/device/network quotas, rate/concurrency limits, and resource bounds
- [ ] Credential stuffing, enumeration, automation, fraud, and workflow integrity
- [ ] Risk signals, step-up controls, false positives, privacy, and accessibility
- [ ] Detection, appeals/recovery, emergency policy changes, metrics, and ownership

## Depth and priority

**Depth:** Defend. **Priority:** Core for this track. **Prerequisites:** Authentication; resource limits; threat modeling.

## Learn

Choose resources by gaps in **What to know**. Start with an explanation, try a worked example, and consult the reference when you need precision. Full courses and conference talks are optional; use the scope notes below.

### Watch

- [AWS: Control bots and prevent account fraud with AWS WAF](https://www.youtube.com/watch?v=AD2PBzhzIv8) — Video · Select bot controls, credential stuffing, risk signals, and legitimate-user impact.
- [OWASP: Threat modeling for developers](https://www.youtube.com/watch?v=ekwOAPlkf9c) — Video · Select the four-question method and examples connecting threats to engineering decisions.

### Read and practice

- **Start here:** [PortSwigger Academy: Business logic vulnerabilities](https://portswigger.net/web-security/logic-flaws) — Tutorial and labs · Trace trusted workflow assumptions and invalid state transitions. Read the explanation, then try one relevant lab.
- **Explore:** [PortSwigger Academy: Race conditions](https://portswigger.net/web-security/race-conditions) — Tutorial and labs · Reproduce check-then-act failures in provided labs. Read the explanation, then try one relevant lab.
- **Explore:** [OWASP: Transaction authorization](https://cheatsheetseries.owasp.org/cheatsheets/Transaction_Authorization_Cheat_Sheet.html) — Practical guide · Bind approval to the actual operation and protect workflow integrity.
- **Explore:** [OWASP: Authentication](https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html) — Practical guide · Read enumeration defenses, MFA, recovery, and reauthentication.
- **Explore:** [OWASP: User privacy protection](https://cheatsheetseries.owasp.org/cheatsheets/User_Privacy_Protection_Cheat_Sheet.html) — Practical guide · Apply minimization, user data protection, and lifecycle controls.

### Further reading and reference

- **Reference:** [OWASP Automated Threats to Web Applications](https://owasp.org/www-project-automated-threats-to-web-applications/) — Use the threat taxonomy to model harmful use of legitimate functions; adapt controls and false-positive analysis to users. <a class="resource-details" href="/start-here/resource-catalog/#pse-automated-threats" aria-label="Resource details for OWASP Automated Threats to Web Applications">Resource details</a>
- **Reference:** [OWASP: Credential Stuffing Prevention Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Credential_Stuffing_Prevention_Cheat_Sheet.html) — Study layered detection and prevention, identity signals, and legitimate-user impact. <a class="resource-details" href="/start-here/resource-catalog/#pse-credential-stuffing" aria-label="Resource details for OWASP: Credential Stuffing Prevention Cheat Sheet">Resource details</a>
- **Reference:** [OWASP API4: Unrestricted Resource Consumption](https://owasp.org/API-Security/editions/2023/en/0xa4-unrestricted-resource-consumption/) — A specific risk example covering workload bounds and resource abuse; the 2023 taxonomy is not an exhaustive current assessment. <a class="resource-details" href="/start-here/resource-catalog/#pse-resource-consumption" aria-label="Resource details for OWASP API4: Unrestricted Resource Consumption">Resource details</a>

## Practice

- Design registration and password-reset protection with bounded messaging cost, enumeration resistance, and legitimate-user recovery.
- Protect an expensive export API using workload-sensitive quotas and concurrency limits rather than only requests per IP.
- Evaluate an abuse rule against shared networks and privacy constraints; measure false positives and define review or appeal.

## Readiness check

Defend an abuse policy using harm, resource cost, signal limitations, legitimate-user impact, and operational response.

## Related topics

[Authentication](/designing-and-operating-systems/security-privacy-and-trust/authentication/) · [Tenant isolation](/designing-and-operating-systems/security-privacy-and-trust/tenant-isolation/) · [Audit logging](/designing-and-operating-systems/security-privacy-and-trust/audit-logging/)

[Back to Security, privacy, and trust](/designing-and-operating-systems/security-privacy-and-trust/)

_Resources reviewed: December 12, 2026._

