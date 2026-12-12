---
title: "Ownership boundaries and support responsibilities"
description: "A field guide to Ownership boundaries and support responsibilities."
sidebar:
  order: 37
---

## Definition

Platform ownership defines who operates shared capabilities and what consuming teams remain responsible for. Service objectives, support expectations, access, incidents, capacity, security, data, upgrades, and retirement all need an accountable boundary. A paved path does not transfer every application responsibility to the platform team.

Document supported configurations, escalation, maintenance, exceptions, and failure evidence. Shared control or identity services can create broad dependency risk even when application teams deploy independently. Sustainable ownership includes staffing, on-call load, toil reduction, and explicit lifecycle commitments. Handoffs should verify capability rather than move undocumented work between teams.

## Why it matters

Shared infrastructure is reliable only when authority and operating responsibility are unambiguous.

## What to know

- [ ] Platform/product/consumer responsibilities and supported contracts
- [ ] SLIs/SLOs, support hours, escalation, incidents, and dependency communication
- [ ] Security, access, capacity, data, recovery, upgrade, and deprecation ownership
- [ ] Exceptions, shared-fate risks, change coordination, and evidence
- [ ] Staffing, on-call sustainability, toil, handoffs, and retirement

## Depth and priority

**Depth:** Defend. **Priority:** Core for this track. **Prerequisites:** Operational ownership; platform workflows.

## Learn

Start with an explanation or demo, then use the focused guides to close gaps in **What to know**. These are alternatives and complements; you do not need to finish every resource. Videos drawn from longer courses are for the indicated section, not the entire course.

- **Open book chapter:** [Google SRE: SRE Engagement Model](https://sre.google/workbook/engagement-model/) — Responsibility boundaries and readiness reviews.
- **Open book chapter:** [Google SRE: On-Call](https://sre.google/workbook/on-call/) — Preparation, escalation, and sustainable rotations.
- **Open book chapter:** [Google SRE: Eliminating Toil](https://sre.google/workbook/eliminating-toil/) — Identify recurring work and choose safe automation.
- **Open book chapter:** [Google SRE: Implementing SLOs](https://sre.google/workbook/implementing-slos/) — Choose good events, windows, and target users.
- **Open book chapter:** [Google SRE: Error Budget Policy](https://sre.google/workbook/error-budget-policy/) — Adapt the sample decision policy and escalation rules.
- **Open book chapter:** [Google SRE: Incident Response](https://sre.google/workbook/incident-response/) — Roles, coordination, and communication.
- **Open white paper, selected sections:** [CNCF: Platforms White Paper](https://tag-app-delivery.cncf.io/whitepapers/platforms/) — Read the user needs and platform-as-product sections first.
- **Guide:** [DORA: Platform engineering](https://dora.dev/capabilities/platform-engineering/) — User outcomes, adoption, and platform responsibilities.
- **YouTube video:** [CNCF: Platform Engineering, Day Zero](https://www.youtube.com/watch?v=dIgxuxdDYCs) — Start with current developer friction and iterate toward a supported platform.
- **YouTube video:** [Christof Leng: How Google SRE and Developers Work Together](https://www.youtube.com/watch?v=DOQqOrHs3VY) — Ownership and collaboration across development and operations.

## Practice

- Write a responsibility matrix for a managed application environment, including data restore, credentials, incident mitigation, and code defects.
- Run a tabletop shared-platform outage and practice escalation plus consumer communication.
- Review an ownership handoff for runbooks, access, recovery evidence, known risks, and sustainable support load.

## Readiness check

Show who can detect, change, contain, recover, and retire each capability and how consumers receive support.

## Related topics

[Developer experience, self-service, and paved paths](/designing-and-operating-systems/delivery-testing-and-platform/developer-experience/) · [Platform adoption, documentation, and feedback](/designing-and-operating-systems/delivery-testing-and-platform/platform-adoption/) · [Build-versus-buy and platform operating cost](/designing-and-operating-systems/delivery-testing-and-platform/platform-build-versus-buy/) · [Operational ownership](/designing-and-operating-systems/reliability-and-operations/operational-ownership/)

[Back to Delivery, testing, and platform engineering](/designing-and-operating-systems/delivery-testing-and-platform/)

_Resources reviewed: December 12, 2026._

