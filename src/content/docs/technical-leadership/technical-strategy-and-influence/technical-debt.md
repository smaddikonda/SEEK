---
title: "Technical debt"
description: "Understanding and managing the future cost created by design limitations."
sidebar:
  order: 7
---

## What it is

Technical debt describes design or implementation limitations that make later changes more costly or risky. It may arise from deliberate tradeoffs or from learning that reveals an earlier model was inadequate. Manage it through specific evidence of carrying cost, proportionate repayment, and practices that prevent recurring problems.

## Why it matters

Treating every disliked implementation as debt obscures which changes actually improve delivery and reliability.

## What to know

- [ ] Deliberate and discovered debt versus missing features
- [ ] Interest as recurring effort, incidents, or blocked change
- [ ] Incremental repayment, refactoring, and migration
- [ ] Business consequences, ownership, and verified improvement

## Depth and priority

**Depth:** Defend. **Priority:** Core for this track. **Prerequisites:** Code maintainability and the cost of change.

## Learn

Start with the highlighted pick, then use the other resources to close specific gaps in **What to know**. You do not need to finish them all.
- **Start with this · Short article:** [Martin Fowler: Technical Debt](https://martinfowler.com/bliki/TechnicalDebt.html) — Identify the ongoing cost of a design problem and incremental repayment.
- **Short article:** [Martin Fowler: Technical Debt Quadrant](https://martinfowler.com/bliki/TechnicalDebtQuadrant.html) — Separate deliberate choices from newly discovered design limitations.
- **Short article:** [Martin Fowler: Design Stamina Hypothesis](https://martinfowler.com/bliki/DesignStaminaHypothesis.html) — Relate internal quality investment to the future cost of changes.
- **Selected essay:** [Will Larson: Manage technical quality](https://staffeng.com/guides/manage-technical-quality/) — Read the sections on quality initiatives and organizational practice.
- **Article:** [Will Larson: Migrations: the sole scalable fix to tech debt](https://lethain.com/migrations/) — Study de-risking, enablement, and finishing a multi-team migration.
- **Article:** [Martin Fowler: Yagni](https://martinfowler.com/bliki/Yagni.html) — Examine speculative capability, carrying cost, and preserving changeability.
- **YouTube explanation:** [Ward Cunningham: Debt Metaphor](https://www.youtube.com/watch?v=pqeJFYwnkjE) — Hear the metaphor’s origin and how learning motivates refactoring.
- **YouTube lesson:** [Dave Farley: Types Of Technical Debt & How To Manage Them](https://www.youtube.com/watch?v=-WUEBSVvLiI) — Distinguish debt types and practices that keep repayment manageable.

## Practice

- Document one concrete debt item with evidence of its recurring cost.
- Compare incremental refactoring with replacement for a high-change subsystem.
- Propose a repayment slice and a measure of reduced friction.

## Readiness check

Explain a specific debt’s mechanism, consequences, repayment options, and why action is justified now or later.

## Related topics

- [Product economics and unit economics for engineers](/technical-leadership/technical-strategy-and-influence/product-economics-and-unit-economics/)
- [Minimum viable products and rapid prototyping](/technical-foundations/software-construction-and-lld/mvp-and-rapid-prototyping/)
- [Investment prioritization](/technical-leadership/technical-strategy-and-influence/investment-prioritization/)
- [Migration strategy](/technical-leadership/technical-strategy-and-influence/migration-strategy/)
- [Measuring impact](/technical-leadership/technical-strategy-and-influence/measuring-impact/)

[Back to Technical strategy and organizational influence](/technical-leadership/technical-strategy-and-influence/)
