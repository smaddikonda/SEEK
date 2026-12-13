---
title: "Document ingestion and freshness"
description: "A stale or incorrectly parsed corpus can produce confidently wrong answers even with good retrieval."
sidebar:
  order: 28
---

## Definition

Document ingestion converts changing source material into searchable representations while preserving identity, structure, permissions, and provenance. Freshness includes processing updates and deletions, not merely periodically adding new vectors.

## Why it matters

A stale or incorrectly parsed corpus can produce confidently wrong answers even with good retrieval.

## What to know

- [ ] Parsing, OCR, tables, and structural metadata
- [ ] Stable IDs, content hashes, deduplication, and lineage
- [ ] Incremental updates, tombstones, and reindexing
- [ ] Permission synchronization and extraction-quality tests

## Depth and priority

**Depth:** Implement. **Priority:** Core. **Prerequisites:** Model fundamentals and API integration.

## Learn

Free reading and videos; hosted exercises can incur charges. Allow roughly 10–20 minutes per selected reading (editorial estimate). Older videos teach concepts; use compatible current documentation for APIs.

- **Code tutorial:** [Docling: Simple conversion](https://docling-project.github.io/docling/_generated/examples/minimal/) — Convert a document and inspect its structured representation.
- **Worked guide:** [Unstructured: Partitioning](https://docs.unstructured.io/open-source/core-functionality/partitioning) — Select PDF, table, and image extraction behavior.
- **Worked guide:** [LlamaIndex: Ingestion pipeline](https://docs.llamaindex.ai/en/stable/module_guides/loading/ingestion_pipeline/) — Read transforms, caching, and document management.
- **Worked guide:** [Pinecone: Delete records](https://docs.pinecone.io/guides/manage-data/delete-data) — Compare removal by ID, filter, and namespace.
- **Worked guide:** [Pinecone: Metadata filtering](https://docs.pinecone.io/guides/search/filter-by-metadata) — Apply access and source restrictions during retrieval.
- **Article:** [Pinecone: Chunking strategies](https://www.pinecone.io/learn/chunking-strategies/) — Compare chunk size, overlap, and document structure.
- **YouTube video:** [LangChain: RAG indexing](https://www.youtube.com/watch?v=bjb_EMsTDKI) — Watch document loading, splitting, and embedding.
- **YouTube video:** [James Briggs: Semantic chunking for RAG](https://www.youtube.com/watch?v=TcRRfcbsApw) — Watch how chunk boundaries affect retrieval.

## Practice

- Ingest a PDF table and verify values against the original.
- Change a source document and replace obsolete chunks.
- Delete a source and verify retrieval, caches, and citations reflect removal.

## Readiness check

Trace a source revision through parsing and indexing, then prove old or unauthorized evidence is no longer supplied to generation.

## Related topics

[Retrieval-augmented generation (RAG)](/specialization-paths/ai-application-and-agent-engineering/retrieval/) · [Chunking](/specialization-paths/ai-application-and-agent-engineering/chunking/) · [Vector indexing and search](/specialization-paths/ai-application-and-agent-engineering/vector-indexing-and-search/)

[Back to AI application and agent engineering](/specialization-paths/ai-application-and-agent-engineering/)

_Resources reviewed: December 12, 2026._
