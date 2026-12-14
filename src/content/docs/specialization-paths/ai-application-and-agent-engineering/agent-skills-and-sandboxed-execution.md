---
title: "Agent skills and sandboxed execution"
description: "Loading a useful-looking skill must not silently grant access to private data or unrestricted execution."
sidebar:
  order: 46
---

## What it is

Agent skills package reusable instructions, references, and scripts that an agent loads for a task. Skills provide procedural knowledge; execution permissions and sandbox boundaries determine what their scripts can actually do.

## Why it matters

Loading a useful-looking skill must not silently grant access to private data or unrestricted execution.

## What to know

- [ ] Discovery, activation, and progressive disclosure
- [ ] Skills versus prompts, MCP tools, and subagents
- [ ] Dependency provenance, script execution, and supply-chain risk
- [ ] Filesystem/network isolation, credential scope, and review

## Depth and priority

**Depth:** Implement. **Priority:** Role-dependent. **Prerequisites:** Model fundamentals and API integration.

## Learn

Start with the highlighted pick, then use the other resources to close specific gaps in **What to know**. You do not need to finish them all. Some hosted exercises and optional services can incur charges.
- **Start with this · Worked guide:** [Agent Skills: Overview](https://agentskills.io/what-are-skills) — Compare procedural knowledge with tools and subagents.
- **Worked guide:** [Agent Skills: Format](https://agentskills.io/specification) — Read metadata, instructions, scripts, and progressive disclosure.
- **Worked guide:** [Agent Skills: Integration](https://agentskills.io/integrate-skills) — Read discovery, activation, and execution responsibilities.
- **Article:** [Anthropic: Equipping agents with skills](https://www.anthropic.com/engineering/equipping-agents-for-the-real-world-with-agent-skills) — Read reusable expertise and incremental context loading.
- **Article:** [Anthropic: Sandboxing](https://www.anthropic.com/research/claude-code-sandboxing) — Read filesystem and network isolation tradeoffs.
- **Selected guide:** [OWASP: AI agent security](https://cheatsheetseries.owasp.org/cheatsheets/AI_Agent_Security_Cheat_Sheet.html) — Read least privilege, isolation, and human approval.
- **YouTube video:** [Anthropic: Agent Skills explained](https://www.youtube.com/watch?v=fOxC44g8vig) — Compare skills, MCP servers, and subagents.
- **YouTube video:** [Anthropic: Build skills instead](https://www.youtube.com/watch?v=CEvIs9y1uog) — Watch progressive disclosure and reusable procedural knowledge.

## Practice

- Create a small skill with instructions and one deterministic script.
- Run it with restricted filesystem and network access.
- Test a malicious reference and verify permissions remain unchanged.

## Readiness check

Show useful skill activation with versioned artifacts and constrained execution, including denied egress and unauthorized file access.

## Related topics

- [Model Context Protocol (MCP)](/specialization-paths/ai-application-and-agent-engineering/model-context-protocol/)
- [Context engineering and memory](/specialization-paths/ai-application-and-agent-engineering/context-engineering-and-memory/)
- [Permissions](/specialization-paths/ai-application-and-agent-engineering/permissions/)

[Back to AI application and agent engineering](/specialization-paths/ai-application-and-agent-engineering/)
