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

Choose a starting explanation, then use the other formats to fill specific gaps in **What to know**. These are alternatives and targeted follow-ups, not a required reading list. Language-specific examples illustrate the concept; use APIs matching your runtime.

- **Open book chapter:** [Rust Book: To panic! or Not to panic!](https://doc.rust-lang.org/book/ch09-03-to-panic-or-not-to-panic.html) — Distinguish broken assumptions from recoverable caller-visible errors.
- **Author blog:** [Go Blog: Error Handling and Go](https://go.dev/blog/error-handling-and-go) — Compare explicit error results, error interfaces, and caller recovery decisions.
- **Author blog:** [Go Blog: Working with Errors in Go 1.13](https://go.dev/blog/go1.13-errors) — Preserve causes with wrapping while deciding which implementation details become API commitments.
- **Focused design guide:** [Google AIP-193: Errors](https://google.aip.dev/193) — Provide stable status categories, machine-readable details, and safe messages.
- **Original engineering article:** [AWS Builders’ Library: Making Retries Safe with Idempotent APIs](https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/) — Trace request identifiers and uncertain completion; read the concrete retry example.
- **Original engineering article:** [AWS Builders’ Library: Timeouts, Retries, and Backoff with Jitter](https://aws.amazon.com/builders-library/timeouts-retries-and-backoff-with-jitter/) — Focus on deadlines, safe retry conditions, and preventing compounded retry load.
- **Tutorial:** [TypeScript Handbook: Narrowing](https://www.typescriptlang.org/docs/handbook/2/narrowing.html) — Read discriminated unions, exhaustive checks, and nullability examples.
- **YouTube tutorial:** [Coding with John: Exception Handling in Java](https://www.youtube.com/watch?v=1XAfapkBQjk) — Run the try/catch/finally examples and separate exception handling from suppressing failures.
- **YouTube tutorial:** [Let’s Get Rusty: Rust Errors Are Annoying — Here’s How to Fix It](https://www.youtube.com/watch?v=uXUyfMuCAuc) — Compare application and library error types and preserving diagnostic context; Rust examples.

- **Reference:** [Rust Book: Recoverable Errors with Result](https://doc.rust-lang.org/book/ch09-02-recoverable-errors-with-result.html) — Represent success and failure as explicit alternatives. <a class="resource-details" href="/start-here/resource-catalog/#result-rust" aria-label="Resource details for Rust Book: Recoverable Errors with Result">Resource details</a>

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

