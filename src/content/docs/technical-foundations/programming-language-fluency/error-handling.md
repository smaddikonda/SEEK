---
title: "Error handling"
description: "Concepts, resources, and practice for error handling."
sidebar:
  order: 7
---

## Definition

Error handling is the language-level machinery for reporting failure, transferring control, and preserving useful context. Exceptions, result values, error codes, and optional values serve different purposes; absence is not always failure.

A handler should recover, translate at a boundary, or propagate responsibility. Catching everything without a meaningful response can hide defects. Cleanup and cancellation require explicit treatment, including when both the main operation and cleanup fail. Separate these mechanisms from the domain’s decision about which failures are expected and recoverable.

## Why it matters

Making failures diagnosable while avoiding silent corruption or leaked resources.

## What to know

- [ ] Exceptions, result values, and absence
- [ ] Propagation, translation, and causal context
- [ ] Recoverable failures versus programming defects
- [ ] Cleanup, cancellation, and suppressed/secondary failures
- [ ] Sensitive information and logging boundaries

## Depth and priority

**Depth:** Implement. **Priority:** Core for this track. **Prerequisites:** Functions and control flow.

Apply the concept in a language you use. Language-specific references illustrate a model; verify the guarantees of your actual runtime and version.

## Learn

Choose a starting explanation, then use the other formats to fill specific gaps in **What to know**. These are alternatives and targeted follow-ups, not a required reading list. Language-specific examples illustrate the concept; use APIs matching your runtime.

- **Open book chapter:** [Rust Book: Recoverable Errors with Result](https://doc.rust-lang.org/book/ch09-02-recoverable-errors-with-result.html) — Model failures, propagate causes, and compare match with the ? operator.
- **Open book chapter:** [Rust Book: To panic! or Not to panic!](https://doc.rust-lang.org/book/ch09-03-to-panic-or-not-to-panic.html) — Distinguish broken assumptions from recoverable caller-visible errors.
- **Author blog:** [Go Blog: Error Handling and Go](https://go.dev/blog/error-handling-and-go) — Compare explicit error results, error interfaces, and caller recovery decisions.
- **Author blog:** [Go Blog: Working with Errors in Go 1.13](https://go.dev/blog/go1.13-errors) — Preserve causes with wrapping while deciding which implementation details become API commitments.
- **Worked documentation:** [Python: contextlib](https://docs.python.org/3/library/contextlib.html) — Study contextmanager and ExitStack for deterministic cleanup and partial acquisition.
- **Focused design guide:** [Google AIP-193: Errors](https://google.aip.dev/193) — Provide stable status categories, machine-readable details, and safe messages.
- **YouTube conference talk:** [Ian Cooper: TDD Revisited](https://www.youtube.com/watch?v=vOO3hulIcsY) — Focus on developer tests and test principles; compare behavior tests with tests coupled to classes.
- **YouTube tutorial:** [Coding with John: Exception Handling in Java](https://www.youtube.com/watch?v=1XAfapkBQjk) — Run the try/catch/finally examples and separate exception handling from suppressing failures.
- **YouTube tutorial:** [Let’s Get Rusty: Rust Errors Are Annoying — Here’s How to Fix It](https://www.youtube.com/watch?v=uXUyfMuCAuc) — Compare application and library error types and preserving diagnostic context; Rust examples.

- **Reference:** [Python Tutorial: Errors and Exceptions](https://docs.python.org/3/tutorial/errors.html) — Practice propagation, handling, and cleanup. <a class="resource-details" href="/start-here/resource-catalog/#errors-python" aria-label="Resource details for Python Tutorial: Errors and Exceptions">Resource details</a>

## Practice

- Parse records with malformed inputs; distinguish invalid data from an unavailable source.
- Add cleanup to a failing operation and preserve the original failure context.
- Review an overly broad catch block and decide what to recover, propagate, or translate.

## Readiness check

Trace each failure path and show that cleanup and caller-visible behavior match the contract.

## Related topics

[Error models](/technical-foundations/software-construction-and-lld/error-models/) · [Resource ownership](/technical-foundations/software-construction-and-lld/resource-ownership/) · [Testing tools](/technical-foundations/programming-language-fluency/testing-tools/)

[Back to Programming language fluency](/technical-foundations/programming-language-fluency/)

_Resources reviewed: December 12, 2026._

