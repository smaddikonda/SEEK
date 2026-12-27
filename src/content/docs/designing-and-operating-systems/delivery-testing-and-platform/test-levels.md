---
title: "Unit, integration, contract, and end-to-end testing"
description: "Explicit scope prevents false confidence from tests that never exercise the boundary at risk."
sidebar:
  order: 13
---

## What it is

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

Start with the highlighted pick, then use the other resources to close specific gaps in **What to know**. You do not need to finish them all.
- **Start with this · Tutorial article:** [Martin Fowler: Practical Test Pyramid](https://martinfowler.com/articles/practical-test-pyramid.html) — Select test scope, doubles, and integration examples.
- **Open book chapter:** [Software Engineering at Google: Testing Overview](https://abseil.io/resources/swe-book/html/ch11.html) — Select test size, fidelity, and confidence sections.
- **Open book chapter:** [Software Engineering at Google: Unit Testing](https://abseil.io/resources/swe-book/html/ch12.html) — Behavior, maintainability, and clear failures.
- **Open book chapter:** [Software Engineering at Google: Test Doubles](https://abseil.io/resources/swe-book/html/ch13.html) — Choose real objects, fakes, stubs, and mocks deliberately.
- **Open book chapter:** [Software Engineering at Google: Larger Testing](https://abseil.io/resources/swe-book/html/ch14.html) — Integration scope, environments, and scale.
- **Tutorial:** [Pact: Consumer-driven contracts](https://docs.pact.io/consumer) — Provider compatibility and contract ownership.
- **Guide:** [Playwright: Best practices](https://playwright.dev/docs/best-practices) — Use user-visible behavior, isolation, and resilient waits.
- **Guide:** [Playwright: Isolation](https://playwright.dev/docs/browser-contexts) — Separate browser state between tests.
- **YouTube video:** [Dave Farley: Testing Strategy for DevOps](https://www.youtube.com/watch?v=z-3aSVfoyBY) — A focused explanation of what to test and when.
- **YouTube video:** [Dave Farley: Acceptance Testing webinar](https://www.youtube.com/watch?v=SuDIYk9GBpE) — Select the test-design and maintenance discussion; compare it with your critical user journeys.
- **Further reading:** [Pact: Documentation](https://docs.pact.io/) — Study consumer/provider contracts and verification; schema compatibility alone does not establish business semantics. <a class="resource-details" href="/start-here/resource-catalog/#dpe-pact" aria-label="Resource details for Pact: Documentation">Resource details</a>

## Practice

- Test business calculations as small behavioral units and persistence invariants against a disposable real database.
- Evolve an API with consumer/provider contract checks while explaining which business semantics remain outside the schema.
- Automate one critical end-to-end journey with isolated identities and data, including a useful failure diagnostic.

## Readiness check

Show complementary evidence for a local invariant, an integration contract, and a user journey without duplicating implementation details.

## Related topics

- [Test doubles, mocks, stubs, and fakes](/designing-and-operating-systems/software-testing-and-quality-engineering/test-doubles/)
- [API and contract testing](/designing-and-operating-systems/software-testing-and-quality-engineering/api-and-contract-testing/)
- [Test pyramids and alternatives](/designing-and-operating-systems/delivery-testing-and-platform/test-strategy/)
- [Deterministic testing](/designing-and-operating-systems/delivery-testing-and-platform/deterministic-testing/)
- [Environment consistency and local multi-service development](/designing-and-operating-systems/delivery-testing-and-platform/local-development/)

[Back to Delivery, testing, and platform engineering](/designing-and-operating-systems/delivery-testing-and-platform/)
