---
title: "Advanced and agentic RAG"
description: "More retrieval steps only help when they resolve measured failures within cost and latency limits."
sidebar:
  order: 30
---

## Definition

Advanced RAG adds query transformation, routing, hierarchical or graph retrieval, and evidence validation to a basic pipeline. Agentic RAG lets a bounded agent decide whether and how to retrieve additional evidence.

## Why it matters

More retrieval steps only help when they resolve measured failures within cost and latency limits.

## What to know

- [ ] Query rewriting, decomposition, and multi-query retrieval
- [ ] Parent/child retrieval and graph-based local/global search
- [ ] Iterative retrieval, answer checking, and stop conditions
- [ ] Retrieval recall versus answer faithfulness and completeness

## Depth and priority

**Depth:** Implement. **Priority:** Role-dependent. **Prerequisites:** RAG, chunking, hybrid search, and reranking.

## Learn

Free reading and videos; hosted exercises can incur charges. Allow roughly 10–20 minutes per selected reading (editorial estimate). Older videos teach concepts; use compatible current documentation for APIs.

- **Worked guide:** [LangChain: Retrieval](https://docs.langchain.com/oss/python/langchain/retrieval) — Compare two-step, agentic, and hybrid RAG.
- **Worked guide:** [LangGraph: Agentic RAG](https://docs.langchain.com/oss/python/langgraph/agentic-rag) — Follow retrieval decisions and answer validation.
- **Worked notebooks:** [LangChain: RAG from scratch](https://github.com/langchain-ai/rag-from-scratch) — Select notebooks 5–9 for query translation and decomposition.
- **Illustrated guide:** [Microsoft GraphRAG: Query overview](https://microsoft.github.io/graphrag/query/overview/) — Compare local and global graph-based retrieval.
- **Notebook tutorial:** [LlamaIndex: Sub-question query engine](https://docs.llamaindex.ai/en/stable/examples/query_engine/sub_question_query_engine/) — Decompose a multi-document question and retain provenance.
- **Tutorial:** [Ragas: RAG evaluation](https://docs.ragas.io/en/stable/getstarted/rag_eval/) — Separate retrieval quality from grounded answer quality.
- **YouTube video:** [LangChain: Query decomposition](https://www.youtube.com/watch?v=h0OPWlEOank) — Compare sequential and independent subquestions.
- **YouTube video:** [LangChain: RAG routing](https://www.youtube.com/watch?v=pfpIndq7Fi8) — Compare logical and semantic query routing.

## Practice

- Compare two-step RAG with bounded iterative retrieval.
- Decompose a multi-document question and preserve claim-level citations.
- Test an unanswerable query and verify retrieval terminates.

## Readiness check

Show which failure slice improves over basic RAG and report extra calls, unsupported claims, and stopping behavior.

## Related topics

[Retrieval-augmented generation (RAG)](/specialization-paths/ai-application-and-agent-engineering/retrieval/) · [Agentic evaluation](/specialization-paths/ai-application-and-agent-engineering/agentic-evaluation/) · [Hallucination handling](/specialization-paths/ai-application-and-agent-engineering/hallucination-handling/)

[Back to AI application and agent engineering](/specialization-paths/ai-application-and-agent-engineering/)

_Resources reviewed: December 12, 2026._
