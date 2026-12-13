---
title: "Data leakage"
description: "A private datastore provides little protection if its contents enter an unrestricted prompt or log."
sidebar:
  order: 19
---

## Definition

Data leakage exposes protected information through prompts, retrieval, outputs, traces, caches, or external calls. Controls must follow sensitive data across the complete application path.

## Why it matters

A private datastore provides little protection if its contents enter an unrestricted prompt or log.

## What to know

- [ ] Data minimization and purpose boundaries
- [ ] Tenant isolation in retrieval and caches
- [ ] Prompt/output redaction and secret exclusion
- [ ] Retention, logging, and outbound destinations

## Depth and priority

**Depth:** Implement. **Priority:** Core for this track. **Prerequisites:** API integration and basic software testing.

## Learn

Start with an explanation, then fill checklist gaps. Reading and videos are free; hosted examples may incur charges. Allow roughly 10–20 minutes per selected reading (editorial estimate); use the indicated sections of longer resources.

- **Short article:** [Simon Willison: The lethal trifecta](https://simonwillison.net/2025/Jun/16/the-lethal-trifecta/) — Read private data, untrusted content, and exfiltration.
- **Selected guide:** [OWASP: Prompt injection prevention](https://cheatsheetseries.owasp.org/cheatsheets/LLM_Prompt_Injection_Prevention_Cheat_Sheet.html) — Select indirect injection, tool checks, and defense in depth.
- **Selected guide:** [OWASP: Logging](https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html) — Read data exclusion, access control, and retention.
- **Selected guide:** [OWASP: Secrets management](https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html) — Select short-lived credentials and secret lifecycle.
- **Code tutorial:** [Presidio: Simple anonymization](https://github.com/data-privacy-stack/presidio/blob/main/docs/tutorial/10_simple_anonymization.md) — Try replacing detected entities; inspect detection misses.
- **Selected guide:** [OWASP: Authorization](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html) — Read deny-by-default and per-request access checks.
- **YouTube video:** [Simon Willison: Prompt injection explained](https://www.youtube.com/watch?v=FgxwCaL6UTA) — Watch untrusted content crossing instruction boundaries.
- **YouTube video:** [IBM: What is a prompt injection attack?](https://www.youtube.com/watch?v=jrHRe9lSqqA) — Watch injection examples and application defenses.

## Practice

- Trace sensitive fields through prompts, tools, caches, and logs.
- Test cross-tenant queries and cache lookups.
- Redact a trace while preserving enough metadata for debugging.

## Readiness check

Demonstrate a data-flow review and leakage tests covering retrieval, tools, logs, caches, and external egress.

## Related topics

[Permissions](/specialization-paths/ai-application-and-agent-engineering/permissions/) · [Observability](/specialization-paths/ai-application-and-agent-engineering/observability/) · [Caching](/specialization-paths/ai-application-and-agent-engineering/caching/) · [Context engineering and memory](/specialization-paths/ai-application-and-agent-engineering/context-engineering-and-memory/) · [Guardrails and output safety](/specialization-paths/ai-application-and-agent-engineering/guardrails-and-output-safety/)

[Back to AI application and agent engineering](/specialization-paths/ai-application-and-agent-engineering/)

_Resources reviewed: December 12, 2026._
