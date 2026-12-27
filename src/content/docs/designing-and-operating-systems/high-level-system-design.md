---
title: "High-level system design"
description: "Produce and defend a practical architecture from requirements, evidence, and explicit tradeoffs."
sidebar:
  order: 1
---

A system design should explain the behavior users need, the data and decisions the system owns, the resources it requires, and what happens when assumptions fail. This track covers **20 topics** for building and defending that explanation.

The goal is transferable reasoning. Start with a simple design that meets current requirements, state its limits, and show how evidence would guide the next change. Each topic includes a definition, checklist, learning links, three practice scenarios, and a readiness check.

## Topic pages

| Topic | Focus | Depth | Priority |
|---|---|---|---|
| [Requirements clarification](/designing-and-operating-systems/high-level-system-design/requirements-clarification/) | Actors, critical journeys, functional scope, exclusions, and success measures | Defend | Core |
| [Quality attributes](/designing-and-operating-systems/high-level-system-design/quality-attributes/) | Quality-attribute scenarios and measurable responses | Defend | Core |
| [Capacity estimation](/designing-and-operating-systems/high-level-system-design/capacity-estimation/) | Units, orders of magnitude, averages, peaks, bursts, and skew | Apply | Core |
| [APIs](/designing-and-operating-systems/high-level-system-design/apis/) | Resource/operation boundaries; HTTP versus RPC versus events | Defend | Core |
| [Data models](/designing-and-operating-systems/high-level-system-design/data-models/) | Entities, identity, relationships, grain, and cardinality | Defend | Core |
| [Architecture decomposition](/designing-and-operating-systems/high-level-system-design/architecture-decomposition/) | Domains, bounded contexts, responsibilities, and cohesion | Defend | Core |
| [Synchronous versus asynchronous workflows](/designing-and-operating-systems/high-level-system-design/synchronous-versus-asynchronous-workflows/) | Immediate completion versus accepted work; latency and freshness needs | Defend | Core |
| [Caching](/designing-and-operating-systems/high-level-system-design/caching/) | Cache location, ownership, key design, and tenant/authorization scope | Defend | Core |
| [Partitioning](/designing-and-operating-systems/high-level-system-design/partitioning/) | Partition key, range/hash/directory schemes, and locality | Defend | Core |
| [Hot spots](/designing-and-operating-systems/high-level-system-design/hot-spots/) | Per-key/tenant/partition distribution; averages versus tail behavior | Apply | Core |
| [Fan-out](/designing-and-operating-systems/high-level-system-design/fan-out/) | Read-time versus write-time fan-out; hybrid approaches | Defend | Core |
| [Queues and streams](/designing-and-operating-systems/high-level-system-design/queues-and-streams/) | Tasks versus events; queues, pub/sub, and retained logs | Defend | Core |
| [Multi-tenancy](/designing-and-operating-systems/high-level-system-design/multi-tenancy/) | Tenant identity, authorization, partition keys, caches, and async propagation | Defend | Core |
| [Geographic distribution](/designing-and-operating-systems/high-level-system-design/geographic-distribution/) | User locality, routing, placement constraints, and regional dependencies | Defend | Role-dependent |
| [Failure analysis](/designing-and-operating-systems/high-level-system-design/failure-analysis/) | Failure modes, effects, blast radius, and critical user journeys | Defend | Core |
| [Cost analysis](/designing-and-operating-systems/high-level-system-design/cost-analysis/) | Workload-derived compute/storage/request/transfer and telemetry costs | Defend | Core |
| [Architecture evolution](/designing-and-operating-systems/high-level-system-design/architecture-evolution/) | Current constraints, growth triggers, and evidence-based decision gates | Defend | Core |
| [Migration planning](/designing-and-operating-systems/high-level-system-design/migration-planning/) | Inventory, consumers, compatibility, authority, and acceptance criteria | Defend | Core |
| [Tradeoff communication](/designing-and-operating-systems/high-level-system-design/tradeoff-communication/) | Problem framing, alternatives, decision criteria, and consequences | Defend | Core |
| [Representative design exercises](/designing-and-operating-systems/high-level-system-design/representative-design-exercises/) | Request-heavy: URL shortening, search, rate limiting, and metadata services | Defend | Core |

