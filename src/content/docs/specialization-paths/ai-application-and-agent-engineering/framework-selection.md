---
title: "Agent framework selection"
description: "A feature matrix is useful only when backed by a workload and failure tests."
sidebar:
  order: 41
---

## Definition

Framework selection compares the control, integration, state, testing, and operational guarantees needed by an application. A protocol, agent SDK, evaluation platform, and runtime occupy different architectural layers and can be combined.

## Why it matters

A feature matrix is useful only when backed by a workload and failure tests.

## What to know

- [ ] Direct SDK calls versus an orchestration framework
- [ ] Strands, CrewAI, LangChain/LangGraph, ADK, and Pydantic AI
- [ ] Protocols versus observability platforms and managed runtimes
- [ ] State portability, provider coupling, upgrades, and escape hatches

## Depth and priority

**Depth:** Defend. **Priority:** Role-dependent. **Prerequisites:** Model fundamentals and API integration.

## Learn

Free reading and videos; hosted exercises can incur charges. Allow roughly 10–20 minutes per selected reading (editorial estimate). Older videos teach concepts; use compatible current documentation for APIs.

- **Illustrated article:** [Anthropic: Building effective agents](https://www.anthropic.com/research/building-effective-agents) — Compare workflows, routing, and autonomous loops.
- **Worked guide:** [Strands: Get started](https://strandsagents.com/latest/documentation/docs/user-guide/quickstart/) — Run a small agent with one custom tool.
- **Worked guide:** [CrewAI: Quickstart](https://docs.crewai.com/en/quickstart) — Follow a Flow-first example with a contained crew.
- **Worked guide:** [LangChain: Quickstart](https://docs.langchain.com/oss/python/langchain/quickstart) — Build an agent with one model and one tool.
- **Worked guide:** [Google ADK: Get started](https://google.github.io/adk-docs/get-started/) — Compare its agent, tool, and runner abstractions.
- **Worked guide:** [Pydantic AI: Agents](https://ai.pydantic.dev/agents/) — Compare typed dependencies, results, and tool validation.
- **YouTube video:** [AWS: Introducing Strands Agents](https://www.youtube.com/watch?v=Q3NreEAdKMc) — Watch the model/tool loop and MCP integration example.
- **YouTube video:** [LangChain: Building LangChain and LangGraph 1.0](https://www.youtube.com/watch?v=r5Z_gYZb4Ns) — Select the SDK versus orchestration design discussion.

## Practice

- Implement a small task in two candidate frameworks.
- Compare recovery, tracing, tool validation, and total complexity.
- Document a migration path and version-specific limitations.

## Readiness check

Recommend a stack using measured workload evidence and a clear separation of protocol, orchestration, evaluation, and hosting responsibilities.

## Related topics

[Strands Agents](/specialization-paths/ai-application-and-agent-engineering/strands-agents/) · [CrewAI](/specialization-paths/ai-application-and-agent-engineering/crewai/) · [LangChain and LangGraph](/specialization-paths/ai-application-and-agent-engineering/langchain-and-langgraph/)

[Back to AI application and agent engineering](/specialization-paths/ai-application-and-agent-engineering/)

_Resources reviewed: December 12, 2026._
