---
title: "Feature flags, deployment strategies, and compatibility"
description: "Safe releases depend on transition semantics and evidence, not only automated traffic switching."
sidebar:
  order: 15
---

## What it is

Deployment changes running software; release exposes behavior to users. Feature flags can separate those events and support staged enablement or emergency disablement. Rolling, blue-green, and canary strategies distribute change differently, each with capacity, routing, and recovery assumptions.

Mixed versions must agree on API, event, configuration, and database contracts. Rollback is unsafe when prior software cannot interpret newly written state. Flags also create configuration state, testing combinations, access controls, and cleanup work. Define rollout evidence, stop conditions, ownership, and retirement rather than treating a flag or prior image as a complete recovery plan.

## Why it matters

Safe releases depend on transition semantics and evidence, not only automated traffic switching.

## What to know

- [ ] Deployment versus release; flags, cohorts, access, and retirement
- [ ] Rolling/blue-green/canary strategies, capacity, and exposure controls
- [ ] Mixed-version API/event/database/config compatibility; expand/contract
- [ ] Rollback versus roll-forward, irreversible effects, and migration gates
- [ ] User-centered signals, stop criteria, propagation, testing, and ownership

## Depth and priority

**Depth:** Defend. **Priority:** Core for this track. **Prerequisites:** CI/CD; schema evolution; service objectives.

## Learn

Start with the highlighted pick, then use the other resources to close specific gaps in **What to know**. You do not need to finish them all.
- **Start with this · Practitioner article:** [Martin Fowler: Feature Toggles](https://martinfowler.com/articles/feature-toggles.html) — Select categories, testing, and toggle retirement.
- **Short article:** [Martin Fowler: Parallel Change](https://martinfowler.com/bliki/ParallelChange.html) — Expand, migrate, contract across mixed versions.
- **Open book chapter:** [Google SRE: Canarying Releases](https://sre.google/workbook/canarying-releases/) — Compare exposed cohorts and define stop conditions.
- **Practitioner article:** [AWS Builders’ Library: Ensuring rollback safety during deployments](https://aws.amazon.com/builders-library/ensuring-rollback-safety-during-deployments/) — Mixed versions, durable state, and reversible changes.
- **Guide:** [Kubernetes: Deployments](https://kubernetes.io/docs/concepts/workloads/controllers/deployment/) — Focus on rollout strategy, revisions, and rollback.
- **YouTube video:** [ByteByteGo: CI/CD in 5 minutes](https://www.youtube.com/watch?v=42UP1fxi2SY) — Short visual introduction to pipeline stages and release flow.
- **YouTube video:** [TechWorld with Nana: Kubernetes tutorial](https://www.youtube.com/watch?v=X48VuDVv0do&t=320s) — Watch 5:20–22:29: Pod, Service, configuration, and workload components as a visual foundation for this topic.
- **Guide:** [DORA: Continuous delivery](https://dora.dev/capabilities/continuous-delivery/) — Deployment capability, feedback, and reducing risk.
- **Further reading:** [Martin Fowler: Evolutionary Database Design](https://martinfowler.com/articles/evodb.html) — Study staged schema and application change with migrations and compatibility; test actual engine lock and rewrite behavior separately. <a class="resource-details" href="/start-here/resource-catalog/#dpe-db-evolution" aria-label="Resource details for Martin Fowler: Evolutionary Database Design">Resource details</a>

## Practice

- Canary a change with user-impact signals and a bounded exposure policy rather than only container health.
- Roll out an expand/contract database change while old and new application versions coexist.
- Add a feature flag with owner, expiry, safe defaults, permission controls, and an explicit cleanup plan.

## Readiness check

Defend a staged release and its safe recovery path through mixed code, configuration, and data versions.

## Related topics

- [A/B testing and controlled product experiments](/designing-and-operating-systems/software-testing-and-quality-engineering/controlled-product-experiments/)
- [Post-launch evaluation and product lifecycle management](/designing-and-operating-systems/delivery-testing-and-platform/product-lifecycle-and-post-launch-ownership/)
- [CI/CD and infrastructure as code](/designing-and-operating-systems/delivery-testing-and-platform/ci-cd-and-iac/)
- [Autoscaling, rollout, rollback, and safe termination](/designing-and-operating-systems/delivery-testing-and-platform/autoscaling-and-safe-rollouts/)
- [Configuration, ConfigMaps, Secrets, and access controls](/designing-and-operating-systems/delivery-testing-and-platform/configuration-and-secrets/)
- [Schema evolution](/technical-foundations/databases-and-storage/schema-evolution/)

[Back to Delivery, testing, and platform engineering](/designing-and-operating-systems/delivery-testing-and-platform/)