Core identifies foundations for this track, not a requirement to deploy every pattern. Geographic distribution needs deeper practice when the workload requires it. The [topic format](/start-here/topic-format/) explains depth and priority.

## Suggested routes

- **Frame the problem:** [Requirements clarification](/designing-and-operating-systems/high-level-system-design/requirements-clarification/) → [Quality attributes](/designing-and-operating-systems/high-level-system-design/quality-attributes/) → [Capacity estimation](/designing-and-operating-systems/high-level-system-design/capacity-estimation/). Keep a list of assumptions, exclusions, and the decisions they affect.
- **Define behavior and authority:** [APIs](/designing-and-operating-systems/high-level-system-design/apis/) → [Data models](/designing-and-operating-systems/high-level-system-design/data-models/) → [Architecture decomposition](/designing-and-operating-systems/high-level-system-design/architecture-decomposition/) → [Synchronous versus asynchronous workflows](/designing-and-operating-systems/high-level-system-design/synchronous-versus-asynchronous-workflows/). Trace one critical user journey across component and transaction boundaries.
- **Scale from access patterns:** [Caching](/designing-and-operating-systems/high-level-system-design/caching/) → [Partitioning](/designing-and-operating-systems/high-level-system-design/partitioning/) → [Hot spots](/designing-and-operating-systems/high-level-system-design/hot-spots/) → [Fan-out](/designing-and-operating-systems/high-level-system-design/fan-out/) → [Queues and streams](/designing-and-operating-systems/high-level-system-design/queues-and-streams/). Measure the limiting resource and preserve the required semantics.
- **Review production constraints:** [Multi-tenancy](/designing-and-operating-systems/high-level-system-design/multi-tenancy/) → [Geographic distribution](/designing-and-operating-systems/high-level-system-design/geographic-distribution/) → [Failure analysis](/designing-and-operating-systems/high-level-system-design/failure-analysis/) → [Cost analysis](/designing-and-operating-systems/high-level-system-design/cost-analysis/). Include security, privacy, dependencies, recovery, and team operating capacity.
- **Change and defend the design:** [Architecture evolution](/designing-and-operating-systems/high-level-system-design/architecture-evolution/) → [Migration planning](/designing-and-operating-systems/high-level-system-design/migration-planning/) → [Tradeoff communication](/designing-and-operating-systems/high-level-system-design/tradeoff-communication/) → [Representative design exercises](/designing-and-operating-systems/high-level-system-design/representative-design-exercises/). Revisit the design when a constraint changes.

These are study sequences, not enforced prerequisites. Use the networking, database, and distributed-systems tracks to fill specific foundational gaps.

## Practice approach

For each exercise, produce a short requirements statement, estimates with units, an API/data sketch, a component diagram, a failure matrix, and a decision record. Explain a normal request, a concurrent change, an overload case, and a recovery.

Then change one constraint: increase a hot tenant, require stricter durability, introduce a regional failure, shorten the latency target, or migrate an existing dataset. Show which decisions change and which remain valid. A new component should have a stated responsibility and an operating owner.

## Learning resources

Resources favor original engineering guidance, research, and official architecture documentation, with selected ByteByteGo videos for visual refreshers. Vendor examples illustrate choices; they are not universal prescriptions. The [resource catalog](/start-here/resource-catalog/) records format, prerequisites, scope, and suggested study time.

## Product Engineer connections

