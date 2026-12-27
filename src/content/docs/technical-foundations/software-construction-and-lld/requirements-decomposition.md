---
title: "Requirements decomposition"
description: "Choosing the right problem and making progress reviewable before implementation expands."
sidebar:
  order: 1
---

## What it is

Requirements decomposition turns a broad outcome into observable behaviors, constraints, examples, and manageable implementation slices. It separates what a user needs from assumptions about how to build it.

Good decomposition exposes uncertainty early: actors, failure paths, exclusions, acceptance criteria, and non-functional needs should be explicit. Small slices should still deliver coherent behavior rather than merely divide work into technical layers.

## Why it matters

Choosing the right problem and making progress reviewable before implementation expands.

## What to know

- [ ] Actors, goals, scope, and exclusions
- [ ] Functional behavior versus quality constraints
- [ ] Examples, boundary cases, and acceptance criteria
- [ ] Dependencies, assumptions, and unresolved questions
- [ ] Vertical slices and incremental delivery

## Depth and priority

**Depth:** Apply. **Priority:** Core for this track. **Prerequisites:** Basic product and programming context.

Apply the concept in a language you use. Language-specific references illustrate a model; verify the guarantees of your actual runtime and version.

## Learn

Start with the highlighted pick, then use the other resources to close specific gaps in **What to know**. You do not need to finish them all.
- **Start with this · Practical workshop guide:** [Cucumber: Example Mapping](https://cucumber.io/docs/bdd/example-mapping/) — Split rules, examples, and unanswered questions before coding.
- **Worked guide:** [Cucumber: Gherkin Reference](https://cucumber.io/docs/gherkin/reference/) — Focus on Given/When/Then and scenario outlines rather than the entire grammar.
- **Practice overview:** [Agile Alliance: User Stories](https://www.agilealliance.org/glossary/user-stories/) — Connect a user goal with discussion and acceptance evidence; avoid treating a sentence as a complete specification.
- **Practice guide:** [Agile Alliance: Splitting a User Story](https://www.agilealliance.org/glossary/story-splitting/) — Compare slices that deliver behavior with layers that cannot be demonstrated independently.
- **University reading:** [MIT Software Construction: Specifications](https://web.mit.edu/6.031/www/sp21/classes/06-specifications/) — Read preconditions, postconditions, exceptions, and specification strength.
- **Open book chapter:** [Cosmic Python: Domain Modeling](https://www.cosmicpython.com/book/chapter_01_domain_model.html) — Build entities, value objects, and business behavior from a concrete allocation problem.
- **YouTube conference talk:** [Ian Cooper: TDD Revisited](https://www.youtube.com/watch?v=vOO3hulIcsY) — Focus on developer tests and test principles; compare behavior tests with tests coupled to classes.
- **YouTube conference talk:** [Richard Feldman: Making Impossible States Impossible](https://www.youtube.com/watch?v=IcgmSRJHu_8) — Replace contradictory flags with explicit alternatives; Elm examples illuminate domain invariants.

- **Reference:** [Cucumber: Behaviour-Driven Development](https://cucumber.io/docs/bdd/) — Turn uncertainty into examples and acceptance criteria. <a class="resource-details" href="/start-here/resource-catalog/#req-bdd" aria-label="Resource details for Cucumber: Behaviour-Driven Development">Resource details</a>

## Practice

- Decompose a reservation feature into success, conflict, cancellation, and expiry scenarios.
- Turn an ambiguous request such as “fast search” into measurable acceptance criteria.
- Choose a first deliverable that tests the riskiest assumption without building the whole workflow.

## Readiness check

Distinguish requirements from design choices and explain how each slice can be accepted or rejected.

## Related topics

- [Problem framing and Jobs to Be Done](/technical-leadership/leadership-and-behavioral/problem-framing-and-jobs-to-be-done/)
- [Assumption testing and hypothesis-driven development](/technical-foundations/software-construction-and-lld/hypothesis-driven-development/)
- [Minimum viable products and rapid prototyping](/technical-foundations/software-construction-and-lld/mvp-and-rapid-prototyping/)
- [Requirements clarification](/designing-and-operating-systems/high-level-system-design/requirements-clarification/)
- [Domain modeling](/technical-foundations/software-construction-and-lld/domain-modeling/)
- [State machines](/technical-foundations/software-construction-and-lld/state-machines/)
- [Testing strategy](/technical-foundations/software-construction-and-lld/testing-strategy/)

[Back to Software construction and low-level design](/technical-foundations/software-construction-and-lld/)
