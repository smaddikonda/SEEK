---
title: "API and contract testing"
description: "API tests verify behavior; contracts protect independently changing consumers and providers."
sidebar:
  order: 10
---

## What it is

API tests exercise an endpoint or message boundary with meaningful assertions on status, content, side effects, permissions and failures. Contract tests verify a shared expectation across versions, often capturing consumer-used interactions and checking them against a provider. Schema validation is necessary but does not prove semantic compatibility. Run functional and contract checks at complementary scopes.

## Why it matters

API tests verify behavior; contracts protect independently changing consumers and providers.

## What to know

- [ ] Status, response shape, headers and business side effects
- [ ] Negative, authorization, timeout and retry cases
- [ ] Consumer-driven versus provider/schema contracts
- [ ] Version compatibility, provider states and verification matrix
- [ ] Deployment gates and gaps beyond contracts

## Depth and priority

**Depth:** Implement. **Priority:** Core for this track. **Prerequisites:** HTTP, API design and test levels.

## Learn

Start with the highlighted pick, then use the other resources to close specific gaps in **What to know**. You do not need to finish them all.

- **Start with this · Read · guide:** [Pact: Consumer testing](https://docs.pact.io/consumer) — Specify consumer expectations and verify providers.
- **Read · article or guide:** [Pact: Provider testing](https://docs.pact.io/provider) — Verify provider behavior against consumer contracts.
- **Read · article or guide:** [Pact: When to use Pact](https://docs.pact.io/getting_started/what_is_pact_good_for) — Distinguish compatibility and functional testing.
- **Read · article or guide:** [Swagger: Paths and operations](https://swagger.io/docs/specification/v3_0/paths-and-operations/) — Read operation and response schemas.
- **Read · article or guide:** [Playwright: API testing](https://playwright.dev/docs/api-testing) — Inspect request and response assertions.
- **Read · article or guide:** [Google: Larger testing](https://abseil.io/resources/swe-book/html/ch14.html) — Select the scope and environment discussion.
- **Watch · YouTube:** [Victor Rentea: Consumer-driven contracts](https://www.youtube.com/watch?v=w65liadXJDk) — Follow consumer and provider verification.
- **Watch · YouTube:** [Consumer-driven contract testing with Pact](https://www.youtube.com/watch?v=VmluCw6a6IE) — See a consumer-side example.

## Practice

- Create positive and negative API cases including cross-tenant denial and duplicate submission.
- Specify a consumer contract, break an expected field, and verify failure before deployment.
- Show a schema-compatible semantic change that only a functional test catches.

## Readiness check

Demonstrate provider compatibility evidence and a functional API suite without confusing their guarantees.

## Related topics

- [Unit, integration, contract, and end-to-end testing](/designing-and-operating-systems/delivery-testing-and-platform/test-levels/)
- [API design](/technical-foundations/software-construction-and-lld/api-design/)
- [Authorization](/designing-and-operating-systems/security-privacy-and-trust/authorization/)
- [Event schemas and schema registries](/technical-foundations/distributed-systems/event-schemas-and-registries/)

[Back to Software testing and quality engineering](/designing-and-operating-systems/software-testing-and-quality-engineering/)
