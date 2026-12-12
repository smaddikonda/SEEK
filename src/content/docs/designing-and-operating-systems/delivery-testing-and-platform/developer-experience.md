---
title: "Developer experience, self-service, and paved paths"
description: "A field guide to Developer experience, self-service, and paved paths."
sidebar:
  order: 34
---

## Definition

Developer experience describes how effectively engineers can understand, change, test, deliver, and operate software. Self-service workflows let teams complete common tasks through supported interfaces. Paved paths provide well-supported defaults with documented boundaries rather than forcing every team through one inflexible implementation.

A platform should solve observed user problems with a coherent product experience. Measure time to useful outcomes, cognitive load, reliability, and support burden rather than portal visits alone. Good defaults include security, telemetry, recovery, and ownership. Make exceptions deliberate and supported, and evolve workflows from user evidence.

## Why it matters

A platform creates value when it removes recurring friction without obscuring responsibility or necessary control.

## What to know

- [ ] Developer journeys, user research, friction, cognitive load, and useful outcomes
- [ ] Self-service provisioning/deployment/operation and supported defaults
- [ ] Paved paths, escape hatches, portability, security, and recovery
- [ ] Workflow reliability, feedback time, documentation, and support
- [ ] Product ownership, adoption evidence, cost, and iterative improvement

## Depth and priority

**Depth:** Defend. **Priority:** Core for this track. **Prerequisites:** Delivery workflow; service ownership.

## Learn

Start with an explanation or demo, then use the focused guides to close gaps in **What to know**. These are alternatives and complements; you do not need to finish every resource. Videos drawn from longer courses are for the indicated section, not the entire course.

- **Open white paper, selected sections:** [CNCF: Platforms White Paper](https://tag-app-delivery.cncf.io/whitepapers/platforms/) — Read the user needs and platform-as-product sections first.
- **Guide:** [DORA: Platform engineering](https://dora.dev/capabilities/platform-engineering/) — User outcomes, adoption, and platform responsibilities.
- **Guide:** [Backstage: What is Backstage?](https://backstage.io/docs/overview/what-is-backstage/) — Portal, catalog, and templates as a concrete example.
- **Guide:** [Backstage: Software Templates](https://backstage.io/docs/features/software-templates/) — Scaffold workflows while identifying ongoing lifecycle gaps.
- **Guide:** [Backstage: TechDocs](https://backstage.io/docs/features/techdocs/) — Task-oriented docs near the code and service catalog.
- **Guide:** [DORA: Continuous integration](https://dora.dev/capabilities/continuous-integration/) — Small changes and fast trustworthy feedback.
- **Open book chapter:** [Google SRE: Eliminating Toil](https://sre.google/workbook/eliminating-toil/) — Identify recurring work and choose safe automation.
- **Open book chapter:** [Google SRE: SRE Engagement Model](https://sre.google/workbook/engagement-model/) — Responsibility boundaries and readiness reviews.
- **YouTube video:** [CNCF: Platform Engineering, Day Zero](https://www.youtube.com/watch?v=dIgxuxdDYCs) — Start with current developer friction and iterate toward a supported platform.
- **YouTube video:** [Christof Leng: How Google SRE and Developers Work Together](https://www.youtube.com/watch?v=DOQqOrHs3VY) — Ownership and collaboration across development and operations.

## Practice

- Map a new service's journey from repository creation to on-call and identify the highest-cost friction.
- Design a self-service deployment path with secure defaults, useful diagnostics, and explicit operating ownership.
- Measure an improvement using task completion and support evidence, including a team that needs an exception.

## Readiness check

Show that a platform workflow improves real developer outcomes while retaining clear controls and ownership.

## Related topics

[Templates, platform APIs, and policy enforcement](/designing-and-operating-systems/delivery-testing-and-platform/platform-apis-and-policies/) · [Platform adoption, documentation, and feedback](/designing-and-operating-systems/delivery-testing-and-platform/platform-adoption/) · [Ownership boundaries and support responsibilities](/designing-and-operating-systems/delivery-testing-and-platform/platform-ownership/)

[Back to Delivery, testing, and platform engineering](/designing-and-operating-systems/delivery-testing-and-platform/)

_Resources reviewed: December 12, 2026._

