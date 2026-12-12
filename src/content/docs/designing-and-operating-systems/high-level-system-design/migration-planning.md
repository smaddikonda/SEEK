---
title: "Migration planning"
description: "A field guide to Migration planning."
sidebar:
  order: 18
---

## Definition

Migration planning moves traffic, data, or responsibility from one implementation to another while preserving required behavior. It covers compatibility, source authority, synchronization, cutover, rollback, and retirement. A traffic switch alone is not a complete data migration.

Mixed-version operation and concurrent writes create the difficult cases. Dual writes can diverge unless protected by a protocol, and a rollback can be unsafe once the new system accepts states the old one cannot represent. Backfills, shadow comparisons, canaries, and reconciliation provide evidence for decision gates. The plan ends with removal of obsolete paths and permissions.

## Why it matters

Migration correctness depends on transitions and failure windows rather than only the destination architecture.

## What to know

- [ ] Inventory, consumers, compatibility, authority, and acceptance criteria
- [ ] Snapshot/backfill plus catch-up; concurrent updates and deletes
- [ ] Shadowing, dual reads/writes, reconciliation, and semantic comparisons
- [ ] Canary cutover, routing, rollback limits, and recovery checkpoints
- [ ] Capacity, observability, ownership, decommissioning, and irreversible changes

## Depth and priority

**Depth:** Defend. **Priority:** Core for this track. **Prerequisites:** Schema evolution; architecture boundaries; recovery.

## Learn


Choose resources for your checklist gaps; completing every item is optional. Start with a visual explanation, then use the focused guides and examples. For longer talks or chapters, follow the suggested scope.

- **Video:** [Martin Fowler: Microservices](https://www.youtube.com/watch?v=2yko4TbC8cI) — Watch the component boundaries and operational tradeoffs discussion.
- **Video:** [Martin Kleppmann: Event Sourcing and Stream Processing at Scale](https://www.youtube.com/watch?v=avi-TZI9t2I) — Focus on derived state, streams, and keeping copies synchronized.

- **Short article:** [Martin Fowler: Parallel Change](https://martinfowler.com/bliki/ParallelChange.html) — Follow expand, migrate, and contract for compatible evolution.
- **Tutorial article:** [Martin Fowler: Evolutionary Database Design](https://martinfowler.com/articles/evodb.html) — Focus on migrations, compatible application versions, and automated database change.
- **Short article:** [Martin Fowler: Branch By Abstraction](https://martinfowler.com/bliki/BranchByAbstraction.html) — Use an abstraction boundary for incremental implementation replacement.
- **Open-source tutorial:** [GitHub Scientist](https://github.com/github/scientist) — Read the experiment example for comparing replacement code while returning the control result.

- **Primary:** [Microsoft: Strangler Fig pattern](https://learn.microsoft.com/en-us/azure/architecture/patterns/strangler-fig) — Study incremental replacement, routing, and transition risks; data convergence and rollback need explicit plans. <a class="resource-details" href="/start-here/resource-catalog/#hro-strangler" aria-label="Resource details for Microsoft: Strangler Fig pattern">Resource details</a>
- **Complementary:** [Google SRE Workbook: Canarying Releases](https://sre.google/workbook/canarying-releases/) — Study staged exposure, comparison signals, and release decisions; rollback safety also depends on state and schema compatibility. <a class="resource-details" href="/start-here/resource-catalog/#hro-canary" aria-label="Resource details for Google SRE Workbook: Canarying Releases">Resource details</a>

## Practice

- Move a live dataset using a snapshot and change feed. Define catch-up, authority transfer, and deletion handling.
- Canary a replacement API while comparing outputs without duplicating payments or notifications.
- Write rollback rules for a migration whose new representation supports states the old system cannot store.

## Readiness check

Produce a staged migration with proof of convergence, cutover gates, honest rollback limits, and retirement tasks.

## Related topics

[Architecture evolution](/designing-and-operating-systems/high-level-system-design/architecture-evolution/) · [Data models](/designing-and-operating-systems/high-level-system-design/data-models/) · [Restore testing](/designing-and-operating-systems/reliability-and-operations/restore-testing/)

[Back to High-level system design](/designing-and-operating-systems/high-level-system-design/)

_Resources reviewed: December 12, 2026._

