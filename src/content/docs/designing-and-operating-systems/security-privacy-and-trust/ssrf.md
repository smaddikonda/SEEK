---
title: "Server-side request forgery (SSRF)"
description: "A field guide to Server-side request forgery (SSRF)."
sidebar:
  order: 12
---

## Definition

SSRF occurs when attacker-influenced input causes a server to make unintended network requests. A URL preview, webhook tester, image fetcher, or document importer can expose network reachability and credentials that the caller does not possess.

A safe design constrains destinations, protocols, redirects, resolved addresses, request headers, response size, and timing. URL parsing and DNS behavior must match the actual connection path; checking a hostname once can be insufficient if redirects or resolution change the destination. Network egress controls and workload credentials reduce consequences. Prefer narrow destination requirements over a general-purpose fetch feature.

## Why it matters

An innocent-looking server fetch can cross trust boundaries into internal services or credential-bearing environments.

## What to know

- [ ] Attacker-controlled URLs, indirect fetches, webhooks, and privileged reachability
- [ ] Protocol/host/port allowlists, parsing, canonicalization, and destination ownership
- [ ] DNS/resolution changes, private/link-local ranges, redirects, and address validation
- [ ] Egress restrictions, credentials/metadata protection, proxy behavior, and header handling
- [ ] Timeouts, response/body limits, content checks, and controlled local tests

## Depth and priority

**Depth:** Implement. **Priority:** Core for this track. **Prerequisites:** HTTP; DNS; network trust boundaries.

## Learn

Choose resources by gaps in **What to know**. Start with an explanation, try a worked example, and consult the reference when you need precision. Full courses and conference talks are optional; use the scope notes below.

### Watch

- [OWASP: Request forgery on the web](https://www.youtube.com/watch?v=Cih5cDJQxzc) — Video · Select SSRF versus CSRF and clickjacking; follow the matching current defense guide.
- [APIsec University: SSRF live demo](https://www.youtube.com/watch?v=hw9O3ePEqG0) — Video · Watch the controlled demonstration, then map the fetch path to egress and metadata defenses.

### Read and practice

- **Start here:** [PortSwigger Academy: SSRF](https://portswigger.net/web-security/ssrf) — Tutorial and labs · Trace internal service access, redirects, and input filters. Read the explanation, then try one relevant lab.
- **Explore:** [PortSwigger Academy: Blind SSRF](https://portswigger.net/web-security/ssrf/blind) — Tutorial and labs · Understand why lack of a visible response does not remove risk. Read the explanation, then try one relevant lab.
- **Explore:** [Amazon EC2: Configure instance metadata options](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/configuring-instance-metadata-options.html) — Practical guide · Study IMDSv2 controls alongside egress and application fetch policy.
- **Explore:** [Node.js: WHATWG URL API](https://nodejs.org/api/url.html#the-whatwg-url-api) — API tutorial · Test parsed protocol, hostname, credentials, and port instead of string-prefix checks.
- **Explore:** [OWASP: Input validation](https://cheatsheetseries.owasp.org/cheatsheets/Input_Validation_Cheat_Sheet.html) — Practical guide · Compare syntactic and semantic rules, canonicalization, and bounds.
- **Explore:** [OWASP: REST security](https://cheatsheetseries.owasp.org/cheatsheets/REST_Security_Cheat_Sheet.html) — Practical guide · Select token checks, access control, input limits, and audit.
- **Explore:** [OWASP: Secrets management](https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html) — Practical guide · Trace ownership, delivery, rotation, audit, and emergency revocation.

### Further reading and reference

- **Reference:** [OWASP: Server Side Request Forgery Prevention Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Server_Side_Request_Forgery_Prevention_Cheat_Sheet.html) — Study destination validation, redirects, DNS behavior, egress boundaries, and constrained fetch designs. <a class="resource-details" href="/start-here/resource-catalog/#pse-ssrf" aria-label="Resource details for OWASP: Server Side Request Forgery Prevention Cheat Sheet">Resource details</a>

## Practice

- Threat-model a URL-preview feature and constrain its destination requirements before choosing a fetch implementation.
- Use only controlled local endpoints to test redirects, changed DNS answers, disallowed address classes, and response limits.
- Add network egress restrictions and scoped workload identity so a validation defect cannot reach arbitrary privileged resources.

## Readiness check

Explain and verify how the final connection destination and redirect path remain within an explicit allowed boundary.

## Related topics

[Input validation](/designing-and-operating-systems/security-privacy-and-trust/input-validation/) · [Threat modeling](/designing-and-operating-systems/security-privacy-and-trust/threat-modeling/) · [Least privilege](/designing-and-operating-systems/security-privacy-and-trust/least-privilege/)

[Back to Security, privacy, and trust](/designing-and-operating-systems/security-privacy-and-trust/)

_Resources reviewed: December 12, 2026._

