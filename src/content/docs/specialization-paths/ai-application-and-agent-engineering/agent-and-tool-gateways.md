---
title: "Agent and tool gateways"
description: "Mediate agent traffic with explicit protocol, identity, policy, and failure boundaries."
sidebar:
  order: 48
---

## What it is

An agent/tool gateway mediates calls between clients and capability providers. It can aggregate MCP servers, adapt APIs into tools, or proxy A2A traffic. Model gateways route inference; registries catalog capabilities; runtimes execute agents. Products may bundle these layers, so verify supported protocols and semantics.

## Why it matters

Direct integrations duplicate access rules and telemetry. A central gateway simplifies enforcement but introduces shared failure, latency, and credential boundaries.

## What to know

- [ ] Compare direct connections, ordinary API gateways, MCP-aware proxies, A2A proxies, and model gateways. A gateway does not implement agent reasoning or workflow durability.
- [ ] Separate the configuration/policy control plane from the invocation data plane. Registry discovery can supply candidates without carrying execution traffic.
- [ ] Aggregate and namespace tools, resolve name collisions, preserve schemas/errors, and expose only caller-authorized capabilities. API-to-tool conversion still needs useful descriptions and input validation.
- [ ] Authenticate inbound callers; obtain separately scoped outbound credentials. Enforce user/tenant/resource authorization at the backend too; never blindly forward client tokens.
- [ ] Preserve streaming, sessions, cancellation, task identifiers, and trace context. Confirm protocol and version support rather than assuming generic HTTP proxying is sufficient.
- [ ] Set deadlines, per-tenant quotas, concurrency limits, and circuit breakers. Retry only with known idempotency; failover must preserve permissions and side-effect guarantees.
- [ ] Measure added latency and availability; redact secrets in traces, version policies, and rehearse rollback. Tool-output filtering does not establish authorization.

## Depth and priority

**Depth:** Implement. **Priority:** Role-dependent. **Prerequisites:** MCP, A2A, permissions, and distributed API failures.

## Learn

Start with a local proxy and two mock tools. Check current release support; hosted examples can incur charges.

- **Start with this · Tutorial:** [agentgateway: MCP quickstart](https://agentgateway.dev/docs/standalone/latest/documentation/quickstart/mcp/) — Connect a server through an open-source proxy.
- **Guide:** [agentgateway: Configuration modes](https://agentgateway.dev/docs/standalone/latest/documentation/mcp/configuration-modes/) — Compare tool exposure arrangements.
- **Guide:** [agentgateway: MCP authorization](https://agentgateway.dev/docs/standalone/latest/documentation/configuration/security/authorization/mcp-authz/) — Apply request-aware policy.
- **Security guide:** [MCP: Security best practices](https://modelcontextprotocol.io/docs/draft/tutorials/security/security_best_practices) — Read token passthrough and confused-deputy boundaries.
- **Protocol guide:** [A2A: Streaming and async](https://a2a-protocol.org/latest/topics/streaming-and-async/) — Identify behavior a proxy must preserve.
- **Comparison:** [AgentCore Gateway](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/gateway.html) — Map managed integration features to these concepts.
- **YouTube video:** [Solo.io: Adopting MCP at scale](https://www.youtube.com/watch?v=iKC71inhfNI) — Watch multiplexing, policy, and observability tradeoffs.
- **YouTube video:** [Kong: Creating MCP servers](https://www.youtube.com/watch?v=QHJWUhxMPTI) — Compare API/tool exposure and server aggregation in another implementation.

## Practice

- Proxy two mock MCP servers with colliding tool names and different tenant permissions.
- Test denied calls, expired outbound credentials, disconnects, and an upstream timeout after a write succeeds.
- Compare direct and proxied latency; roll back a policy without broadening access.

## Readiness check

Show correct tool visibility, backend authorization, preserved streaming/cancellation, bounded failures, and no duplicated writes after recovery.

## Related topics

- [Agent registries and discovery](/specialization-paths/ai-application-and-agent-engineering/agent-registries-and-discovery/)
- [Permissions](/specialization-paths/ai-application-and-agent-engineering/permissions/)
- [Deployment and agent runtimes](/specialization-paths/ai-application-and-agent-engineering/deployment-and-agent-runtimes/)

[Back to AI application and agent engineering](/specialization-paths/ai-application-and-agent-engineering/)
