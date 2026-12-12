---
title: "Code review"
description: "Concepts, resources, and practice for code review."
sidebar:
  order: 17
---

## Definition

Code review is a collaborative examination of a proposed change to evaluate correctness, design, clarity, risk, and maintainability. It also distributes knowledge and reveals assumptions that automated checks may miss.

A useful review focuses on the change’s purpose and behavior before minor style. Authors make the work reviewable through scope and context; reviewers distinguish required corrections from suggestions. Neither approval nor passing automation is proof that all defects have been eliminated.

## Why it matters

Improving decisions and sharing ownership through concrete, actionable feedback.

## What to know

- [ ] Change intent, scope, and risk
- [ ] Correctness, edge cases, and tests
- [ ] Design clarity, complexity, and maintainability
- [ ] Actionable comments and respectful disagreement
- [ ] Author context, small changes, and follow-up ownership

## Depth and priority

**Depth:** Apply. **Priority:** Core for this track. **Prerequisites:** Code reading and basic testing.

Apply the concept in a language you use. Language-specific references illustrate a model; verify the guarantees of your actual runtime and version.

## Learn

Choose a starting explanation, then use the other formats to fill specific gaps in **What to know**. These are alternatives and targeted follow-ups, not a required reading list. Language-specific examples illustrate the concept; use APIs matching your runtime.

- **Practical guide:** [Google Engineering Practices: What to Look for in a Code Review](https://google.github.io/eng-practices/review/reviewer/looking-for.html) — Use design, function, complexity, tests, naming, and documentation as a review checklist.
- **Practical guide:** [Google Engineering Practices: Writing Review Comments](https://google.github.io/eng-practices/review/reviewer/comments.html) — Distinguish blocking issues from preferences and explain reasons constructively.
- **Practical guide:** [Google Engineering Practices: Small CLs](https://google.github.io/eng-practices/review/developer/small-cls.html) — Choose change boundaries that reviewers can understand and verify.
- **Practical guide:** [Google Engineering Practices: Handling Pushback in Code Reviews](https://google.github.io/eng-practices/review/reviewer/pushback.html) — Resolve disagreements using evidence, standards, and escalation when necessary.
- **Practical guide:** [Google Engineering Practices: CL Descriptions](https://google.github.io/eng-practices/review/developer/cl-descriptions.html) — Explain the problem, implementation, and reviewer context in a durable change description.
- **YouTube video:** [Trisha Gee: Better Code Reviews in 6 Simple Steps](https://www.youtube.com/watch?v=d9_fweNDjKw) — Focus on review scope, communication, and actionable feedback.
- **Original article:** [Martin Fowler: Refinement Code Review](https://martinfowler.com/bliki/RefinementCodeReview.html) — Compare review workflows and incremental design improvement.
- **YouTube conference talk:** [Sandi Metz: All the Little Things](https://www.youtube.com/watch?v=8bZh5LMaSmE) — Follow the Gilded Rose refactoring and examine the cost of conditional logic and speculative abstraction.

- **Reference:** [Google Engineering Practices: Code Review](https://google.github.io/eng-practices/review/) — Review design, functionality, complexity, tests, and clarity. <a class="resource-details" href="/start-here/resource-catalog/#review-google" aria-label="Resource details for Google Engineering Practices: Code Review">Resource details</a>

## Practice

- Review a change with one correctness defect, one unclear contract, and one style issue; prioritize comments.
- Rewrite a vague review comment as a specific concern with supporting evidence.
- Prepare a change description explaining behavior, validation, and remaining risk.

## Readiness check

Identify material issues, explain their consequences, and make feedback actionable without inventing requirements.

## Related topics

[Refactoring](/technical-foundations/software-construction-and-lld/refactoring/) · [Interfaces and contracts](/technical-foundations/software-construction-and-lld/interfaces-and-contracts/) · [Testing strategy](/technical-foundations/software-construction-and-lld/testing-strategy/)

[Back to Software construction and low-level design](/technical-foundations/software-construction-and-lld/)

_Resources reviewed: December 12, 2026._

