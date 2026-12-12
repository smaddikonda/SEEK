---
title: "Testing strategy"
description: "Concepts, resources, and practice for testing strategy."
sidebar:
  order: 18
---

## Definition

A testing strategy chooses which risks to check, at which boundaries, and with what feedback speed and confidence. Unit, integration, contract, end-to-end, exploratory, and performance tests reveal different failures.

Choose a useful mix rather than treating a pyramid or coverage percentage as a universal target. Fast isolated tests may miss integration errors; broad tests can be slow or fragile. The strategy should explain what is verified, what is deliberately excluded, and how changes or incidents alter those choices.

## Why it matters

Investing testing effort where it provides meaningful confidence about behavior.

## What to know

- [ ] Risk-based test selection and behavior boundaries
- [ ] Unit, integration, contract, and end-to-end roles
- [ ] Test doubles, realistic dependencies, and blind spots
- [ ] Determinism, time, failure injection, and flaky tests
- [ ] Coverage limits and regression priorities

## Depth and priority

**Depth:** Defend. **Priority:** Core for this track. **Prerequisites:** Testing tools and interfaces.

Apply the concept in a language you use. Language-specific references illustrate a model; verify the guarantees of your actual runtime and version.

## Learn

- **Primary:** [The Practical Test Pyramid](https://martinfowler.com/articles/practical-test-pyramid.html) — Choose testing boundaries and balance feedback with confidence. <a class="resource-details" href="/start-here/resource-catalog/#test-pyramid" aria-label="Resource details for The Practical Test Pyramid">Resource details</a>

## Practice

- Design a test mix for a checkout workflow with payment and storage dependencies.
- Replace a flaky sleep-based check with controlled synchronization or time.
- Use an escaped defect to identify a missing boundary check rather than only adding another broad test.

## Readiness check

Map major risks to tests and describe what the suite cannot establish.

## Related topics

[Testing tools](/technical-foundations/programming-language-fluency/testing-tools/) · [Interfaces and contracts](/technical-foundations/software-construction-and-lld/interfaces-and-contracts/) · [Error models](/technical-foundations/software-construction-and-lld/error-models/)

[Back to Software construction and low-level design](/technical-foundations/software-construction-and-lld/)

_Resources reviewed: December 12, 2026._
