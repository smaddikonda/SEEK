---
title: "Templates, platform APIs, and policy enforcement"
description: "A field guide to Templates, platform APIs, and policy enforcement."
sidebar:
  order: 35
---

## Definition

Templates create an initial implementation; platform APIs provide an ongoing contract for requesting and operating capabilities. Policy enforcement evaluates actions or state against defined rules. Copying a template does not ensure that a service remains compliant or receives later platform fixes.

Stable interfaces, versioning, validation, desired-state status, and migration paths help teams evolve safely. Policies need clear scope, understandable failures, ownership, and an exception process. Enforcement can occur in source checks, builds, admission, runtime, or monitoring, each with different guarantees. Test both allowed and denied requests and observe actual deployed state.

## Why it matters

A durable platform contract needs lifecycle and enforcement mechanisms beyond initial scaffolding.

## What to know

- [ ] Scaffolding versus managed lifecycle; API contracts, versions, and status
- [ ] Declarative intent, reconciliation, idempotency, drift, and migration
- [ ] Policy-as-code, enforcement points, trusted context, and rule tests
- [ ] Usable errors, exceptions, ownership, audit, and emergency changes
- [ ] Secure defaults, backward compatibility, adoption, and deprecation

## Depth and priority

**Depth:** Implement. **Priority:** Role-dependent. **Prerequisites:** APIs; orchestration; authorization and delivery.

Explain the purpose and tradeoffs broadly; take this to the stated depth when you build or operate the relevant platform capability.

## Learn

Start with an explanation or demo, then use the focused guides to close gaps in **What to know**. These are alternatives and complements; you do not need to finish every resource. Videos drawn from longer courses are for the indicated section, not the entire course.

- **Guide:** [Crossplane: Compositions](https://docs.crossplane.io/latest/composition/) — Declarative APIs and lifecycle reconciliation.
- **Tutorial:** [Open Policy Agent: Policy language](https://www.openpolicyagent.org/docs/policy-language) — Work through input, rule, and decision examples.
- **Guide:** [Backstage: Software Templates](https://backstage.io/docs/features/software-templates/) — Scaffold workflows while identifying ongoing lifecycle gaps.
- **Guide:** [Kubernetes: Objects](https://kubernetes.io/docs/concepts/overview/working-with-objects/) — Read specification and status through a small manifest.
- **Guide:** [Kubernetes: Controllers](https://kubernetes.io/docs/concepts/architecture/controller/) — Follow desired state, observed state, and reconciliation.
- **Guide:** [Kubernetes: RBAC good practices](https://kubernetes.io/docs/concepts/security/rbac-good-practices/) — Review authority and escalation risks.
- **Open book chapter:** [Google SRE: Configuration Design](https://sre.google/workbook/configuration-design/) — Validation, interfaces, and change safety.
- **Short article:** [Michael Nygard: Documenting Architecture Decisions](https://cognitect.com/blog/2011/11/15/documenting-architecture-decisions) — Record options, context, consequences, and review triggers.
- **YouTube video:** [CNCF: Platform Engineering, Day Zero](https://www.youtube.com/watch?v=dIgxuxdDYCs) — Start with current developer friction and iterate toward a supported platform.
- **YouTube video:** [Christof Leng: How Google SRE and Developers Work Together](https://www.youtube.com/watch?v=DOQqOrHs3VY) — Ownership and collaboration across development and operations.
- **Further reading:** [Backstage: Documentation](https://backstage.io/docs/overview/what-is-backstage/) — Study developer-portal discovery, templates, and documentation as implementation examples; a portal alone is not the whole platform. <a class="resource-details" href="/start-here/resource-catalog/#dpe-backstage" aria-label="Resource details for Backstage: Documentation">Resource details</a>

## Practice

- Define a versioned service-environment request API with validation, status, failure handling, and deletion behavior.
- Add a tested policy for unsafe workload privilege and explain whether CI or runtime admission is authoritative.
- Upgrade a template or API without silently abandoning existing consumers; include migration and exception paths.

## Readiness check

Demonstrate a stable self-service contract with verified policy, understandable failure, and lifecycle support.

## Related topics

[Developer experience, self-service, and paved paths](/designing-and-operating-systems/delivery-testing-and-platform/developer-experience/) · [Namespaces, RBAC, and workload isolation](/designing-and-operating-systems/delivery-testing-and-platform/workload-isolation/) · [Platform adoption, documentation, and feedback](/designing-and-operating-systems/delivery-testing-and-platform/platform-adoption/)

[Back to Delivery, testing, and platform engineering](/designing-and-operating-systems/delivery-testing-and-platform/)

_Resources reviewed: December 12, 2026._

