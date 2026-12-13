---
title: "Strands Agents"
description: "A short agent definition still needs production controls and tests."
sidebar:
  order: 37
---

## Definition

Strands Agents is an agent SDK centered on model-driven tool use. Use it to implement a model/tool loop while explicitly configuring state, permissions, operational limits, and evaluation outside assumptions about the model’s competence.

## Why it matters

A short agent definition still needs production controls and tests.

## What to know

- [ ] Agent/model/provider configuration and tool schemas
- [ ] Agent loop, hooks, failure paths, and limits
- [ ] Session state and multi-agent patterns
- [ ] MCP integration, telemetry, and Strands Evals

## Depth and priority

**Depth:** Implement. **Priority:** Role-dependent. **Prerequisites:** Model fundamentals and API integration.

## Learn

Free reading and videos; hosted exercises can incur charges. Allow roughly 10–20 minutes per selected reading (editorial estimate). Older videos teach concepts; use compatible current documentation for APIs.

- **Worked guide:** [Strands: Get started](https://strandsagents.com/latest/documentation/docs/user-guide/quickstart/) — Run a small agent with one custom tool.
- **Worked guide:** [Strands: Agent loop](https://strandsagents.com/docs/user-guide/sdk/agents/agent-loop/) — Trace model calls, tool use, and loop behavior.
- **Worked guide:** [Strands: Python tools](https://strandsagents.com/docs/user-guide/sdk/tools/custom-tools/) — Define typed tools and inspect execution behavior.
- **Worked guide:** [Strands: Session management](https://strandsagents.com/docs/user-guide/sdk/agents/session-management/) — Read saved conversation state and lifecycle.
- **Worked guide:** [Strands: Multi-agent patterns](https://strandsagents.com/docs/user-guide/sdk/multi-agent/multi-agent-patterns/) — Compare workflow, graph, swarm, and agents-as-tools patterns.
- **Worked guide:** [Strands Evals: How evaluation works](https://strandsagents.com/docs/user-guide/evals-sdk/how-evaluation-works/) — Read cases, tasks, evaluators, and simulators.
- **YouTube video:** [AWS: Introducing Strands Agents](https://www.youtube.com/watch?v=Q3NreEAdKMc) — Watch the model/tool loop and MCP integration example.
- **YouTube video:** [AWS: Bedrock, Strands, and AgentCore](https://www.youtube.com/watch?v=igsklrIO3fo) — Compare model access, SDK orchestration, and production hosting.

## Practice

- Build a read-only agent with one typed custom tool.
- Persist a session and recover after a failed tool call.
- Evaluate task success and tool selection on fixed cases.

## Readiness check

Demonstrate a version-pinned Strands agent with scoped tools, bounded execution, persisted state, and measured task outcomes.

## Related topics

[Tool calling](/specialization-paths/ai-application-and-agent-engineering/tool-calling/) · [Model Context Protocol (MCP)](/specialization-paths/ai-application-and-agent-engineering/model-context-protocol/) · [Agentic evaluation](/specialization-paths/ai-application-and-agent-engineering/agentic-evaluation/)

[Back to AI application and agent engineering](/specialization-paths/ai-application-and-agent-engineering/)

_Resources reviewed: December 12, 2026._
