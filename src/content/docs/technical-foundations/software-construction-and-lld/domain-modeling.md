---
title: "Domain modeling"
description: "Concepts, resources, and practice for domain modeling."
sidebar:
  order: 2
---

## Definition

Domain modeling expresses the concepts, relationships, rules, and language of a problem area. It makes business behavior explicit instead of allowing persistence tables or framework objects to define every abstraction.

Entities have identity across changes; value objects are distinguished by their values. Model boundaries should protect meaningful rules and reflect the context in which terms are used. A useful model is only as elaborate as the behavior it helps explain or enforce.

## Why it matters

Keeping business rules coherent and making discussions with domain experts more precise.

## What to know

- [ ] Shared vocabulary and context boundaries
- [ ] Entities, identity, and value objects
- [ ] Relationships, lifecycle, and business rules
- [ ] Consistency boundaries and aggregate responsibilities
- [ ] Domain behavior versus transport and persistence representations

## Depth and priority

**Depth:** Apply. **Priority:** Core for this track. **Prerequisites:** Requirements decomposition.

Apply the concept in a language you use. Language-specific references illustrate a model; verify the guarantees of your actual runtime and version.

## Learn

- **Primary:** [Martin Fowler: Domain Model](https://martinfowler.com/eaaCatalog/domainModel.html) — Connect business behavior with domain concepts. <a class="resource-details" href="/start-here/resource-catalog/#domain-fowler" aria-label="Resource details for Martin Fowler: Domain Model">Resource details</a>

## Practice

- Model an order using identity, money, line items, and allowed lifecycle changes.
- Identify a term that means different things to two teams and define separate contexts.
- Move one business rule out of a controller or database-shaped object and justify its new home.

## Readiness check

Explain the model through business scenarios and show where its rules are enforced.

## Related topics

[Invariants](/technical-foundations/software-construction-and-lld/invariants/) · [Encapsulation](/technical-foundations/software-construction-and-lld/encapsulation/) · [State machines](/technical-foundations/software-construction-and-lld/state-machines/)

[Back to Software construction and low-level design](/technical-foundations/software-construction-and-lld/)

_Resources reviewed: December 12, 2026._
