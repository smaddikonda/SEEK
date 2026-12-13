---
title: "Multi-agent coordination"
description: "Parallel agents can duplicate work, lose context, or amplify correlated mistakes."
sidebar:
  order: 32
---

## Definition

Multi-agent coordination divides work among specialized agents with explicit delegation, state ownership, result contracts, and stopping rules. Adding agents introduces communication and failure costs and should be compared with a single-agent or deterministic baseline.

## Why it matters

Parallel agents can duplicate work, lose context, or amplify correlated mistakes.

## What to know

- [ ] Supervisor, handoff, agents-as-tools, and peer patterns
- [ ] Shared versus isolated state and result provenance
- [ ] Concurrency budgets, cancellation, and partial failure
- [ ] Coordination overhead and end-to-end evaluation

## Depth and priority

**Depth:** Defend. **Priority:** Role-dependent. **Prerequisites:** Model fundamentals and API integration.

## Learn

Free reading and videos; hosted exercises can incur charges. Allow roughly 10–20 minutes per selected reading (editorial estimate). Older videos teach concepts; use compatible current documentation for APIs.

- **Worked guide:** [LangChain: Multi-agent patterns](https://docs.langchain.com/oss/python/langchain/multi-agent) — Compare subagents, handoffs, and routing.
- **Worked guide:** [Strands: Multi-agent patterns](https://strandsagents.com/docs/user-guide/sdk/multi-agent/multi-agent-patterns/) — Compare workflow, graph, swarm, and agents-as-tools patterns.
- **Engineering case study:** [Anthropic: Multi-agent research system](https://www.anthropic.com/engineering/multi-agent-research-system) — Read delegation, evaluation, and coordination costs.
- **Illustrated article:** [Anthropic: Building effective agents](https://www.anthropic.com/research/building-effective-agents) — Compare workflows, routing, and autonomous loops.
- **Worked guide:** [A2A and MCP](https://a2a-protocol.org/latest/topics/a2a-and-mcp/) — Compare agent delegation with tool access.
- **Article:** [Anthropic: Demystifying evals for AI agents](https://www.anthropic.com/research/demystifying-evals-for-ai-agents) — Select outcomes, trajectories, and repeated trials.
- **YouTube video:** [Barry Zhang: How we build effective agents](https://www.youtube.com/watch?v=D7_ipDqhtwk) — Focus on simple workflows, routing, and bounded loops.
- **YouTube video:** [AWS: Introducing Strands Agents](https://www.youtube.com/watch?v=Q3NreEAdKMc) — Watch the model/tool loop and MCP integration example.

## Practice

- Compare one agent against a researcher/reviewer pair.
- Fail one parallel worker and reconcile partial results.
- Prevent a delegation cycle with a global budget.

## Readiness check

Justify the topology using measured task improvement while showing bounded delegation, state isolation, and recovery.

## Related topics

[Agent2Agent protocol (A2A)](/specialization-paths/ai-application-and-agent-engineering/a2a-protocol/) · [Agentic evaluation](/specialization-paths/ai-application-and-agent-engineering/agentic-evaluation/) · [Workflow orchestration](/specialization-paths/ai-application-and-agent-engineering/workflow-orchestration/)

[Back to AI application and agent engineering](/specialization-paths/ai-application-and-agent-engineering/)

_Resources reviewed: December 12, 2026._
