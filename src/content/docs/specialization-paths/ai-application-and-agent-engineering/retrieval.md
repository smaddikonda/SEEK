---
title: "Retrieval-augmented generation (RAG)"
description: "An answer cannot reliably use a fact the retrieval pipeline never supplies."
sidebar:
  order: 6
---

## Definition

Retrieval-augmented generation (RAG) combines external evidence retrieval with model generation. Ingestion, indexing, filtering, ranking, context assembly, and source attribution form an end-to-end pipeline. A basic two-step pipeline retrieves before generation; agentic variants choose additional retrieval steps dynamically.

## Why it matters

An answer cannot reliably use a fact the retrieval pipeline never supplies.

## What to know

- [ ] Ingestion, freshness, and document identity
- [ ] Query/document encoding and candidate generation
- [ ] Authorization filters before evidence exposure
- [ ] Retrieval recall, answer faithfulness, citations, and no-answer behavior

## Depth and priority

**Depth:** Implement. **Priority:** Core for this track. **Prerequisites:** API integration and basic software testing.

## Learn

Start with an explanation, then fill checklist gaps. Reading and videos are free; hosted examples may incur charges. Allow roughly 10–20 minutes per selected reading (editorial estimate); use the indicated sections of longer resources.

- **Explainer:** [Pinecone: Retrieval-augmented generation](https://www.pinecone.io/learn/retrieval-augmented-generation/) — Start with ingestion, retrieval, and generation.
- **Tutorial:** [Sentence Transformers: Semantic search](https://www.sbert.net/examples/sentence_transformer/applications/semantic-search/README.html) — Read asymmetric search and query/document encoding.
- **Tutorial:** [Sentence Transformers: Retrieve and rerank](https://www.sbert.net/examples/sentence_transformer/applications/retrieve_rerank/README.html) — Follow the bi-encoder and cross-encoder pipeline.
- **Worked article:** [Anthropic: Contextual Retrieval](https://www.anthropic.com/research/contextual-retrieval) — Read contextual chunks, BM25, and reranking; treat benchmarks as workload-specific.
- **Article:** [Pinecone: Chunking strategies](https://www.pinecone.io/learn/chunking-strategies/) — Compare chunk size, overlap, and document structure.
- **Selected guide:** [OpenAI: Evaluation best practices](https://developers.openai.com/api/docs/guides/evaluation-best-practices) — Select dataset design and continuous evaluation.
- **YouTube lesson:** [LangChain: RAG overview](https://www.youtube.com/watch?v=wd7TZ4w1mSw) — Trace indexing, retrieval, and generation together.
- **YouTube lesson:** [LangChain: RAG indexing](https://www.youtube.com/watch?v=bjb_EMsTDKI) — Follow document loading, splitting, and embedding.

## Practice

- Build a small document search and preserve source IDs.
- Test exact identifiers alongside paraphrased questions.
- Remove access to a document and verify it cannot reach the prompt.

## Readiness check

Diagnose an unsupported answer by separating ingestion, retrieval, context assembly, and generation failures.

## Related topics

[Chunking](/specialization-paths/ai-application-and-agent-engineering/chunking/) · [Reranking](/specialization-paths/ai-application-and-agent-engineering/reranking/) · [Permissions](/specialization-paths/ai-application-and-agent-engineering/permissions/) · [Advanced and agentic RAG](/specialization-paths/ai-application-and-agent-engineering/advanced-and-agentic-rag/) · [Document ingestion and freshness](/specialization-paths/ai-application-and-agent-engineering/document-ingestion-and-freshness/)

[Back to AI application and agent engineering](/specialization-paths/ai-application-and-agent-engineering/)

_Resources reviewed: December 12, 2026._
