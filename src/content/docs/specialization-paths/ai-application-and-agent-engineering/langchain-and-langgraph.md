---
title: "LangChain and LangGraph"
description: "Framework selection should match control-flow and recovery needs rather than a library’s popularity."
sidebar:
  order: 39
---

## Definition

LangChain supplies higher-level agent building blocks and integrations. LangGraph supplies stateful orchestration primitives such as graph transitions, checkpoints, and interrupts. Their relationship and APIs depend on the installed versions.

## Why it matters

Framework selection should match control-flow and recovery needs rather than a library’s popularity.

## What to know

- [ ] Agent abstractions versus explicit graph orchestration
- [ ] Typed state, reducers, nodes, and conditional edges
- [ ] Threads, checkpoints, interrupts, and replay
- [ ] Tool middleware, retrieval, testing, and upgrade compatibility

## Depth and priority

**Depth:** Implement. **Priority:** Role-dependent. **Prerequisites:** Model fundamentals and API integration.

## Learn

Free reading and videos; hosted exercises can incur charges. Allow roughly 10–20 minutes per selected reading (editorial estimate). Older videos teach concepts; use compatible current documentation for APIs.

- **Worked guide:** [LangChain: Quickstart](https://docs.langchain.com/oss/python/langchain/quickstart) — Build an agent with one model and one tool.
- **Worked guide:** [LangChain: Agents](https://docs.langchain.com/oss/python/langchain/agents) — Read tool execution, model selection, and middleware.
- **Worked guide:** [LangGraph: Graph API](https://docs.langchain.com/oss/python/langgraph/graph-api) — Read state, nodes, edges, and reducers.
- **Worked guide:** [LangGraph: Persistence](https://docs.langchain.com/oss/python/langgraph/persistence) — Trace checkpoints, threads, and replay.
- **Worked guide:** [LangGraph: Interrupts](https://docs.langchain.com/oss/python/langgraph/interrupts) — Pause and resume an action after review.
- **Worked guide:** [LangChain: Retrieval](https://docs.langchain.com/oss/python/langchain/retrieval) — Compare two-step, agentic, and hybrid RAG.
- **YouTube video:** [LangChain: LangGraph introduction](https://www.youtube.com/watch?v=5h-JBkySK34) — Watch stateful graph control; use current docs for APIs.
- **YouTube video:** [LangChain: Building LangChain and LangGraph 1.0](https://www.youtube.com/watch?v=r5Z_gYZb4Ns) — Select the SDK versus orchestration design discussion.

## Practice

- Build the same two-step task with an agent and an explicit graph.
- Pause a tool action with an interrupt and resume safely.
- Test concurrent state updates and reducer behavior.

## Readiness check

Explain the abstraction boundary and demonstrate a version-pinned workflow with checkpoints, review, and deterministic failure recovery.

## Related topics

[Workflow orchestration](/specialization-paths/ai-application-and-agent-engineering/workflow-orchestration/) · [Advanced and agentic RAG](/specialization-paths/ai-application-and-agent-engineering/advanced-and-agentic-rag/) · [Agent framework selection](/specialization-paths/ai-application-and-agent-engineering/framework-selection/)

[Back to AI application and agent engineering](/specialization-paths/ai-application-and-agent-engineering/)

_Resources reviewed: December 12, 2026._
