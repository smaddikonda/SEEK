---
title: "Prompt injection"
description: "Instruction-following models may mistake attacker-controlled data for authorized commands."
sidebar:
  order: 17
---

## Definition

Prompt injection occurs when untrusted content attempts to redirect a model or its tools. Retrieved documents, messages, and tool outputs can carry instructions across an application trust boundary.

## Why it matters

Instruction-following models may mistake attacker-controlled data for authorized commands.

## What to know

- [ ] Direct versus indirect injection
- [ ] Data/instruction boundaries and tool results
- [ ] Least privilege, egress controls, and isolation
- [ ] Adversarial testing and residual risk

## Depth and priority

**Depth:** Implement. **Priority:** Core for this track. **Prerequisites:** API integration and basic software testing.

## Learn

Start with an explanation, then fill checklist gaps. Reading and videos are free; hosted examples may incur charges. Allow roughly 10–20 minutes per selected reading (editorial estimate); use the indicated sections of longer resources.

- **Article and transcript:** [Simon Willison: Prompt injection explained](https://simonwillison.net/2023/May/2/prompt-injection-explained/) — Follow indirect-injection examples and trust boundaries.
- **Short article:** [Simon Willison: The lethal trifecta](https://simonwillison.net/2025/Jun/16/the-lethal-trifecta/) — Read private data, untrusted content, and exfiltration.
- **Selected guide:** [OWASP: Prompt injection prevention](https://cheatsheetseries.owasp.org/cheatsheets/LLM_Prompt_Injection_Prevention_Cheat_Sheet.html) — Select indirect injection, tool checks, and defense in depth.
- **Selected guide:** [OWASP: AI agent security](https://cheatsheetseries.owasp.org/cheatsheets/AI_Agent_Security_Cheat_Sheet.html) — Read least privilege, isolation, and human approval.
- **Article:** [Anthropic: Sandboxing](https://www.anthropic.com/research/claude-code-sandboxing) — Read filesystem and network isolation tradeoffs.
- **Worked security guide:** [MCP: Security best practices](https://modelcontextprotocol.io/docs/draft/tutorials/security/security_best_practices) — Select confused-deputy and token-passthrough examples.
- **YouTube video:** [Simon Willison: Prompt injection explained](https://www.youtube.com/watch?v=FgxwCaL6UTA) — Watch untrusted content crossing instruction boundaries.
- **YouTube video:** [IBM: What is a prompt injection attack?](https://www.youtube.com/watch?v=jrHRe9lSqqA) — Watch injection examples and application defenses.

## Practice

- Place a malicious instruction in a retrieved document.
- Verify that a tool result cannot authorize another action.
- Test whether exfiltration remains blocked after model manipulation.

## Readiness check

Trace an injection attempt through the system and demonstrate enforcement outside the model even when it follows the malicious text.

## Related topics

[Tool calling](/specialization-paths/ai-application-and-agent-engineering/tool-calling/) · [Permissions](/specialization-paths/ai-application-and-agent-engineering/permissions/) · [Data leakage](/specialization-paths/ai-application-and-agent-engineering/data-leakage/) · [Model Context Protocol (MCP)](/specialization-paths/ai-application-and-agent-engineering/model-context-protocol/) · [Agent skills and sandboxed execution](/specialization-paths/ai-application-and-agent-engineering/agent-skills-and-sandboxed-execution/)

[Back to AI application and agent engineering](/specialization-paths/ai-application-and-agent-engineering/)

_Resources reviewed: December 12, 2026._
