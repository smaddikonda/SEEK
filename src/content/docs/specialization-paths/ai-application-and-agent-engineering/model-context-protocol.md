---
title: "Model Context Protocol (MCP)"
description: "Standard tool integration needs explicit discovery, transport, identity, and error behavior."
sidebar:
  order: 33
---

## What it is

MCP standardizes communication between an AI application and servers exposing tools, resources, and prompt templates. The host manages clients and model integration; servers implement capability contracts. Protocol compatibility does not imply authorization or trust.

## Why it matters

Standard tool integration needs explicit discovery, transport, identity, and error behavior.

## What to know

- [ ] Host/client/server responsibilities and capability discovery
- [ ] Tools versus resources and prompts
- [ ] stdio and HTTP transport choices; protocol/SDK compatibility
- [ ] Authorization, token audiences, errors, and untrusted results
- [ ] Server requests for sampling or user input, and host consent

## Depth and priority

**Depth:** Implement. **Priority:** Role-dependent. **Prerequisites:** Tool calling and authorization fundamentals.

## Learn

Start with the highlighted pick, then use the other resources to close specific gaps in **What to know**. You do not need to finish them all. Some hosted exercises and optional services can incur charges.
- **Start with this · Worked guide:** [MCP: Architecture overview](https://modelcontextprotocol.io/docs/2026-07-28/learn/architecture) — Follow host, client, server, and protocol boundaries.
- **Worked guide:** [MCP: Server concepts](https://modelcontextprotocol.io/docs/2026-07-28/learn/server-concepts) — Compare tools, resources, and prompt templates.
- **Worked guide:** [MCP: Build a server](https://modelcontextprotocol.io/docs/2026-07-28/develop/build-server) — Implement one tool and inspect its schema.
- **Worked guide:** [MCP: Build a client](https://modelcontextprotocol.io/docs/2026-07-28/develop/build-client) — Trace discovery, invocation, and error handling.
- **Worked guide:** [MCP: Authorization](https://modelcontextprotocol.io/docs/2026-07-28/tutorials/security/authorization) — Read HTTP authorization and token audience boundaries.
- **Worked guide:** [MCP: Inspector](https://modelcontextprotocol.io/docs/2026-07-28/tools/inspector) — Test server behavior without relying on model selection.
- **YouTube video:** [Anthropic: The Model Context Protocol](https://www.youtube.com/watch?v=CQywdSdi5iA) — Select host/client/server concepts and getting-started advice.
- **YouTube video:** [Google: Build with MCP, ADK, and A2A](https://www.youtube.com/watch?v=6mQwHqK1I5w) — Watch tool connection and remote-agent delegation separately.

## Practice

- Build a server exposing one tool and one resource.
- Call it using a client and Inspector before adding a model.
- Reject an unauthorized invocation and simulate server failure.

## Readiness check

Demonstrate discovery and execution across a client/server boundary with a pinned version, validated arguments, and enforced access.

## Related topics

- [Agent registries and discovery](/specialization-paths/ai-application-and-agent-engineering/agent-registries-and-discovery/)
- [Agent and tool gateways](/specialization-paths/ai-application-and-agent-engineering/agent-and-tool-gateways/)

- [Tool calling](/specialization-paths/ai-application-and-agent-engineering/tool-calling/)
- [Permissions](/specialization-paths/ai-application-and-agent-engineering/permissions/)
- [Agent2Agent protocol (A2A)](/specialization-paths/ai-application-and-agent-engineering/a2a-protocol/)

[Back to AI application and agent engineering](/specialization-paths/ai-application-and-agent-engineering/)
