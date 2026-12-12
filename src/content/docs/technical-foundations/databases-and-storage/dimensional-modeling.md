---
title: "Fact tables, dimensions, and slowly changing dimensions"
description: "A field guide to Fact tables, dimensions, and slowly changing dimensions."
sidebar:
  order: 26
---

## Definition

Dimensional modeling structures analytical data around measurable business events and descriptive context. A fact table has a declared grain, such as one order line; dimension tables describe entities such as customers or products. A star schema joins facts to dimensions through keys.

Measures differ in whether they can be summed across dimensions and time. Slowly changing dimensions define how descriptive changes are represented: overwriting current values or retaining historical versions are common choices. Historical reporting requires joining a fact to the appropriate dimension version. Mixing grains or duplicating dimension matches can silently corrupt totals.

## Why it matters

A clear grain and history policy prevent persuasive dashboards from presenting incorrect business results.

## What to know

- [ ] Fact grain; transaction, periodic snapshot, and accumulating snapshot facts
- [ ] Dimension keys, conformed dimensions, degenerate dimensions, and star schemas
- [ ] Additive/semi-additive/non-additive measures; distinct counts and ratios
- [ ] SCD Type 1 versus Type 2; effective ranges and surrogate keys
- [ ] Late facts/dimensions, unknown members, bridge tables, and join fan-out

## Depth and priority

**Depth:** Implement. **Priority:** Core for this track. **Prerequisites:** Relational modeling; joins and aggregation.


## Learn

- **Primary:** [Kimball Group: Dimensional Modeling Techniques](https://www.kimballgroup.com/data-warehouse-business-intelligence-resources/kimball-techniques/dimensional-modeling-techniques/) — Select grain, fact-table types, dimensions, additive facts, and slowly changing dimension techniques; work through a single business process. <a class="resource-details" href="/start-here/resource-catalog/#db-dimensional-doc" aria-label="Resource details for Kimball Group: Dimensional Modeling Techniques">Resource details</a>

## Practice

- Build an order-line fact with customer and product dimensions. Document grain, keys, and additive measures.
- Implement Type 2 customer history and join purchases to the correct historical segment. Prevent overlapping effective intervals.
- Calculate inventory balances, conversion rates, and distinct customers across months. Explain which measures cannot simply be summed.

## Readiness check

Defend a star schema's grain and history model and verify aggregates against the source with late and corrected data.

## Related topics

[Data warehouses](/technical-foundations/databases-and-storage/data-warehouses/) · [Joins and window functions](/technical-foundations/databases-and-storage/joins-and-window-functions/) · [Data quality, validation, and reconciliation](/technical-foundations/databases-and-storage/data-quality/)

[Back to Databases, storage, and data platforms](/technical-foundations/databases-and-storage/)

_Resources reviewed: December 12, 2026._
