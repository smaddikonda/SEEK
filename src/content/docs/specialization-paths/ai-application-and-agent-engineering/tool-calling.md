---
title: "Tool calling"
description: "Tools turn unreliable text into potential side effects and therefore require firm execution boundaries."
sidebar:
  order: 10
---

## Definition

Tool calling lets a model request a named operation with structured arguments. Trusted application code validates, authorizes, executes, and returns results; the model request itself grants no permission.

## Why it matters

Tools turn unreliable text into potential side effects and therefore require firm execution boundaries.

## What to know

- [ ] Tool contracts and argument validation
- [ ] Selection versus execution and authorization
- [ ] Idempotency, errors, and timeouts
- [ ] Untrusted results and bounded tool loops

## Depth and priority

**Depth:** Implement. **Priority:** Core for this track. **Prerequisites:** API integration and basic software testing.

## Learn

Start with an explanation, then fill checklist gaps. Reading and videos are free; hosted examples may incur charges. Allow roughly 10–20 minutes per selected reading (editorial estimate); use the indicated sections of longer resources.

- **Article:** [Anthropic: Writing tools for agents](https://www.anthropic.com/research/writing-tools-for-agents) — Read tool descriptions, responses, and evaluation.
- **Worked documentation:** [OpenAI: Function calling](https://developers.openai.com/api/docs/guides/function-calling) — Trace argument generation, execution, and result submission.
- **Worked documentation:** [Anthropic: Tool use overview](https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview) — Read client-side tool execution and error responses.
- **Selected documentation:** [OpenAI: Structured outputs](https://developers.openai.com/api/docs/guides/structured-outputs) — Read schema constraints, refusals, and incomplete output.
- **Worked reference:** [JSON Schema: Object reference](https://json-schema.org/understanding-json-schema/reference/object) — Read required fields and additional properties.
- **Selected guide:** [OWASP: AI agent security](https://cheatsheetseries.owasp.org/cheatsheets/AI_Agent_Security_Cheat_Sheet.html) — Read least privilege, isolation, and human approval.
- **YouTube video:** [OpenAI DevDay: Structured outputs](https://www.youtube.com/watch?v=kE4BkATIl9c) — Watch schema constraints and application integration.
- **YouTube video:** [Barry Zhang: How we build effective agents](https://www.youtube.com/watch?v=D7_ipDqhtwk) — Focus on simple workflows, routing, and bounded loops.

## Practice

- Implement a read-only lookup with schema and access checks.
- Return a tool error and test bounded recovery.
- Simulate a retried write without duplicating its effect.

## Readiness check

Show a tool call rejected for invalid arguments or insufficient permission, with no side effect and a usable error result.

## Related topics

[Structured outputs](/specialization-paths/ai-application-and-agent-engineering/structured-outputs/) · [Permissions](/specialization-paths/ai-application-and-agent-engineering/permissions/) · [Workflow orchestration](/specialization-paths/ai-application-and-agent-engineering/workflow-orchestration/) · [Model Context Protocol (MCP)](/specialization-paths/ai-application-and-agent-engineering/model-context-protocol/) · [Strands Agents](/specialization-paths/ai-application-and-agent-engineering/strands-agents/)

[Back to AI application and agent engineering](/specialization-paths/ai-application-and-agent-engineering/)

_Resources reviewed: December 12, 2026._
