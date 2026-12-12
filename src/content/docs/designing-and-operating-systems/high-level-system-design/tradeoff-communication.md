---
title: "Tradeoff communication"
description: "A field guide to Tradeoff communication."
sidebar:
  order: 19
---

## Definition

Tradeoff communication makes a design decision understandable to people who did not make it. It states the problem, constraints, plausible alternatives, choice, consequences, and evidence. A decision record captures context at the time so a later team can know when the reasoning no longer applies.

Strong communication distinguishes measured facts from estimates and unresolved risks. Diagrams show relevant relationships and failure boundaries; numbers explain why one option is sufficient or insufficient. The objective is not to defend every past choice indefinitely, but to make the decision reviewable and identify conditions that would change it.

## Why it matters

Senior design work includes aligning people around explicit priorities and making uncertainty actionable.

## What to know

- [ ] Problem framing, alternatives, decision criteria, and consequences
- [ ] Facts versus assumptions, estimates, risks, and open questions
- [ ] Decision records, diagrams, scenarios, and audience-appropriate detail
- [ ] Rejected alternatives, reversibility, confidence, and change triggers
- [ ] Concise articulation, review questions, evidence, and follow-through

## Depth and priority

**Depth:** Defend. **Priority:** Core for this track. **Prerequisites:** Requirements; quality attributes; capacity and cost reasoning.

## Learn

- **Primary:** [Michael Nygard: Documenting Architecture Decisions](https://cognitect.com/blog/2011/11/15/documenting-architecture-decisions) — Original short decision-record guidance; capture context, alternatives, consequences, and evolving status. <a class="resource-details" href="/start-here/resource-catalog/#hro-adr" aria-label="Resource details for Michael Nygard: Documenting Architecture Decisions">Resource details</a>
- **Complementary:** [C4 model: Diagrams](https://c4model.com/diagrams) — Choose context/container/component views for the audience; do not confuse a C4 container with an operating-system container. <a class="resource-details" href="/start-here/resource-catalog/#hro-c4" aria-label="Resource details for C4 model: Diagrams">Resource details</a>

## Practice

- Write a one-page decision comparing two storage designs with workload assumptions, an invariant, and a recovery target.
- Explain one architecture in two minutes to a product owner and in ten minutes to an engineer without changing its guarantees.
- Respond to a changed constraint by identifying which earlier decision should change and which remains valid.

## Readiness check

Explain a design choice, its strongest alternative, evidence, uncertainty, and the condition that would reverse the decision.

## Related topics

[Requirements clarification](/designing-and-operating-systems/high-level-system-design/requirements-clarification/) · [Quality attributes](/designing-and-operating-systems/high-level-system-design/quality-attributes/) · [Architecture evolution](/designing-and-operating-systems/high-level-system-design/architecture-evolution/)

[Back to High-level system design](/designing-and-operating-systems/high-level-system-design/)

_Resources reviewed: December 12, 2026._
