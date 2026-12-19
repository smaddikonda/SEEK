---
title: "Agent2Agent protocol (A2A)"
description: "Interoperable delegation still needs identity, lifecycle management, and a contract for partial results."
sidebar:
  order: 34
---

## What it is

A2A supports communication between independently implemented agent services. Agent Cards advertise capabilities; messages, tasks, and artifacts represent collaboration without requiring agents to share their internal orchestration framework.

## Why it matters

Interoperable delegation still needs identity, lifecycle management, and a contract for partial results.

## What to know

- [ ] Agent discovery, cards, skills, and capability negotiation
- [ ] Messages versus tasks and artifacts
- [ ] Task lifecycle, input requests, streaming, and cancellation
- [ ] Authentication, authorization, and idempotent client behavior

## Depth and priority

**Depth:** Implement. **Priority:** Role-dependent. **Prerequisites:** Distributed API contracts and workflow state.

## Learn

Start with the highlighted pick, then use the other resources to close specific gaps in **What to know**. You do not need to finish them all. Some hosted exercises and optional services can incur charges.
- **Start with this · Worked guide:** [A2A: Key concepts](https://a2a-protocol.org/latest/topics/key-concepts/) — Compare Agent Cards, messages, tasks, and artifacts.
- **Worked guide:** [A2A: What is A2A?](https://a2a-protocol.org/latest/topics/what-is-a2a/) — Start with communication between independent agent services.
- **Worked guide:** [A2A: Life of a task](https://a2a-protocol.org/latest/topics/life-of-a-task/) — Follow task states, input requests, and completion.
- **Worked guide:** [A2A: Streaming and asynchronous operations](https://a2a-protocol.org/latest/topics/streaming-and-async/) — Compare polling, streaming, and notifications.
- **Worked guide:** [A2A: Enterprise readiness](https://a2a-protocol.org/latest/topics/enterprise-ready/) — Select authentication and authorization responsibilities.
- **Worked guide:** [A2A: Python tutorial](https://a2a-protocol.org/latest/tutorials/python/1-introduction/) — Follow the small server/client example; pin SDK versions.
- **YouTube video:** [Google: Introduction to Agent2Agent](https://www.youtube.com/watch?v=Fbr_Solax1w) — Watch discovery, task communication, and example integration.
- **YouTube video:** [Google: Build with MCP, ADK, and A2A](https://www.youtube.com/watch?v=6mQwHqK1I5w) — Watch tool connection and remote-agent delegation separately.

## Practice

- Expose a small agent service and call it from a separate client.
- Handle an input-required response before completion.
- Disconnect mid-task and recover without duplicating an external action.

## Readiness check

Demonstrate cross-service delegation with observable task state, result artifacts, authorization, and compatible protocol versions.

## Related topics

- [Agent registries and discovery](/specialization-paths/ai-application-and-agent-engineering/agent-registries-and-discovery/)
- [Agent and tool gateways](/specialization-paths/ai-application-and-agent-engineering/agent-and-tool-gateways/)

- [Model Context Protocol (MCP)](/specialization-paths/ai-application-and-agent-engineering/model-context-protocol/)
- [Multi-agent coordination](/specialization-paths/ai-application-and-agent-engineering/multi-agent-coordination/)
- [Agent–UI streaming (AG-UI)](/specialization-paths/ai-application-and-agent-engineering/agent-ui-streaming/)

[Back to AI application and agent engineering](/specialization-paths/ai-application-and-agent-engineering/)
