---
title: "Infrastructure provisioning, state, and drift"
description: "Use repeatable infrastructure definitions with reviewable changes and bounded authority."
sidebar:
  order: 11
---

## What it is

Infrastructure as code represents configuration in versioned source and uses tooling to provision or reconcile resources through provider APIs. Declarative configurations express intended state; tools compare intent with observed or recorded state and propose operations. The exact state model and lifecycle semantics depend on the tool.

A plan is not a guarantee that an apply succeeds. Concurrent changes, permissions, API limits, drift, replacements, and dependencies can alter outcomes. Review destructive changes, isolate environments, protect sensitive state, and verify recovery.

## Why it matters

Use repeatable infrastructure definitions with reviewable changes and bounded authority.

## What to know

- [ ] Declarative versus imperative provisioning; desired state and dependencies
- [ ] Providers, resource identity, plan, apply, state, locking
- [ ] Modules, environment separation, and reusable templates
- [ ] Drift, import, replacement, destruction and rollback limitations
- [ ] Policy as code, scoped pipeline identities and audit

## Depth and priority

**Depth:** Implement. **Priority:** Core for this track. **Prerequisites:** Version control; cloud identity; basic infrastructure.

## Learn

Start with the highlighted pick, then use the other resources to close specific gaps in **What to know**. You do not need to finish them all.

- **Start with this · Read · guide:** [HashiCorp: Introduction to Terraform](https://developer.hashicorp.com/terraform/intro) — Study configuration, provider, state, and planning abstractions.
- **Watch · YouTube:** [HashiCorp: Introduction to Terraform](https://www.youtube.com/watch?v=ZFLWA1kQ3ls) — Watch the first sections on infrastructure lifecycle and policy as code.
- **Watch · YouTube:** [DevOps Directive: Complete Terraform Course](https://www.youtube.com/watch?v=7xngnjfIlK4) — Use Part 3 (28:32) for plan and apply, Part 6 (1:20:02) for modules, or Part 7 (1:36:06) for environments.
- **Read · guide:** [HashiCorp: State](https://developer.hashicorp.com/terraform/language/state) — Learn why infrastructure state is tracked and how it may contain sensitive data.
- **Read · guide:** [HashiCorp: Manage resource drift](https://developer.hashicorp.com/terraform/tutorials/state/resource-drift) — Walk through observed changes and reconciliation.
- **Read · guide:** [HashiCorp: Modules overview](https://developer.hashicorp.com/terraform/language/modules) — Learn reusable infrastructure boundaries and inputs/outputs.
- **Read · guide:** [HashiCorp: Tutorials for Terraform on AWS](https://developer.hashicorp.com/terraform/tutorials/aws-get-started) — Use plan and apply in a disposable environment; cleanup may incur cost.
- **Read · guide:** [HashiCorp: Detect infrastructure drift and enforce policies](https://developer.hashicorp.com/terraform/tutorials/cloud/drift-and-policy) — Focus on automated checks and governance before changes.

## Practice

- Use a local-only or disposable sandbox to model resources, inspect a plan, and change one declared property; do not deploy paid resources unintentionally.
- Review a plan that replaces a database and a network; propose change gates, backup checks and recovery steps.

## Readiness check

Explain how to detect and reconcile manual drift and how you would prevent a concurrent or destructive infrastructure change.

## Related topics

- [Cloud IAM and workload identity](/designing-and-operating-systems/cloud-and-infrastructure-engineering/cloud-identity-and-access/)
- [Cloud landing zones, resource hierarchy, and governance](/designing-and-operating-systems/cloud-and-infrastructure-engineering/landing-zones-and-governance/)
- [CI/CD and infrastructure as code](/designing-and-operating-systems/delivery-testing-and-platform/ci-cd-and-iac/)

[Back to Cloud and infrastructure engineering](/designing-and-operating-systems/cloud-and-infrastructure-engineering/)
