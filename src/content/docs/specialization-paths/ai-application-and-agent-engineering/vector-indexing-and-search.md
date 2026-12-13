---
title: "Vector indexing and search"
description: "An embedding model alone does not provide a reliable, permission-aware search service."
sidebar:
  order: 29
---

## Definition

Vector indexing organizes embeddings for exact or approximate similarity search. Index structure, distance metric, filtering, and update policy jointly determine recall, latency, memory use, and operational cost.

## Why it matters

An embedding model alone does not provide a reliable, permission-aware search service.

## What to know

- [ ] Exact search versus ANN; HNSW and inverted indexes
- [ ] Recall/latency tradeoffs and index parameters
- [ ] Metadata filters, tenant isolation, and filtered recall
- [ ] Updates, deletes, quantization, and index rebuilds

## Depth and priority

**Depth:** Implement. **Priority:** Role-dependent. **Prerequisites:** Model fundamentals and API integration.

## Learn

Free reading and videos; hosted exercises can incur charges. Allow roughly 10–20 minutes per selected reading (editorial estimate). Older videos teach concepts; use compatible current documentation for APIs.

- **Worked tutorial:** [Faiss: Getting started](https://github.com/facebookresearch/faiss/wiki/Getting-started) — Build an exact-search baseline and inspect distances.
- **Illustrated tutorial:** [Pinecone: HNSW explained](https://www.pinecone.io/learn/series/faiss/hnsw/) — Read graph construction, recall, and search parameters.
- **Code tutorial:** [pgvector: Indexing and filtering](https://github.com/pgvector/pgvector#hnsw) — Select approximate indexes and filtering tradeoffs.
- **Worked guide:** [Qdrant: Indexing](https://qdrant.tech/documentation/concepts/indexing/) — Compare vector and payload indexes.
- **Worked guide:** [Qdrant: Filtering](https://qdrant.tech/documentation/concepts/filtering/) — Read payload filters and nested conditions.
- **Tutorial:** [Sentence Transformers: Semantic search](https://www.sbert.net/examples/sentence_transformer/applications/semantic-search/README.html) — Read asymmetric search and query/document encoding.
- **YouTube video:** [LangChain: RAG indexing](https://www.youtube.com/watch?v=bjb_EMsTDKI) — Watch document loading, splitting, and embedding.
- **YouTube tutorial:** [James Briggs: HNSW explained and implemented](https://www.youtube.com/watch?v=QvKMwLjdK-s) — Follow index construction and recall/latency tuning.

## Practice

- Build an exact-search baseline for a small corpus.
- Compare ANN recall and latency under selective filters.
- Rebuild with a new embedding model and switch traffic atomically.

## Readiness check

Choose an index using measured recall and latency under realistic filtering, updates, and memory limits.

## Related topics

[Embeddings](/specialization-paths/ai-application-and-agent-engineering/embeddings/) · [Hybrid search](/specialization-paths/ai-application-and-agent-engineering/hybrid-search/) · [Document ingestion and freshness](/specialization-paths/ai-application-and-agent-engineering/document-ingestion-and-freshness/)

[Back to AI application and agent engineering](/specialization-paths/ai-application-and-agent-engineering/)

_Resources reviewed: December 12, 2026._
