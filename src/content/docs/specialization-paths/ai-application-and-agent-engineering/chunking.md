---
title: "Chunking"
description: "Splitting a requirement from its exception can make retrieved evidence misleading."
sidebar:
  order: 7
---

## Definition

Chunking divides source material into retrievable units while preserving meaning and provenance. Boundaries, overlap, and metadata influence both search quality and the evidence that fits in a prompt.

## Why it matters

Splitting a requirement from its exception can make retrieved evidence misleading.

## What to know

- [ ] Fixed, structural, and semantic boundaries
- [ ] Overlap, duplication, and parent context
- [ ] Tables, headings, code, and document IDs
- [ ] Token budgets and retrieval evaluation

## Depth and priority

**Depth:** Implement. **Priority:** Core for this track. **Prerequisites:** API integration and basic software testing.

## Learn

Start with an explanation, then fill checklist gaps. Reading and videos are free; hosted examples may incur charges. Allow roughly 10–20 minutes per selected reading (editorial estimate); use the indicated sections of longer resources.

- **Article:** [Pinecone: Chunking strategies](https://www.pinecone.io/learn/chunking-strategies/) — Compare chunk size, overlap, and document structure.
- **Tutorial:** [Aurelio: Semantic chunking](https://www.aurelio.ai/learn/semantic-chunkers-intro) — Compare semantic boundaries against simpler splitting.
- **Worked article:** [Anthropic: Contextual Retrieval](https://www.anthropic.com/research/contextual-retrieval) — Read contextual chunks, BM25, and reranking; treat benchmarks as workload-specific.
- **Worked lesson:** [Hugging Face: Tokenizers](https://huggingface.co/learn/llm-course/en/chapter2/4) — Compare word, character, and subword tokenization.
- **Explainer:** [Pinecone: Retrieval-augmented generation](https://www.pinecone.io/learn/retrieval-augmented-generation/) — Start with ingestion, retrieval, and generation.
- **Tutorial:** [Sentence Transformers: Retrieve and rerank](https://www.sbert.net/examples/sentence_transformer/applications/retrieve_rerank/README.html) — Follow the bi-encoder and cross-encoder pipeline.
- **YouTube video:** [James Briggs: Semantic chunking for RAG](https://www.youtube.com/watch?v=TcRRfcbsApw) — Watch how chunk boundaries affect retrieval.
- **YouTube video:** [James Briggs: Three semantic chunking methods](https://www.youtube.com/watch?v=7JS0pqXvha8) — Compare splitting strategies and their costs.

## Practice

- Split a policy at fixed lengths and at headings.
- Test a question whose answer spans a boundary.
- Measure recall and duplication while varying overlap.

## Readiness check

Choose a chunking policy from labeled-query results and explain its behavior on tables, exceptions, and cross-section answers.

## Related topics

[Tokens and context](/specialization-paths/ai-application-and-agent-engineering/tokens-and-context/) · [Retrieval-augmented generation (RAG)](/specialization-paths/ai-application-and-agent-engineering/retrieval/) · [Hybrid search](/specialization-paths/ai-application-and-agent-engineering/hybrid-search/) · [Document ingestion and freshness](/specialization-paths/ai-application-and-agent-engineering/document-ingestion-and-freshness/) · [Advanced and agentic RAG](/specialization-paths/ai-application-and-agent-engineering/advanced-and-agentic-rag/)

[Back to AI application and agent engineering](/specialization-paths/ai-application-and-agent-engineering/)

_Resources reviewed: December 12, 2026._
