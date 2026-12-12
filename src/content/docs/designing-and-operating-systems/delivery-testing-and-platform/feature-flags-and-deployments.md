---
title: "Feature flags, deployment strategies, and compatibility"
description: "A field guide to Feature flags, deployment strategies, and compatibility."
sidebar:
  order: 15
---

## Definition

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

- **Primary:** [Google SRE Workbook: Canarying Releases](https://sre.google/workbook/canarying-releases/) — Study limited exposure and comparison signals; rollback also requires compatible state and external effects. <a class="resource-details" href="/start-here/resource-catalog/#hro-canary" aria-label="Resource details for Google SRE Workbook: Canarying Releases">Resource details</a>
- **Complementary:** [Martin Fowler: Feature Toggles](https://martinfowler.com/articles/feature-toggles.html) — Study flag categories, lifecycle, testing, and complexity; access, defaults, propagation, and cleanup need ownership. <a class="resource-details" href="/start-here/resource-catalog/#dpe-flags" aria-label="Resource details for Martin Fowler: Feature Toggles">Resource details</a>
- **Complementary:** [Martin Fowler: Evolutionary Database Design](https://martinfowler.com/articles/evodb.html) — Study staged schema and application change with migrations and compatibility; test actual engine lock and rewrite behavior separately. <a class="resource-details" href="/start-here/resource-catalog/#dpe-db-evolution" aria-label="Resource details for Martin Fowler: Evolutionary Database Design">Resource details</a>

## Practice

- Canary a change with user-impact signals and a bounded exposure policy rather than only container health.
- Roll out an expand/contract database change while old and new application versions coexist.
- Add a feature flag with owner, expiry, safe defaults, permission controls, and an explicit cleanup plan.

## Readiness check

Defend a staged release and its safe recovery path through mixed code, configuration, and data versions.

## Related topics

[CI/CD and infrastructure as code](/designing-and-operating-systems/delivery-testing-and-platform/ci-cd-and-iac/) · [Autoscaling, rollout, rollback, and safe termination](/designing-and-operating-systems/delivery-testing-and-platform/autoscaling-and-safe-rollouts/) · [Configuration, ConfigMaps, Secrets, and access controls](/designing-and-operating-systems/delivery-testing-and-platform/configuration-and-secrets/) · [Schema evolution](/technical-foundations/databases-and-storage/schema-evolution/)

[Back to Delivery, testing, and platform engineering](/designing-and-operating-systems/delivery-testing-and-platform/)

_Resources reviewed: December 12, 2026._
