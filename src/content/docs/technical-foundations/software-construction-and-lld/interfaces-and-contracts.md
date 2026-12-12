---
title: "Interfaces and contracts"
description: "Concepts, resources, and practice for interfaces and contracts."
sidebar:
  order: 3
---

## Definition

An interface presents operations to a caller. Its contract includes behavior: accepted inputs, outputs, errors, side effects, ordering, and lifecycle obligations. Matching a method signature is not sufficient to preserve that contract.

Contracts allow implementations to change while callers retain dependable expectations. Keep them narrow enough to understand and explicit enough to test. Changes that preserve syntax can still break callers by changing meaning, defaults, or failure behavior.

## Why it matters

Making collaboration across modules predictable and supporting safe implementation changes.

## What to know

- [ ] Preconditions, postconditions, and side effects
- [ ] Behavioral substitutability
- [ ] Failure, nullability, ordering, and lifetime promises
- [ ] Consumer expectations and compatibility
- [ ] Contract tests and documentation

## Depth and priority

**Depth:** Defend. **Priority:** Core for this track. **Prerequisites:** Functions and domain concepts.

Apply the concept in a language you use. Language-specific references illustrate a model; verify the guarantees of your actual runtime and version.

## Learn

- **Primary:** [Google AIP-180: Backwards Compatibility](https://google.aip.dev/180) — Examine behavioral as well as structural compatibility. <a class="resource-details" href="/start-here/resource-catalog/#contracts-aip" aria-label="Resource details for Google AIP-180: Backwards Compatibility">Resource details</a>

## Practice

- Specify a cache interface including misses, expiry, and invalid inputs.
- Replace one implementation and run the same behavioral tests against both.
- Review an apparently additive API change for semantic compatibility risks.

## Readiness check

Identify which behavior callers rely on and demonstrate that an alternative implementation preserves it.

## Related topics

[API design](/technical-foundations/software-construction-and-lld/api-design/) · [Invariants](/technical-foundations/software-construction-and-lld/invariants/) · [Testing strategy](/technical-foundations/software-construction-and-lld/testing-strategy/)

[Back to Software construction and low-level design](/technical-foundations/software-construction-and-lld/)

_Resources reviewed: December 12, 2026._
