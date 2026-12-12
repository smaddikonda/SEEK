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

- **Primary:** [Python Tutorial: Errors and Exceptions](https://docs.python.org/3/tutorial/errors.html) — Practice propagation, handling, and cleanup. <a class="resource-details" href="/start-here/resource-catalog/#errors-python" aria-label="Resource details for Python Tutorial: Errors and Exceptions">Resource details</a>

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
