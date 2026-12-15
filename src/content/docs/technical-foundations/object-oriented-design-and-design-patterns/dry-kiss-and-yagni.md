---
title: "DRY, KISS and YAGNI"
description: "DRY avoids duplicated knowledge, KISS favors understandable solutions, and YAGNI advises against building capabilities before they are needed."
sidebar:
  order: 16
---

## What it is

DRY avoids duplicated knowledge, KISS favors understandable solutions, and YAGNI advises against building capabilities before they are needed.

## Why it matters

These principles counter speculative architecture and accidental duplication, but recurring code may represent different business rules.

## What to know

- [ ] Duplicated knowledge versus similar syntax
- [ ] Simplest adequate design
- [ ] Actual versus speculative requirements
- [ ] Premature abstraction
- [ ] Reversible incremental decisions

**Example:** Two discount formulas happen to match but change for different policies; blindly extracting one shared function may couple them. Extract once a shared invariant is clear.

## Depth and priority

**Depth:** Apply. **Priority:** Core. **Prerequisites:** Object-oriented fundamentals and relevant low-level design concepts.

## Learn

Start with the highlighted pick, then choose resources to close checklist gaps. You do not need to finish them all.

- **Start with this · Focused guide:** [DRY Software Design Principle — Baeldung](https://www.baeldung.com/cs/dry-software-design-principle) — Read the explanation and relevant examples.
- **Focused guide:** [Yagni](https://martinfowler.com/bliki/Yagni.html) — Read the explanation and relevant examples.
- **Focused guide:** [DRY Principle in Software Development - GeeksforGeeks](https://www.geeksforgeeks.org/software-engineering/dont-repeat-yourselfdry-in-software-development/) — Read the explanation and relevant examples.
- **Focused guide:** [Is Design Dead?](https://www.martinfowler.com/articles/designDead.html) — Read the explanation and relevant examples.
- **Book excerpt:** [Pragmatic Programmer: DRY](https://media.pragprog.com/titles/tpp20/dry.pdf) — Read duplication of knowledge and orthogonality.
- **Article:** [KISS principle — Baeldung](https://www.baeldung.com/cs/kiss-software-design-principle) — Compare simple design with accidental complexity.
- **YouTube video:** [Software principles in software engineering - KISS, YAGNI and DRY](https://www.youtube.com/watch?v=rCHfAuOT5WA) — Follow the explanation; try the practice exercise.
- **YouTube video:** [DRY, KISS, YAGNI Explained - Clean Code Principles | Design Principles | 6/10](https://www.youtube.com/watch?v=9O9waEL-BIo) — Follow the explanation; try the practice exercise.

## Practice

- Compare two similar routines and identify whether they encode one rule or distinct rules.
- Remove a speculative extension point; add a real requirement with tests.
- Document a failure case and test it.

## Readiness check

Defend a deliberate duplication or abstraction based on change patterns, not line count.

## Related topics

- [Extensibility](/technical-foundations/software-construction-and-lld/extensibility/)
- [Design pattern selection and tradeoffs](/technical-foundations/object-oriented-design-and-design-patterns/design-pattern-selection-and-tradeoffs/)

[Back to Object-oriented design and design patterns](/technical-foundations/object-oriented-design-and-design-patterns/)
