---
title: "Design by contract"
description: "Specify obligations and guarantees at boundaries using preconditions, postconditions and invariants."
sidebar:
  order: 22
---

## What it is

Specify obligations and guarantees at boundaries using preconditions, postconditions and invariants.

## Why it matters

Explicit contracts clarify correctness and substitution, enabling assertions, tests and controlled failure handling. They complement type checking.

## What to know

- [ ] Preconditions and caller obligations
- [ ] Postconditions and callee guarantees
- [ ] Class invariants
- [ ] Assertions versus input validation
- [ ] Contract inheritance and tests

**Example:** A transfer operation requires a positive amount and sufficient funds, guarantees conserved total balance on success and preserves account invariants. Specify failure and atomicity too.

## Depth and priority

**Depth:** Apply. **Priority:** Core. **Prerequisites:** Object-oriented fundamentals and relevant low-level design concepts.

## Learn

Start with the highlighted pick, then choose resources to close checklist gaps. You do not need to finish them all.

- **Start with this · Tutorial:** [Design by Contract and Assertions](https://www.eiffel.org/doc/eiffel/Design_by_Contract_and_Assertions) — Study obligations, guarantees and class invariants.
- **Tutorial:** [JML Tutorial - Postconditions (ensures clauses)](https://www.openjml.org/tutorial/Postconditions) — Write postconditions for Java methods.
- **Tutorial:** [JML Tutorial - Invariants](https://www.openjml.org/tutorial/Invariants) — Define invariants and check object state.
- **Focused guide:** [What Does It Mean to Program to Interfaces? — Baeldung](https://www.baeldung.com/cs/program-to-interface) — Read the explanation and relevant examples.
- **Article / tutorial:** [MIT Software Construction: Abstraction Functions and Representation Invariants](https://web.mit.edu/6.031/www/sp21/classes/11-abstraction-functions-rep-invariants/) — Work through rep invariants, abstraction functions, and representation exposure.
- **Article / tutorial:** [MIT Software Construction: Specifications](https://web.mit.edu/6.031/www/sp21/classes/06-specifications/) — Read preconditions, postconditions, exceptions, and specification strength.
- **YouTube video:** [Stop Hiding Them - Use Design by Contract!](https://www.youtube.com/watch?v=3cm6KkTYA3E) — Follow the explanation; try the practice exercise.
- **YouTube video:** [Design by Contract part 1](https://www.youtube.com/watch?v=v1phSCx_Vvg) — Follow the explanation; try the practice exercise.

## Practice

- Document a stack pop contract including empty stack behavior; test both cases.
- Write shared contract tests for two implementations and identify a violation.
- Document a failure case and test it.

## Readiness check

Separate caller obligation, callee promise and invariant; show failure behavior.

## Related topics

- [Invariants](/technical-foundations/software-construction-and-lld/invariants/)
- [Liskov Substitution Principle (LSP)](/technical-foundations/object-oriented-design-and-design-patterns/liskov-substitution-principle/)

[Back to Object-oriented design and design patterns](/technical-foundations/object-oriented-design-and-design-patterns/)
