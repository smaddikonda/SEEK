---
title: "Reversible and irreversible decisions"
description: "Matching decision speed and scrutiny to the real cost of changing course."
sidebar:
  order: 8
---

## Definition

Reversibility is the practical ability to change a decision after learning more. It depends on data, interfaces, contracts, operations, and people as well as code. Assess the cost and harm of reversal, then adjust investigation, safeguards, and approval accordingly. Some decisions become less reversible as adoption grows.

## Why it matters

Assuming that a rollback makes a choice harmless can hide permanent data or customer consequences.

## What to know

- [ ] Switching cost, lock-in, and changing reversibility
- [ ] Blast radius and irreversible customer or data effects
- [ ] Experiments, compatibility, and option-preserving design
- [ ] Decision deadlines, review triggers, and recovery limits

## Depth and priority

**Depth:** Defend. **Priority:** Core for this track. **Prerequisites:** Risk assessment, deployment, and interface compatibility.

## Learn

Start with one explanation, then fill specific checklist gaps. These free resources offer alternative formats; read only the named sections of longer works.

- **Article:** [Michael Nygard: Documenting Architecture Decisions](https://cognitect.com/blog/2011/11/15/documenting-architecture-decisions) — Use the short context, decision, status, and consequences format.
- **Article:** [Martin Fowler: Yagni](https://martinfowler.com/bliki/Yagni.html) — Examine speculative capability, carrying cost, and preserving changeability.
- **Short article:** [Danilo Sato: Parallel Change](https://martinfowler.com/bliki/ParallelChange.html) — Use expand, migrate, and contract phases for compatible interface changes.
- **Workshop:** [Atlassian: Trade-offs](https://www.atlassian.com/team-playbook/plays/trade-offs) — Negotiate which constraints can move and which must hold.
- **Article:** [Lara Hogan: How to make hard decisions: even/over statements](https://larahogan.me/blog/even-over-statements/) — Make the preference behind a difficult tradeoff explicit.
- **Selected article:** [Andrew Harmel-Law: Scaling the Practice of Architecture, Conversationally](https://martinfowler.com/articles/scaling-architecture-conversationally.html) — Read the advice process and supporting decision-record mechanisms.
- **YouTube talk, selected sections:** [Gregor Hohpe: Thinking Like an Architect](https://www.youtube.com/watch?v=xtxfrxf0mfE) — Focus on connecting organizational levels and reasoning about architecture options.
- **YouTube interview:** [Annie Duke on How to Decide](https://www.youtube.com/watch?v=C1LK8YcBMw0) — Focus on decision quality, uncertainty, and learning from outcomes.

## Practice

- Classify a library choice, public API commitment, and destructive data migration.
- Design a pilot that limits exposure before committing to a vendor.
- Explain when a deployment rollback cannot reverse the business effect.

## Readiness check

Justify a decision’s scrutiny and speed using concrete reversal costs, harm limits, and recovery evidence.

## Related topics

[Decision records](/technical-leadership/technical-strategy-and-influence/decision-records/) · [Migration strategy](/technical-leadership/technical-strategy-and-influence/migration-strategy/) · [Investment prioritization](/technical-leadership/technical-strategy-and-influence/investment-prioritization/)

[Back to Technical strategy and organizational influence](/technical-leadership/technical-strategy-and-influence/)

_Resources reviewed: December 12, 2026._
