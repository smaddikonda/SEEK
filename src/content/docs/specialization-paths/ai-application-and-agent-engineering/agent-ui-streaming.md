---
title: "Agent–UI streaming (AG-UI)"
description: "A streaming chat demo can conceal lost state, incomplete tools, and failed or duplicated actions."
sidebar:
  order: 36
---

## What it is

Agent–UI streaming connects agent execution to an interactive application through lifecycle, message, tool, and state events. AG-UI provides a common event contract; A2UI can describe interface content carried through an integration.

## Why it matters

A streaming chat demo can conceal lost state, incomplete tools, and failed or duplicated actions.

## What to know

- [ ] Run/message/tool lifecycles and event ordering
- [ ] State snapshots, deltas, and frontend tool results
- [ ] Reconnect, cancellation, authentication, and backpressure
- [ ] AG-UI events versus A2UI component descriptions

## Depth and priority

**Depth:** Implement. **Priority:** Role-dependent. **Prerequisites:** Streaming APIs and frontend state management.

## Learn

Start with the highlighted pick, then use the other resources to close specific gaps in **What to know**. You do not need to finish them all. Some hosted exercises and optional services can incur charges.
- **Start with this · Worked guide:** [AG-UI: Overview](https://docs.ag-ui.com/introduction) — Start with the event-based application/agent boundary.
- **Worked guide:** [AG-UI: Architecture](https://docs.ag-ui.com/concepts/architecture) — Follow agent, transport, and frontend responsibilities.
- **Worked guide:** [AG-UI: Events](https://docs.ag-ui.com/concepts/events) — Select run, message, tool, and state events.
- **Worked guide:** [AG-UI: Tools](https://docs.ag-ui.com/concepts/tools) — Read frontend tool execution and result flow.
- **Worked guide:** [AG-UI: Build a server](https://docs.ag-ui.com/quickstart/server) — Emit a minimal event stream.
- **Worked guide:** [AG-UI: Build clients](https://docs.ag-ui.com/quickstart/clients) — Consume events and maintain application state.
- **YouTube video:** [Cole Medin: AG-UI walkthrough](https://www.youtube.com/watch?v=BFWviieMyGw) — Watch the working event-stream example; event schemas may have evolved.
- **YouTube video:** [Google: A2UIAgent, expressive agents with generative UI](https://www.youtube.com/watch?v=ps-gn4j3_g8) — Watch declarative UI intent and native rendering; compare with current docs.

## Practice

- Render a streamed response and tool-progress state.
- Disconnect and reconnect without replaying a committed action.
- Cancel a run and show an accurate terminal state.

## Readiness check

Demonstrate event-driven UI updates with explicit error, disconnect, cancellation, and authorized frontend-action behavior.

## Related topics

- [A2UI and generative interfaces](/specialization-paths/ai-application-and-agent-engineering/a2ui-and-generative-interfaces/)
- [Workflow orchestration](/specialization-paths/ai-application-and-agent-engineering/workflow-orchestration/)
- [Human oversight](/specialization-paths/ai-application-and-agent-engineering/human-oversight/)

[Back to AI application and agent engineering](/specialization-paths/ai-application-and-agent-engineering/)
