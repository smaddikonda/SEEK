---
title: "Agent state and termination"
description: "An agent that cannot stop predictably can waste resources or repeat harmful actions."
sidebar:
  order: 12
---

## Definition

Agent state records task progress, observations, and pending actions across a model-driven loop. Termination rules distinguish successful completion from blocked, failed, cancelled, or exhausted execution.

## Why it matters

An agent that cannot stop predictably can waste resources or repeat harmful actions.

## What to know

- [ ] Thread state versus durable memory
- [ ] Goals, progress evidence, and stop conditions
- [ ] Step, time, token, and spend limits
- [ ] Checkpointing, repeated actions, and recovery

## Depth and priority

**Depth:** Implement. **Priority:** Core for this track. **Prerequisites:** API integration and basic software testing.

## Learn

Start with an explanation, then fill checklist gaps. Reading and videos are free; hosted examples may incur charges. Allow roughly 10–20 minutes per selected reading (editorial estimate); use the indicated sections of longer resources.

- **Illustrated article:** [Anthropic: Building effective agents](https://www.anthropic.com/research/building-effective-agents) — Compare workflows, routing, and autonomous loops.
- **Tutorial:** [LangGraph: Workflows and agents](https://docs.langchain.com/oss/python/langgraph/workflows-agents) — Select routing, parallelization, and evaluator workflows.
- **Selected guide:** [LangGraph: Memory](https://docs.langchain.com/oss/python/concepts/memory) — Compare thread state and long-term memory.
- **Worked guide:** [LangGraph: Persistence and durable execution](https://docs.langchain.com/oss/python/langgraph/persistence) — Read replay, persistence, and side-effect boundaries.
- **Article:** [Anthropic: Effective harnesses for long-running agents](https://www.anthropic.com/research/effective-harnesses-for-long-running-agents) — Read incremental progress and completion evidence.
- **Article:** [Anthropic: Effective context engineering](https://www.anthropic.com/research/effective-context-engineering-for-ai-agents) — Read context selection, compaction, and memory.
- **YouTube video:** [Barry Zhang: How we build effective agents](https://www.youtube.com/watch?v=D7_ipDqhtwk) — Focus on simple workflows, routing, and bounded loops.
- **YouTube video:** [Anthropic: Building the future of agents](https://www.youtube.com/watch?v=XuvKFsktX0Q) — Select tool integration and agent architecture sections.

## Practice

- Build a loop with explicit completed and exhausted states.
- Inject repeated tool failures and verify bounded stopping.
- Restart after a checkpoint and inspect retained state.

## Readiness check

Demonstrate success, cancellation, timeout, and non-progress termination with durable outcomes and bounded resource use.

## Related topics

[Workflow orchestration](/specialization-paths/ai-application-and-agent-engineering/workflow-orchestration/) · [Cost](/specialization-paths/ai-application-and-agent-engineering/cost/) · [Observability](/specialization-paths/ai-application-and-agent-engineering/observability/) · [Context engineering and memory](/specialization-paths/ai-application-and-agent-engineering/context-engineering-and-memory/) · [Multi-agent coordination](/specialization-paths/ai-application-and-agent-engineering/multi-agent-coordination/)

[Back to AI application and agent engineering](/specialization-paths/ai-application-and-agent-engineering/)

_Resources reviewed: December 12, 2026._
