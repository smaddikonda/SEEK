---
title: "Design proposals and decision records"
description: "Writing a reviewable proposal and preserving the reasoning behind its decision."
sidebar:
  order: 13
---

## Definition

A design proposal explains a problem, constraints, options, and a recommended implementation for discussion before commitment. A decision record captures a significant accepted choice and its rationale for future readers. Keep proposed and current behavior distinct, and preserve the history when later evidence supersedes a choice.

## Why it matters

Reviewers need the reasoning and unresolved questions, while future maintainers need to know why the design exists.

## What to know

- [ ] Context, goals, non-goals, and decision drivers
- [ ] Alternatives, consequences, and material unknowns
- [ ] Review questions, status, and decision ownership
- [ ] Accepted records, supersession, and links to implementation

## Depth and priority

**Depth:** Apply. **Priority:** Core for this track. **Prerequisites:** Architecture tradeoffs and a bounded design problem.

## Learn

Choose a starting explanation, then fill specific checklist gaps. These free resources offer alternatives; use the named sections of longer talks and chapters.

- **Article:** [Malte Ubl: Design Docs at Google](https://www.industrialempathy.com/posts/design-docs-at-google/) — Read context, goals, alternatives, and the review discussion.
- **Article:** [Michael Nygard: Documenting Architecture Decisions](https://cognitect.com/blog/2011/11/15/documenting-architecture-decisions) — Use the short context, decision, status, and consequences format.
- **Open-source template:** [MADR: Architectural Decision Record template](https://github.com/adr/madr/blob/develop/template/adr-template.md) — Practice recording options, decision drivers, and positive and negative consequences.
- **Selected article:** [Andrew Harmel-Law: Scaling the Practice of Architecture, Conversationally](https://martinfowler.com/articles/scaling-architecture-conversationally.html) — Read the advice process and supporting decision-record mechanisms.
- **Short lesson and exercises:** [Google Technical Writing: Documents](https://developers.google.com/tech-writing/one/documents) — State scope and organize material around the reader’s needs.
- **Workshop:** [Atlassian: DACI decision-making framework](https://www.atlassian.com/team-playbook/plays/daci) — Use the preparation and steps to assign decision roles.
- **YouTube lesson:** [Mark Richards: Lesson 55 — Architecture Decision Records](https://www.youtube.com/watch?v=LMBqGPLvonU) — Identify significant decisions and the essential contents of an ADR.
- **YouTube practical talk:** [Jared Bhatti: Sharing Knowledge — Writing Good Docs for Quick Approval](https://www.youtube.com/watch?v=d3XO6pc_g_U) — Study documentation clarity, accessibility, and the review process.

## Practice

- Draft a proposal with one explicit unresolved question for reviewers.
- Turn its final decision into a concise ADR with negative consequences included.
- Supersede the record after an original assumption changes.

## Readiness check

Write a proposal someone can evaluate and a record that explains the choice and when to revisit it.

## Related topics

[Alternatives considered](/technical-leadership/project-deep-dives-and-articulation/alternatives-considered/) · [Technical writing](/technical-leadership/project-deep-dives-and-articulation/technical-writing/) · [Documentation and knowledge transfer](/technical-leadership/project-deep-dives-and-articulation/documentation-and-knowledge-transfer/)

[Back to Communicating technical work](/technical-leadership/project-deep-dives-and-articulation/)

_Resources reviewed: December 12, 2026._
