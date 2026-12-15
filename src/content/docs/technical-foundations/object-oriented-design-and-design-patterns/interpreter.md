---
title: "Interpreter"
description: "Represent rules of a small grammar as expression objects that interpret themselves against a context."
sidebar:
  order: 38
---

## What it is

Represent rules of a small grammar as expression objects that interpret themselves against a context.

## Why it matters

A feature-flag expression language combines boolean flags with AND, OR and NOT.

## What to know

- [ ] Grammar, parser and abstract syntax tree
- [ ] Terminal and compound expressions
- [ ] Evaluation context and short-circuiting
- [ ] Grammar growth and resource limits

**Structure:** Expr ← Terminal, Compound → Child expressions

**Java sketch (partial):**

```java
record And(Expr left, Expr right) implements Expr {
  public boolean eval(Context c) {
    return left.eval(c) && right.eval(c);
  }
}
```

**Tradeoffs:** Easy to extend a small grammar; classes and recursive traversal grow unwieldy for large grammars. Parsing is a separate responsibility; use an established parser or evaluator for complex or untrusted input.

## Depth and priority

**Depth:** Defend. **Priority:** Advanced. **Prerequisites:** Interfaces and composition.

## Learn

Start with the highlighted pick, then choose resources to close checklist gaps. You do not need to finish them all.

- **Start with this · Pattern catalog:** [Interpreter Design Pattern](https://sourcemaking.com/design_patterns/interpreter) — Compare intent, participants and rules of thumb.
- **Worked Java example:** [Interpreter Pattern in Java: Building Custom Parsers for Java Applications | Java Design Patterns](https://java-design-patterns.com/patterns/interpreter/) — Inspect the example implementation and applicability.
- **Open book chapter:** [Crafting Interpreters: Evaluating Expressions](https://craftinginterpreters.com/evaluating-expressions.html) — Separate building the syntax tree from interpreting it.
- **Worked guide:** [Interpreter Design Pattern in Java — Baeldung](https://www.baeldung.com/java-Interpreter-pattern) — Compare implementation choices.
- **Worked guide:** [Interpreter Design Pattern in C++](https://sourcemaking.com/design_patterns/interpreter/cpp/1) — Compare implementation choices.
- **Worked guide:** [Interpreter Design Pattern in PHP](https://sourcemaking.com/design_patterns/interpreter/php) — Compare implementation choices.
- **YouTube video:** [Interpreter Design Pattern Tutorial with Java Code Example for Beginners](https://www.youtube.com/watch?v=r6gp-RlEAaY) — Follow the problem and implementation walkthrough.
- **YouTube video:** [Interpreter Design pattern: Introduction](https://www.youtube.com/watch?v=Y0NWyo2Mhis) — Compare participants and tradeoffs.

## Practice

- Implement literal, flag and AND expression nodes; test short circuiting and absent flags.
- Add NOT and a parser for a tiny grammar; place input size/depth limits.
- Test malformed input separately from valid AST evaluation.

## Readiness check

Distinguish grammar, AST construction and evaluation; explain when to replace the pattern.

## Related topics

- [Composite](/technical-foundations/object-oriented-design-and-design-patterns/composite/)
- [Visitor](/technical-foundations/object-oriented-design-and-design-patterns/visitor/)

[Back to Object-oriented design and design patterns](/technical-foundations/object-oriented-design-and-design-patterns/)
