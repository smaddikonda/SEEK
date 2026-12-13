---
title: "Workflow orchestration"
description: "Retries and partial failures must preserve the intended business process."
sidebar:
  order: 11
---

## Definition

Workflow orchestration coordinates model calls, tools, and deterministic steps. Explicit control flow can be easier to inspect and recover than allowing a model to choose every transition.

## Why it matters

Retries and partial failures must preserve the intended business process.

## What to know

- [ ] Chains, routing, ReAct loops, plan/execute, and framework control boundaries
- [ ] Persistent checkpoints and replay
- [ ] Timeouts, retries, and idempotent side effects
- [ ] Cancellation, compensation, and failure states

## Depth and priority

**Depth:** Implement. **Priority:** Core for this track. **Prerequisites:** API integration and basic software testing.

## Learn

Start with an explanation, then fill checklist gaps. Reading and videos are free; hosted examples may incur charges. Allow roughly 10–20 minutes per selected reading (editorial estimate); use the indicated sections of longer resources.

- **Illustrated article:** [Anthropic: Building effective agents](https://www.anthropic.com/research/building-effective-agents) — Compare workflows, routing, and autonomous loops.
- **Tutorial:** [LangGraph: Workflows and agents](https://docs.langchain.com/oss/python/langgraph/workflows-agents) — Select routing, parallelization, and evaluator workflows.
- **Worked guide:** [LangGraph: Persistence and durable execution](https://docs.langchain.com/oss/python/langgraph/persistence) — Read replay, persistence, and side-effect boundaries.
- **Tutorial:** [LangGraph: Interrupts](https://docs.langchain.com/oss/python/langgraph/interrupts) — Implement pause, review, and resume.
- **Article:** [Anthropic: Writing tools for agents](https://www.anthropic.com/research/writing-tools-for-agents) — Read tool descriptions, responses, and evaluation.
- **Article:** [Anthropic: Effective harnesses for long-running agents](https://www.anthropic.com/research/effective-harnesses-for-long-running-agents) — Read incremental progress and completion evidence.
- **YouTube video:** [Barry Zhang: How we build effective agents](https://www.youtube.com/watch?v=D7_ipDqhtwk) — Focus on simple workflows, routing, and bounded loops.
- **YouTube video:** [Anthropic: Building the future of agents](https://www.youtube.com/watch?v=XuvKFsktX0Q) — Select tool integration and agent architecture sections.

## Practice

- Build a retrieve-draft-review workflow with explicit transitions.
- Crash after a tool commits and resume safely.
- Compare fixed routing with model-selected branching.

## Readiness check

Resume a failed workflow from a checkpoint without duplicating a committed effect or losing its audit trail.

## Related topics

[Tool calling](/specialization-paths/ai-application-and-agent-engineering/tool-calling/) · [Agent state and termination](/specialization-paths/ai-application-and-agent-engineering/agent-state-and-termination/) · [Human oversight](/specialization-paths/ai-application-and-agent-engineering/human-oversight/) · [LangChain and LangGraph](/specialization-paths/ai-application-and-agent-engineering/langchain-and-langgraph/) · [CrewAI](/specialization-paths/ai-application-and-agent-engineering/crewai/)

[Back to AI application and agent engineering](/specialization-paths/ai-application-and-agent-engineering/)

_Resources reviewed: December 12, 2026._
