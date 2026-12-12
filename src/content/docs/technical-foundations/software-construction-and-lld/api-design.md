---
title: "API design"
description: "Concepts, resources, and practice for api design."
sidebar:
  order: 10
---

## Definition

API design shapes the surface through which callers request behavior. Local library APIs and network APIs share concerns about naming, consistency, errors, and contracts, but have different latency and compatibility costs.

Begin with caller tasks and domain meaning rather than exposing storage or internal classes directly. Define success and failure together. A small, coherent surface that is hard to misuse often ages better than a broad set of loosely specified operations.

## Why it matters

Providing understandable operations that callers can use correctly and evolve safely.

## What to know

- [ ] Caller tasks, naming, and consistent semantics
- [ ] Parameters, validation, return values, and errors
- [ ] Pagination, idempotency, and versioning for network APIs
- [ ] Local APIs versus remote boundaries
- [ ] Compatibility and misuse-resistant defaults

## Depth and priority

**Depth:** Defend. **Priority:** Core for this track. **Prerequisites:** Interfaces and domain modeling.

Apply the concept in a language you use. Language-specific references illustrate a model; verify the guarantees of your actual runtime and version.

## Learn

Choose a starting explanation, then use the other formats to fill specific gaps in **What to know**. These are alternatives and targeted follow-ups, not a required reading list. Language-specific examples illustrate the concept; use APIs matching your runtime.

- **Focused design guide:** [Google AIP-158: Pagination](https://google.aip.dev/158) — Define page tokens and stable caller expectations for collection APIs.
- **Original engineering article:** [AWS Builders’ Library: Making Retries Safe with Idempotent APIs](https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/) — Trace request identifiers and uncertain completion; read the concrete retry example.
- **Focused design guide:** [Google AIP-193: Errors](https://google.aip.dev/193) — Provide stable status categories, machine-readable details, and safe messages.
- **University reading:** [MIT Software Construction: Specifications](https://web.mit.edu/6.031/www/sp21/classes/06-specifications/) — Read preconditions, postconditions, exceptions, and specification strength.
- **YouTube conference talk:** [Joshua Bloch: A Brief, Opinionated History of the API](https://www.youtube.com/watch?v=LzMp6uQbmns) — Compare API examples and their user-facing contracts; historical context complements the practical guides.
- **Tutorial:** [TypeScript Handbook: Narrowing](https://www.typescriptlang.org/docs/handbook/2/narrowing.html) — Read discriminated unions, exhaustive checks, and nullability examples.
- **YouTube conference talk:** [Ian Cooper: TDD Revisited](https://www.youtube.com/watch?v=vOO3hulIcsY) — Focus on developer tests and test principles; compare behavior tests with tests coupled to classes.

- **Reference:** [Google AIP-121: Resource-Oriented Design](https://google.aip.dev/121) — Model resources and operations from a caller’s perspective. <a class="resource-details" href="/start-here/resource-catalog/#api-aip" aria-label="Resource details for Google AIP-121: Resource-Oriented Design">Resource details</a>
- **Further reading:** [Google AIP-180: Backwards Compatibility](https://google.aip.dev/180) — Examine behavioral as well as structural compatibility. <a class="resource-details" href="/start-here/resource-catalog/#contracts-aip" aria-label="Resource details for Google AIP-180: Backwards Compatibility">Resource details</a>

## Practice

- Design a library API and a network API for the same reservation workflow; identify different constraints.
- Specify pagination and retry behavior for listing and creating resources.
- Ask another engineer to use the contract without seeing the implementation and note ambiguity.

## Readiness check

Walk through successful and failed calls and defend compatibility choices from the caller’s perspective.

## Related topics

[Interfaces and contracts](/technical-foundations/software-construction-and-lld/interfaces-and-contracts/) · [Error models](/technical-foundations/software-construction-and-lld/error-models/) · [Extensibility](/technical-foundations/software-construction-and-lld/extensibility/)

[Back to Software construction and low-level design](/technical-foundations/software-construction-and-lld/)

_Resources reviewed: December 12, 2026._

