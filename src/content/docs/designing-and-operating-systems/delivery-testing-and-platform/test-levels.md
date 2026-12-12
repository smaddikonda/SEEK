---
title: "Unit, integration, contract, and end-to-end testing"
description: "A field guide to Unit, integration, contract, and end-to-end testing."
sidebar:
  order: 13
---

## Definition

Test levels describe different scopes of evidence. Unit tests isolate behavior within a small boundary; integration tests exercise collaborating parts; contract tests check shared expectations between independently changing parties; end-to-end tests validate an important journey through the deployed composition. Names vary, so state the actual boundary.

No level proves everything. A mock can encode the same mistake as its client, a provider schema can miss semantics, and a broad journey can fail without explaining why. Tests need realistic state, assertions on meaningful outcomes, controlled external effects, and ownership. Combine levels to validate contracts and interactions efficiently.

## Why it matters

Explicit scope prevents false confidence from tests that never exercise the boundary at risk.

## What to know

- [ ] Scope and evidence of unit/integration/contract/end-to-end tests
- [ ] State, fixtures, real dependencies, doubles, and external side effects
- [ ] Consumer/provider compatibility, version skew, schema versus semantics
- [ ] Critical journeys, failures, authorization, data integrity, and diagnostics
- [ ] Isolation, lifecycle, cleanup, execution cost, and ownership

## Depth and priority

**Depth:** Implement. **Priority:** Core for this track. **Prerequisites:** Test strategy; APIs and data contracts.

## Learn

- **Primary:** [Software Engineering at Google: Testing Overview](https://abseil.io/resources/swe-book/html/ch11.html) — Study test scope, confidence, scale, determinism, and tradeoffs; focus on useful behavioral evidence rather than test-count targets. <a class="resource-details" href="/start-here/resource-catalog/#dpe-swe-testing" aria-label="Resource details for Software Engineering at Google: Testing Overview">Resource details</a>
- **Complementary:** [Pact: Documentation](https://docs.pact.io/) — Study consumer/provider contracts and verification; schema compatibility alone does not establish business semantics. <a class="resource-details" href="/start-here/resource-catalog/#dpe-pact" aria-label="Resource details for Pact: Documentation">Resource details</a>
- **Complementary:** [Playwright: Best Practices](https://playwright.dev/docs/best-practices) — Study resilient browser tests, isolation, web-first assertions, and diagnostics; choose critical journeys deliberately. <a class="resource-details" href="/start-here/resource-catalog/#dpe-playwright" aria-label="Resource details for Playwright: Best Practices">Resource details</a>

## Practice

- Test business calculations as small behavioral units and persistence invariants against a disposable real database.
- Evolve an API with consumer/provider contract checks while explaining which business semantics remain outside the schema.
- Automate one critical end-to-end journey with isolated identities and data, including a useful failure diagnostic.

## Readiness check

Show complementary evidence for a local invariant, an integration contract, and a user journey without duplicating implementation details.

## Related topics

[Test pyramids and alternatives](/designing-and-operating-systems/delivery-testing-and-platform/test-strategy/) · [Deterministic testing](/designing-and-operating-systems/delivery-testing-and-platform/deterministic-testing/) · [Environment consistency and local multi-service development](/designing-and-operating-systems/delivery-testing-and-platform/local-development/)

[Back to Delivery, testing, and platform engineering](/designing-and-operating-systems/delivery-testing-and-platform/)

_Resources reviewed: December 12, 2026._
