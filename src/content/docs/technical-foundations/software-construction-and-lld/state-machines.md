---
title: "State machines"
description: "Concepts, resources, and practice for state machines."
sidebar:
  order: 9
---

## Definition

A state machine models behavior through states, events, transitions, and conditions. It makes permitted lifecycle changes explicit and provides a place to define effects and invalid events.

This is often clearer than independent booleans that allow impossible combinations. More complex models can include nested states, but begin with the simplest representation that exposes the rules. A diagram alone does not define persistence, concurrency, or recovery; those policies must be stated separately.

## Why it matters

Making workflow behavior and failure recovery reviewable before branching logic spreads.

## What to know

- [ ] States, events, transitions, guards, and actions
- [ ] Initial, terminal, and invalid transitions
- [ ] Duplicate or out-of-order events
- [ ] Transition effects and failure handling
- [ ] Persistence, recovery, and concurrent transition control

## Depth and priority

**Depth:** Implement. **Priority:** Core for this track. **Prerequisites:** Requirements and invariants.

Apply the concept in a language you use. Language-specific references illustrate a model; verify the guarantees of your actual runtime and version.

## Learn

Choose a starting explanation, then use the other formats to fill specific gaps in **What to know**. These are alternatives and targeted follow-ups, not a required reading list. Language-specific examples illustrate the concept; use APIs matching your runtime.

- **Illustrated guide:** [Stately: State Machines](https://stately.ai/docs/state-machines-and-statecharts) — Learn states, transitions, guards, and hierarchy before using the API.
- **Open book chapter:** [Game Programming Patterns: State](https://gameprogrammingpatterns.com/state.html) — Replace fragile flag combinations with states, transitions, and explicit entry behavior.
- **Worked tutorial:** [Stately: Transitions](https://stately.ai/docs/transitions) — Model guards, event handling, and transition effects with runnable examples.
- **Worked guide:** [Stately: Persistence](https://stately.ai/docs/persistence) — Restore state and examine the limits of replaying actions and external effects.
- **Hands-on guide:** [Stately: Testing](https://stately.ai/docs/testing) — Test paths and transitions rather than only individual event handlers.
- **YouTube conference talk:** [David Khourshid: Goodbye Slop; Welcome Determinism](https://www.youtube.com/watch?v=1rMgw0Q5MgY) — Watch the explicit email workflow, guards, and transition evaluation; transfer the modeling technique beyond agents.
- **Open book chapter:** [Rust Book: Defining an Enum](https://doc.rust-lang.org/book/ch06-01-defining-an-enum.html) — Represent alternatives and optional values while avoiding contradictory fields.
- **YouTube conference talk:** [Richard Feldman: Making Impossible States Impossible](https://www.youtube.com/watch?v=IcgmSRJHu_8) — Replace contradictory flags with explicit alternatives; Elm examples illuminate domain invariants.

- **Reference:** [W3C SCXML](https://www.w3.org/TR/scxml/) — Give lifecycle behavior explicit states and transitions. <a class="resource-details" href="/start-here/resource-catalog/#state-scxml" aria-label="Resource details for W3C SCXML">Resource details</a>

## Practice

- Model approval, rejection, cancellation, and expiry for a request.
- Handle a duplicate event and a failed side effect without allowing an impossible state.
- Write transition-table tests covering accepted and rejected events.

## Readiness check

Explain every transition and what happens when an event repeats, arrives late, or fails midway.

## Related topics

[Domain modeling](/technical-foundations/software-construction-and-lld/domain-modeling/) · [Invariants](/technical-foundations/software-construction-and-lld/invariants/) · [Error models](/technical-foundations/software-construction-and-lld/error-models/)

[Back to Software construction and low-level design](/technical-foundations/software-construction-and-lld/)

_Resources reviewed: December 12, 2026._

