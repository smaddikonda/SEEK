---
title: "Decision records"
description: "Preserving the context and consequences behind significant technical choices."
sidebar:
  order: 12
---

## Definition

A decision record captures a significant choice, the situation that required it, plausible alternatives, and expected consequences. Its value is the reasoning available to future readers. Keep status and ownership visible, preserve superseded decisions, and connect a replacement to the record it changes.

## Why it matters

Without context, later teams may repeat a settled debate or preserve a decision whose assumptions have expired.

## What to know

- [ ] Significance, scope, context, and decision drivers
- [ ] Alternatives, consequences, and uncertainty
- [ ] Proposed, accepted, deprecated, and superseded states
- [ ] Discoverability, review, and links to implementation evidence

## Depth and priority

**Depth:** Apply. **Priority:** Core for this track. **Prerequisites:** Technical tradeoffs and clear written communication.

## Learn

Start with one explanation, then fill specific checklist gaps. These free resources offer alternative formats; read only the named sections of longer works.

- **Article:** [Michael Nygard: Documenting Architecture Decisions](https://cognitect.com/blog/2011/11/15/documenting-architecture-decisions) — Use the short context, decision, status, and consequences format.
- **Open-source template:** [MADR: Architectural Decision Record template](https://github.com/adr/madr/blob/develop/template/adr-template.md) — Practice recording options, decision drivers, and positive and negative consequences.
- **Selected article:** [Andrew Harmel-Law: Scaling the Practice of Architecture, Conversationally](https://martinfowler.com/articles/scaling-architecture-conversationally.html) — Read the advice process and supporting decision-record mechanisms.
- **Workshop:** [Atlassian: DACI decision-making framework](https://www.atlassian.com/team-playbook/plays/daci) — Use the preparation and steps to assign decision roles.
- **Open book excerpt:** [Software Engineering at Google: Documentation](https://abseil.io/resources/swe-book/html/ch10.html) — Read documentation types, audience, and maintaining useful documentation.
- **Article:** [Lara Hogan: How to make hard decisions: even/over statements](https://larahogan.me/blog/even-over-statements/) — Make the preference behind a difficult tradeoff explicit.
- **YouTube lesson:** [Mark Richards: Lesson 55 — Architecture Decision Records](https://www.youtube.com/watch?v=LMBqGPLvonU) — Identify significant decisions and the essential contents of an ADR.
- **YouTube lesson:** [Mark Richards: Lesson 141 — Managing Architecture Decisions](https://www.youtube.com/watch?v=PoarX66AO5s) — Study how a proposed ADR receives feedback before acceptance.

## Practice

- Write an ADR choosing a queue over synchronous requests for a concrete workflow.
- Review an ADR that lists benefits but omits costs and rejected alternatives.
- Supersede a decision after an original assumption changes, preserving the history.

## Readiness check

Produce a concise record another engineer can use to understand the choice and when to revisit it.

## Related topics

[Architecture governance](/technical-leadership/technical-strategy-and-influence/architecture-governance/) · [Reversible and irreversible decisions](/technical-leadership/technical-strategy-and-influence/reversible-and-irreversible-decisions/) · [Succession and knowledge transfer](/technical-leadership/technical-strategy-and-influence/succession-and-knowledge-transfer/)

[Back to Technical strategy and organizational influence](/technical-leadership/technical-strategy-and-influence/)

_Resources reviewed: December 12, 2026._
