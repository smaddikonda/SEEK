---
title: "Error models"
description: "Concepts, resources, and practice for error models."
sidebar:
  order: 12
---

## Definition

An error model defines which failures an abstraction exposes, what they mean, and what a caller can safely do next. It is a design contract rather than merely a choice between exceptions and return values.

Distinguish invalid input, absent data, conflicts, dependency failures, cancellation, and programming defects where the distinction changes caller action. Preserve useful causes internally while exposing stable, appropriate information at a boundary. A retry policy must follow the operation’s semantics, not just its error label.

## Why it matters

Giving callers actionable failure behavior and preventing unsafe recovery attempts.

## What to know

- [ ] Domain failures versus implementation details
- [ ] Typed outcomes and stable error categories
- [ ] Partial success and uncertain completion
- [ ] Retriability, idempotency, and cancellation
- [ ] Cause preservation and information disclosure

## Depth and priority

**Depth:** Defend. **Priority:** Core for this track. **Prerequisites:** Language error handling.

Apply the concept in a language you use. Language-specific references illustrate a model; verify the guarantees of your actual runtime and version.

## Learn

- **Primary:** [Rust Book: Recoverable Errors with Result](https://doc.rust-lang.org/book/ch09-02-recoverable-errors-with-result.html) — Represent success and failure as explicit alternatives. <a class="resource-details" href="/start-here/resource-catalog/#result-rust" aria-label="Resource details for Rust Book: Recoverable Errors with Result">Resource details</a>

## Practice

- Define outcomes for a reservation that may conflict, expire, or time out after submission.
- Map dependency-specific failures to a stable public contract without losing diagnostic context.
- Decide which failures permit retry and explain duplicate-effect risks.

## Readiness check

Explain caller action for each outcome, including uncertain completion and partial work.

## Related topics

[Error handling](/technical-foundations/programming-language-fluency/error-handling/) · [API design](/technical-foundations/software-construction-and-lld/api-design/) · [State machines](/technical-foundations/software-construction-and-lld/state-machines/)

[Back to Software construction and low-level design](/technical-foundations/software-construction-and-lld/)

_Resources reviewed: December 12, 2026._