Use the [Product Engineer roadmap](/start-here/tracks/#product-engineer) with these related topics:

- [Problem framing and Jobs to Be Done](/technical-leadership/leadership-and-behavioral/problem-framing-and-jobs-to-be-done/)
- [Minimum viable products and rapid prototyping](/technical-foundations/software-construction-and-lld/mvp-and-rapid-prototyping/)
- [Product economics and unit economics for engineers](/technical-leadership/technical-strategy-and-influence/product-economics-and-unit-economics/)

## Books for deeper study

Choose one broad book and use the others for the decisions you need to practice. These are commercial books; publisher previews, author material, and library access vary.

| Book | Where it helps in this track | Suggested starting point |
|---|---|---|
| [Fundamentals of Software Architecture — Mark Richards and Neal Ford](https://www.oreilly.com/library/view/fundamentals-of-software/9781492043447/) | Quality attributes, architecture styles, boundaries, and decision making | Architecture characteristics and the tradeoffs between styles |
| [Software Architecture: The Hard Parts — Neal Ford, Mark Richards, Pramod Sadalage, and Zhamak Dehghani](https://www.oreilly.com/library/view/software-architecture-the/9781492086888/) | Decomposition, data ownership, distributed workflows, and difficult tradeoffs | Service granularity and distributed data decisions |
| [Designing Data-Intensive Applications](https://dataintensive.net/) | Data models, partitioning, replication, streams, and consistency | Data models first; partitioning and stream processing when those topics arise |
| [Monolith to Microservices — Sam Newman](https://samnewman.io/books/monolith-to-microservices/) | Architecture evolution and safe incremental migration | Decomposition patterns, database change, and coexistence |

## Overarching courses and resources

- **Worked open book chapter:** [Google SRE Workbook: Non-Abstract Large System Design](https://sre.google/workbook/non-abstract-design/) — Work through one quantitative design from requirements to resource estimates, failure domains, and iteration.
- **Open architecture template:** [arc42 documentation](https://docs.arc42.org/) — Use the goals, constraints, quality scenarios, decisions, and risks sections as the structure for a design review.
- **Visual communication guide:** [The C4 model](https://c4model.com/) — Start with context and container diagrams; add component detail only when it clarifies a decision.
- **Pattern reference:** [Enterprise Integration Patterns](https://www.enterpriseintegrationpatterns.com/patterns/messaging/) — Read individual illustrated patterns for messaging, fan-out, correlation, and workflow composition.
- **Architecture review framework:** [AWS Well-Architected Framework](https://docs.aws.amazon.com/wellarchitected/latest/framework/welcome.html) — Use the pillar questions as review prompts, then adapt vendor implementations to your constraints.
- **Video:** [Gregor Hohpe: Thinking Like an Architect](https://www.youtube.com/watch?v=xtxfrxf0mfE) — Select the models, options, and decision-communication segments to practice explaining architecture choices.

## Track readiness

- [ ] Clarify an unfamiliar problem into prioritized, measurable requirements and explicit exclusions.
- [ ] Estimate peak, growth, and failure demand with units, uncertainty, and a validation plan.
- [ ] Define API semantics, authoritative data, invariants, and component ownership.
- [ ] Defend caching, partitioning, fan-out, and messaging from access patterns and failure behavior.
- [ ] Address tenant isolation, privacy, authorization, regional placement, and recovery constraints.
- [ ] Explain the most consequential failures, mitigations, and residual risks.
- [ ] Compare alternatives using quality, cost, operational effort, and reversibility.
- [ ] Plan safe evolution and migration, including concurrent changes and honest rollback limits.
- [ ] Explain the design concisely and revise it coherently when a major assumption changes.

## Connected tracks

[Reliability and production operations](/designing-and-operating-systems/reliability-and-operations/) turns design assumptions into measured service goals, incident procedures, capacity protection, and verified recovery. Continue to [Security, privacy, and trust](/designing-and-operating-systems/security-privacy-and-trust/) and [Delivery, testing, and platform engineering](/designing-and-operating-systems/delivery-testing-and-platform/) for those inventories. [Further reading](/further-reading/) contains papers and engineering case studies.

