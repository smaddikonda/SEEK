---
title: "Build-versus-buy and platform operating cost"
description: "Platform investment should follow demonstrated value and an affordable long-term ownership model."
sidebar:
  order: 38
---

## What it is

Build-versus-buy compares implementing a capability, adopting open-source software, using a managed service, or choosing a simpler workflow. The decision includes integration, security, reliability, compliance needs, staffing, upgrades, support, portability, and exit cost rather than only license price or initial coding effort.

A proof of concept should test the requirements most likely to invalidate an option. Managed services still need operating ownership; self-hosted software still has development and maintenance costs. Record assumptions, uncertainty, lock-in, failure dependencies, migration and data export paths, and review triggers. Avoid constructing a general platform for an unverified need. For product features, retain differentiation and control; compare buying or reuse against building, simplifying, or doing nothing.

## Why it matters

Platform investment should follow demonstrated value and an affordable long-term ownership model.

## What to know

- [ ] Requirements and alternatives: build, open source, managed, or simpler workflow
- [ ] Total cost: integration, staff, incidents, upgrades, security, and support
- [ ] Vendor/project health, roadmap, contracts, portability, and data/control access
- [ ] Failure dependencies, recovery, policy fit, exit and migration costs
- [ ] Representative trials, evidence, uncertainty, decision records, and review triggers

## Depth and priority

**Depth:** Defend. **Priority:** Core for this track. **Prerequisites:** Platform ownership; architecture cost and risk analysis.

## Learn

Start with the highlighted pick, then use the other resources to close specific gaps in **What to know**. You do not need to finish them all.
- **Start with this · Open white paper, selected sections:** [CNCF: Platforms White Paper](https://tag-app-delivery.cncf.io/whitepapers/platforms/) — Read the user needs and platform-as-product sections first.
- **Guide:** [DORA: Platform engineering](https://dora.dev/capabilities/platform-engineering/) — User outcomes, adoption, and platform responsibilities.
- **Guide:** [Backstage: What is Backstage?](https://backstage.io/docs/overview/what-is-backstage/) — Portal, catalog, and templates as a concrete example.
- **Open book chapter:** [Google SRE: SRE Engagement Model](https://sre.google/workbook/engagement-model/) — Responsibility boundaries and readiness reviews.
- **Open book chapter:** [Google SRE: Eliminating Toil](https://sre.google/workbook/eliminating-toil/) — Identify recurring work and choose safe automation.
- **Short article:** [Michael Nygard: Documenting Architecture Decisions](https://cognitect.com/blog/2011/11/15/documenting-architecture-decisions) — Record options, context, consequences, and review triggers.
- **Open book chapter:** [Google SRE: Implementing SLOs](https://sre.google/workbook/implementing-slos/) — Choose good events, windows, and target users.
- **Open book chapter:** [Google SRE: Configuration Design](https://sre.google/workbook/configuration-design/) — Validation, interfaces, and change safety.
- **YouTube video:** [CNCF: Platform Engineering, Day Zero](https://www.youtube.com/watch?v=dIgxuxdDYCs) — Start with current developer friction and iterate toward a supported platform.
- **YouTube video:** [Christof Leng: How Google SRE and Developers Work Together](https://www.youtube.com/watch?v=DOQqOrHs3VY) — Ownership and collaboration across development and operations.
- **Further reading:** [AWS Well-Architected: Cost Optimization Pillar](https://docs.aws.amazon.com/wellarchitected/latest/cost-optimization-pillar/welcome.html) — Study lifecycle cost ownership and usage; compare dated pricing inputs plus integration, operation, and exit effort. <a class="resource-details" href="/start-here/resource-catalog/#hro-cost-framework" aria-label="Resource details for AWS Well-Architected: Cost Optimization Pillar">Resource details</a>

## Practice

- Compare managed execution with an operated Kubernetes platform for the actual workload and team, including on-call and upgrades.
- Run a trial focused on identity, recovery, policy exceptions, and migration rather than only the happy-path demo.
- Write an exit plan for a selected platform, including artifacts, configuration, data, operational knowledge, and cost.

## Readiness check

Defend a platform investment with validated requirements, lifecycle cost, ownership, uncertainty, and an executable exit path.

## Related topics

- [Product economics and unit economics for engineers](/technical-leadership/technical-strategy-and-influence/product-economics-and-unit-economics/)
- [Choosing libraries, gateways, or a mesh](/designing-and-operating-systems/delivery-testing-and-platform/connectivity-selection/)
- [Persistent volumes and stateful workload tradeoffs](/designing-and-operating-systems/delivery-testing-and-platform/persistent-workloads/)
- [Ownership boundaries and support responsibilities](/designing-and-operating-systems/delivery-testing-and-platform/platform-ownership/)
- [Cost analysis](/designing-and-operating-systems/high-level-system-design/cost-analysis/)

[Back to Delivery, testing, and platform engineering](/designing-and-operating-systems/delivery-testing-and-platform/)
