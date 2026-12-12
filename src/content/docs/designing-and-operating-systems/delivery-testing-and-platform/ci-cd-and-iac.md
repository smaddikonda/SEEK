---
title: "CI/CD and infrastructure as code"
description: "A field guide to CI/CD and infrastructure as code."
sidebar:
  order: 11
---

## Definition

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

- **Primary:** [DORA: Continuous integration](https://dora.dev/capabilities/continuous-integration/) — Study small integration steps and fast reliable feedback; adapt workflow thresholds to risk and evidence. <a class="resource-details" href="/start-here/resource-catalog/#dpe-dora-ci" aria-label="Resource details for DORA: Continuous integration">Resource details</a>
- **Complementary:** [HashiCorp: Introduction to Terraform](https://developer.hashicorp.com/terraform/intro) — A concrete IaC model for declared resources, plans, providers, and state; tool syntax does not eliminate drift or destructive transitions. <a class="resource-details" href="/start-here/resource-catalog/#dpe-iac" aria-label="Resource details for HashiCorp: Introduction to Terraform">Resource details</a>
- **Complementary:** [ByteByteGo: CI/CD In 5 Minutes](https://www.youtube.com/watch?v=42UP1fxi2SY) — A visual introduction to integration and delivery; implementation still needs trusted artifacts, identities, tests, and safe transitions. <a class="resource-details" href="/start-here/resource-catalog/#dpe-cicd-video" aria-label="Resource details for ByteByteGo: CI/CD In 5 Minutes">Resource details</a>

## Practice

- Design a pipeline that builds one artifact, validates it, and promotes its digest with environment-specific configuration.
- Review an infrastructure plan for replacement, drift, state access, and rollback limitations before applying it in a disposable environment.
- Protect a contribution-triggered build from release credentials while preserving useful test feedback.

## Readiness check

Trace source and infrastructure changes through verified artifacts, scoped pipeline authority, deployment gates, and recovery.

## Related topics

[Reproducible builds and dependency management](/designing-and-operating-systems/delivery-testing-and-platform/reproducible-builds/) · [Test pyramids and alternatives](/designing-and-operating-systems/delivery-testing-and-platform/test-strategy/) · [Feature flags, deployment strategies, and compatibility](/designing-and-operating-systems/delivery-testing-and-platform/feature-flags-and-deployments/)

[Back to Delivery, testing, and platform engineering](/designing-and-operating-systems/delivery-testing-and-platform/)

_Resources reviewed: December 12, 2026._
