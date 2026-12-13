---
title: "Hybrid search"
description: "Exact identifiers and paraphrases often need different retrieval signals."
sidebar:
  order: 8
---

## Definition

Hybrid search combines lexical and semantic retrieval. Each channel contributes complementary candidates; fusion must account for incompatible scores, duplicates, filters, and the queries each channel handles well.

## Why it matters

Exact identifiers and paraphrases often need different retrieval signals.

## What to know

- [ ] BM25 versus dense vector search
- [ ] Rank fusion versus score normalization
- [ ] Candidate sizes, deduplication, and filters
- [ ] Per-query evaluation and tuning

## Depth and priority

**Depth:** Implement. **Priority:** Core for this track. **Prerequisites:** API integration and basic software testing.

## Learn

Start with an explanation, then fill checklist gaps. Reading and videos are free; hosted examples may incur charges. Allow roughly 10–20 minutes per selected reading (editorial estimate); use the indicated sections of longer resources.

- **Selected documentation:** [Pinecone: Hybrid search](https://docs.pinecone.io/guides/search/hybrid-search) — Read dense/sparse combination and score handling.
- **Article:** [Elastic: Practical BM25, part 2](https://www.elastic.co/blog/practical-bm25-part-2-the-bm25-algorithm-and-its-variables) — Read term frequency, document length, and IDF.
- **Worked documentation:** [Elastic: Reciprocal rank fusion](https://www.elastic.co/docs/reference/elasticsearch/rest-apis/reciprocal-rank-fusion) — Follow the rank-fusion example.
- **Tutorial:** [Sentence Transformers: Sparse encoder usage](https://www.sbert.net/docs/sparse_encoder/usage/usage.html) — Compare sparse representations and similarity.
- **Tutorial:** [Sentence Transformers: Semantic search](https://www.sbert.net/examples/sentence_transformer/applications/semantic-search/README.html) — Read asymmetric search and query/document encoding.
- **Worked article:** [Anthropic: Contextual Retrieval](https://www.anthropic.com/research/contextual-retrieval) — Read contextual chunks, BM25, and reranking; treat benchmarks as workload-specific.
- **YouTube video:** [James Briggs: Hybrid search](https://www.youtube.com/watch?v=0cKtkaR883c) — Compare lexical and vector matches.
- **YouTube video:** [James Briggs: RAG but better, rerankers](https://www.youtube.com/watch?v=Uh9bYiVrW_s) — Watch candidate retrieval followed by cross-encoder scoring.

## Practice

- Compare lexical, vector, and hybrid retrieval on product identifiers.
- Implement reciprocal rank fusion over two ranked lists.
- Tune candidate counts on held-out queries.

## Readiness check

Show which query slices improve with hybrid search and account for fusion latency and access-control filtering.

## Related topics

[Embeddings](/specialization-paths/ai-application-and-agent-engineering/embeddings/) · [Retrieval-augmented generation (RAG)](/specialization-paths/ai-application-and-agent-engineering/retrieval/) · [Reranking](/specialization-paths/ai-application-and-agent-engineering/reranking/) · [Vector indexing and search](/specialization-paths/ai-application-and-agent-engineering/vector-indexing-and-search/) · [Advanced and agentic RAG](/specialization-paths/ai-application-and-agent-engineering/advanced-and-agentic-rag/)

[Back to AI application and agent engineering](/specialization-paths/ai-application-and-agent-engineering/)

_Resources reviewed: December 12, 2026._
