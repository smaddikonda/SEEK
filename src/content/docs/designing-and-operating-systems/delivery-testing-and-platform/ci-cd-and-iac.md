---
title: "CI/CD and infrastructure as code"
description: "Safe automation needs trusted inputs, bounded authority, and recovery behavior as well as speed."
sidebar:
  order: 11
---

## What it is

Continuous integration integrates small changes with automated feedback. Continuous delivery keeps a verified artifact deployable; continuous deployment automatically releases changes under defined policy. Infrastructure as code describes and versions infrastructure intent, while tooling plans, applies, and observes changes under its actual state model.

A pipeline is a privileged production system. Artifact identity, tests, secrets, permissions, environment configuration, approval policy, and recovery must be explicit. Idempotence or declarative syntax does not remove drift, destructive changes, concurrency, or provider limits. Promote known artifacts and review both application and infrastructure transitions with verifiable outcomes.

## Why it matters

Safe automation needs trusted inputs, bounded authority, and recovery behavior as well as speed.

## What to know

- [ ] Integration/delivery/deployment distinctions; stages, gates, and feedback
- [ ] Build once/promote, immutable artifacts, tests, configuration, and provenance
- [ ] IaC desired state, plans, state/locking, drift, and destructive changes
- [ ] Pipeline identity, secrets, untrusted contributions, permissions, and audit
- [ ] Staged rollout, rollback limits, observability, concurrency, and ownership

## Depth and priority

**Depth:** Implement. **Priority:** Core for this track. **Prerequisites:** Builds; tests; deployment and infrastructure basics.

## Learn

Start with the highlighted pick, then use the other resources to close specific gaps in **What to know**. You do not need to finish them all.
- **Start with this · YouTube video:** [ByteByteGo: CI/CD in 5 minutes](https://www.youtube.com/watch?v=42UP1fxi2SY) — Short visual introduction to pipeline stages and release flow.
- **Guide:** [DORA: Continuous integration](https://dora.dev/capabilities/continuous-integration/) — Small changes and fast trustworthy feedback.
- **Guide:** [DORA: Continuous delivery](https://dora.dev/capabilities/continuous-delivery/) — Deployment capability, feedback, and reducing risk.
- **Tutorial:** [HashiCorp: Terraform tutorials](https://developer.hashicorp.com/terraform/tutorials/aws-get-started) — Use a disposable tutorial; cloud resources can incur charges.
- **Guide:** [HashiCorp: State](https://developer.hashicorp.com/terraform/language/state) — Understand remote state, locking, and sensitive data.
- **Guide:** [GitHub: Security hardening for Actions](https://docs.github.com/en/actions/security-for-github-actions/security-guides/security-hardening-for-github-actions) — Workflow permissions, untrusted input, and artifact trust.
- **Practitioner article:** [AWS Builders’ Library: Ensuring rollback safety during deployments](https://aws.amazon.com/builders-library/ensuring-rollback-safety-during-deployments/) — Mixed versions, durable state, and reversible changes.
- **Open book chapter:** [Google SRE: Canarying Releases](https://sre.google/workbook/canarying-releases/) — Compare exposed cohorts and define stop conditions.
- **YouTube video:** [Dave Farley: Testing Strategy for DevOps](https://www.youtube.com/watch?v=z-3aSVfoyBY) — A focused explanation of what to test and when.
- **Further reading:** [HashiCorp: Introduction to Terraform](https://developer.hashicorp.com/terraform/intro) — A concrete IaC model for declared resources, plans, providers, and state; tool syntax does not eliminate drift or destructive transitions. <a class="resource-details" href="/start-here/resource-catalog/#dpe-iac" aria-label="Resource details for HashiCorp: Introduction to Terraform">Resource details</a>

## Practice

- Design a pipeline that builds one artifact, validates it, and promotes its digest with environment-specific configuration.
- Review an infrastructure plan for replacement, drift, state access, and rollback limitations before applying it in a disposable environment.
- Protect a contribution-triggered build from release credentials while preserving useful test feedback.

## Readiness check

Trace source and infrastructure changes through verified artifacts, scoped pipeline authority, deployment gates, and recovery.

## Related topics

- [Continuous testing and quality gates](/designing-and-operating-systems/software-testing-and-quality-engineering/continuous-testing-and-quality-gates/)
- [Secure software development lifecycle](/designing-and-operating-systems/security-privacy-and-trust/secure-software-development-lifecycle/)
- [Infrastructure provisioning, state, and drift](/designing-and-operating-systems/cloud-and-infrastructure-engineering/infrastructure-as-code/)
- [Trunk-based development and branching strategies](/technical-foundations/developer-tooling-and-workflow/branching-and-integration-strategies/)
- [Reproducible builds and dependency management](/designing-and-operating-systems/delivery-testing-and-platform/reproducible-builds/)
- [Test pyramids and alternatives](/designing-and-operating-systems/delivery-testing-and-platform/test-strategy/)
- [Feature flags, deployment strategies, and compatibility](/designing-and-operating-systems/delivery-testing-and-platform/feature-flags-and-deployments/)

[Back to Delivery, testing, and platform engineering](/designing-and-operating-systems/delivery-testing-and-platform/)
