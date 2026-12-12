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

- **Primary:** [OWASP: Server Side Request Forgery Prevention Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Server_Side_Request_Forgery_Prevention_Cheat_Sheet.html) — Study destination validation, redirects, DNS behavior, egress boundaries, and constrained fetch designs. <a class="resource-details" href="/start-here/resource-catalog/#pse-ssrf" aria-label="Resource details for OWASP: Server Side Request Forgery Prevention Cheat Sheet">Resource details</a>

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
