---
title: "Migration strategy"
description: "Moving systems and teams safely to a new approach and retiring the old one."
sidebar:
  order: 5
---

## Definition

Migration strategy plans how to move behavior, data, and users from an existing system to a target while preserving service. It covers transition states, compatibility, sequencing, verification, operational ownership, and completion. A migration is unfinished while the old path still carries unaccounted dependencies or obligations.

## Why it matters

The coexistence period often introduces more risk and coordination cost than the target design itself.

## What to know

- [ ] Outcomes, inventory, and stakeholder ownership
- [ ] Incremental seams, compatibility, and data reconciliation
- [ ] Rollout cohorts, validation, rollback, and forward recovery
- [ ] Adoption tracking, decommissioning, and completion criteria

## Depth and priority

**Depth:** Defend. **Priority:** Core for this track. **Prerequisites:** Compatibility, data consistency, and safe deployment concepts.

## Learn

Start with one explanation, then fill specific checklist gaps. These free resources offer alternative formats; read only the named sections of longer works.

- **Article:** [Will Larson: Migrations: the sole scalable fix to tech debt](https://lethain.com/migrations/) — Study de-risking, enablement, and finishing a multi-team migration.
- **Short article:** [Martin Fowler: Strangler Fig](https://martinfowler.com/bliki/StranglerFigApplication.html) — Replace capabilities incrementally while the existing system continues serving users.
- **Short article:** [Martin Fowler: Branch By Abstraction](https://martinfowler.com/bliki/BranchByAbstraction.html) — Introduce a seam that allows old and new implementations to coexist.
- **Short article:** [Danilo Sato: Parallel Change](https://martinfowler.com/bliki/ParallelChange.html) — Use expand, migrate, and contract phases for compatible interface changes.
- **Selected case study:** [Ian Cartwright, Rob Horn, and James Lewis: Patterns of Legacy Displacement](https://martinfowler.com/articles/patterns-legacy-displacement/) — Read the outcomes section and integration-middleware replacement example.
- **Open book excerpt:** [Software Engineering at Google: Large-Scale Changes](https://abseil.io/resources/swe-book/html/ch22.html) — Read the change process and who handles migrations; Google-specific examples.
- **YouTube talk, selected sections:** [Sam Newman: Monolith Decomposition Patterns](https://www.youtube.com/watch?v=64w1zbpHGTg) — Study migration seams, data ownership, and incremental replacement patterns.
- **YouTube case study:** [Will Larson: Paying Technical Debt at Scale — Migrations at Stripe](https://www.youtube.com/watch?v=OFjvJmS_uDo) — Study de-risking, enabling adopters, and completing cross-team migrations.

## Practice

- Plan a phased migration of a shared API used by ten teams.
- Define validation and recovery when old and new data models diverge.
- Identify the final consumers and evidence needed to decommission the old service.

## Readiness check

Defend a staged plan including transition risks, customer protection, recovery limits, and a verified end state.

## Related topics

[Adoption strategy](/technical-leadership/technical-strategy-and-influence/adoption-strategy/) · [Cross-team dependencies](/technical-leadership/technical-strategy-and-influence/cross-team-dependencies/) · [Reversible and irreversible decisions](/technical-leadership/technical-strategy-and-influence/reversible-and-irreversible-decisions/)

[Back to Technical strategy and organizational influence](/technical-leadership/technical-strategy-and-influence/)

_Resources reviewed: December 12, 2026._
