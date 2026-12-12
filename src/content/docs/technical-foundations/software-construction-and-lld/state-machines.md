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

- **Primary:** [W3C SCXML](https://www.w3.org/TR/scxml/) — Give lifecycle behavior explicit states and transitions. <a class="resource-details" href="/start-here/resource-catalog/#state-scxml" aria-label="Resource details for W3C SCXML">Resource details</a>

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
