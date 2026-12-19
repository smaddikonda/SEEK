---
title: "Deployment and agent runtimes"
description: "An agent that works locally can fail under concurrent sessions, expired credentials, or long-running tasks."
sidebar:
  order: 44
---

## What it is

Agent deployment packages the application for authenticated, observable, recoverable execution. Managed agent runtimes such as Amazon Bedrock AgentCore and container services solve hosting problems; they do not replace application authorization or evaluation.

## Why it matters

An agent that works locally can fail under concurrent sessions, expired credentials, or long-running tasks.

## What to know

- [ ] Agent SDK versus model endpoint versus runtime
- [ ] Invocation contracts, streaming, sessions, and durable state
- [ ] Inbound identity, outbound credentials, network and tool isolation
- [ ] Scaling, deadlines, quotas, telemetry, cost, and rollback

## Depth and priority

**Depth:** Defend. **Priority:** Role-dependent. **Prerequisites:** Model fundamentals and API integration.

## Learn

Start with the highlighted pick, then use the other resources to close specific gaps in **What to know**. You do not need to finish them all. Some hosted exercises and optional services can incur charges.
- **Start with this · Worked guide:** [AWS: AgentCore Runtime](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/agents-tools-runtime.html) — Read runtime, session isolation, and invocation lifecycle.
- **Worked guide:** [AWS: Deploy to AgentCore Runtime](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/runtime-getting-started.html) — Follow the minimal deployment; clean up billable resources.
- **Worked guide:** [AWS: AgentCore Identity](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/identity.html) — Separate inbound callers from outbound delegated access.
- **Worked guide:** [AWS: AgentCore Observability](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/observability.html) — Trace sessions, tools, and model calls.
- **Worked guide:** [Google Cloud: Deploy agents to Cloud Run](https://docs.cloud.google.com/run/docs/ai-agents) — Compare a container service with a managed agent runtime.
- **Worked guide:** [LangGraph: Deployment overview](https://docs.langchain.com/oss/python/langgraph/deploy) — Review deployment options and persistent state requirements.
- **YouTube video:** [AWS: Bedrock, Strands, and AgentCore](https://www.youtube.com/watch?v=igsklrIO3fo) — Compare model access, SDK orchestration, and production hosting.
- **YouTube video:** [AWS: Deploying agents to the cloud](https://www.youtube.com/watch?v=S_ZRZFDJ6wE) — Follow AgentCore deployment and persistent session setup.

## Practice

- Deploy a minimal agent and require authenticated invocation.
- Test concurrent sessions, cancellation, and credential expiry.
- Rollback a release while preserving appropriate durable state.

## Readiness check

Show an authenticated deployment with session isolation, scoped outbound access, failure traces, and a measured rollback procedure.

## Related topics

- [Agent registries and discovery](/specialization-paths/ai-application-and-agent-engineering/agent-registries-and-discovery/)
- [Agent and tool gateways](/specialization-paths/ai-application-and-agent-engineering/agent-and-tool-gateways/)

- [Permissions](/specialization-paths/ai-application-and-agent-engineering/permissions/)
- [Observability](/specialization-paths/ai-application-and-agent-engineering/observability/)
- [Agent state and termination](/specialization-paths/ai-application-and-agent-engineering/agent-state-and-termination/)

[Back to AI application and agent engineering](/specialization-paths/ai-application-and-agent-engineering/)
