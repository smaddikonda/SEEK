---
title: "Search indexes"
description: "A field guide to Search indexes."
sidebar:
  order: 16
---

## Definition

A search index transforms source documents into structures suited to retrieval, often using inverted indexes that map terms to matching documents. Analyzers tokenize and normalize text; mappings decide which fields support full-text search, exact matching, sorting, or aggregation.

A search engine is often a derived view of another source of truth. Refresh behavior, asynchronous ingestion, and failed updates can make search results lag. Relevance ranking is different from exact database equality, and results may change as documents and statistics change. Reindexing, versioned schemas, deletion propagation, and authorization filtering are part of operating the view.

## Why it matters

Search quality and correctness depend on indexing choices and synchronization, not just query syntax.

## What to know

- [ ] Inverted indexes, tokenization, analyzers, stemming, and relevance
- [ ] Text versus keyword fields; mappings, facets, and aggregations
- [ ] Refresh visibility, ingestion lag, source-of-truth ownership, and delete handling
- [ ] Reindexing, aliases, versioned mappings, and rollout
- [ ] Pagination, tenant filters, access control, index size, and query cost

## Depth and priority

**Depth:** Apply. **Priority:** Role-dependent. **Prerequisites:** Indexes; data modeling.

Everyone should explain the model and tradeoffs; take it to the stated depth when your role uses this kind of platform.
## Learn

- **Primary:** [Elasticsearch: Mapping](https://www.elastic.co/docs/manage-data/data-store/mapping) — Study field types, mappings, dynamic behavior, and their query implications; follow linked analysis and indexing guides. <a class="resource-details" href="/start-here/resource-catalog/#db-search-doc" aria-label="Resource details for Elasticsearch: Mapping">Resource details</a>

## Practice

- Index product names as both analyzed text and exact values. Compare phrase, token, sort, and facet behavior.
- Design reindexing without interrupting queries. Include updates that occur during the copy and an alias cutover.
- Inject failed index updates and a source deletion. Reconcile divergence and verify authorization cannot be bypassed through search.

## Readiness check

Explain relevance and freshness separately and design a rebuildable search view with reliable deletion propagation.

## Related topics

[Change-data capture (CDC)](/technical-foundations/databases-and-storage/cdc/) · [Schema evolution](/technical-foundations/databases-and-storage/schema-evolution/) · [SQL versus NoSQL](/technical-foundations/databases-and-storage/sql-versus-nosql/)

[Back to Databases, storage, and data platforms](/technical-foundations/databases-and-storage/)

_Resources reviewed: December 12, 2026._
