---
title: "Permissions"
description: "A model selecting a resource or action does not establish the caller’s authority."
sidebar:
  order: 18
---

## Definition

Permissions define which identities may read data or perform actions. AI applications enforce authorization at every retrieval and tool boundary using trusted identity, explicit scope, and constrained execution.

## Why it matters

A model selecting a resource or action does not establish the caller’s authority.

## What to know

- [ ] User, agent, service, and delegated protocol identities
- [ ] Resource-level authorization and tenant isolation
- [ ] Least privilege and short-lived credentials
- [ ] Confused deputies and approval scope

## Depth and priority

**Depth:** Implement. **Priority:** Core for this track. **Prerequisites:** API integration and basic software testing.

## Learn

Start with an explanation, then fill checklist gaps. Reading and videos are free; hosted examples may incur charges. Allow roughly 10–20 minutes per selected reading (editorial estimate); use the indicated sections of longer resources.

- **Selected guide:** [OWASP: Authorization](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html) — Read deny-by-default and per-request access checks.
- **Selected guide:** [OWASP: AI agent security](https://cheatsheetseries.owasp.org/cheatsheets/AI_Agent_Security_Cheat_Sheet.html) — Read least privilege, isolation, and human approval.
- **Worked security guide:** [MCP: Security best practices](https://modelcontextprotocol.io/docs/draft/tutorials/security/security_best_practices) — Select confused-deputy and token-passthrough examples.
- **Article:** [Anthropic: Sandboxing](https://www.anthropic.com/research/claude-code-sandboxing) — Read filesystem and network isolation tradeoffs.
- **Article:** [Anthropic: Writing tools for agents](https://www.anthropic.com/research/writing-tools-for-agents) — Read tool descriptions, responses, and evaluation.
- **Selected guide:** [OWASP: Secrets management](https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html) — Select short-lived credentials and secret lifecycle.
- **YouTube video:** [Simon Willison: Prompt injection explained](https://www.youtube.com/watch?v=FgxwCaL6UTA) — Watch untrusted content crossing instruction boundaries.
- **YouTube video:** [IBM: What is a prompt injection attack?](https://www.youtube.com/watch?v=jrHRe9lSqqA) — Watch injection examples and application defenses.

## Practice

- Reject a tool call using another tenant’s resource ID.
- Expire delegated credentials during a workflow.
- Bind approval to exact arguments and reject a changed action.

## Readiness check

Show that manipulated prompts and tool arguments cannot bypass resource authorization or expand the approved action.

## Related topics

[Tool calling](/specialization-paths/ai-application-and-agent-engineering/tool-calling/) · [Prompt injection](/specialization-paths/ai-application-and-agent-engineering/prompt-injection/) · [Human oversight](/specialization-paths/ai-application-and-agent-engineering/human-oversight/) · [Agent2Agent protocol (A2A)](/specialization-paths/ai-application-and-agent-engineering/a2a-protocol/) · [Deployment and agent runtimes](/specialization-paths/ai-application-and-agent-engineering/deployment-and-agent-runtimes/)

[Back to AI application and agent engineering](/specialization-paths/ai-application-and-agent-engineering/)

_Resources reviewed: December 12, 2026._
