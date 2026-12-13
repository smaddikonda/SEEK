---
title: "Guardrails and output safety"
description: "A syntactically valid response can become dangerous when rendered or executed downstream."
sidebar:
  order: 45
---

## Definition

Guardrails constrain or inspect inputs, outputs, and actions using schema validation, deterministic policy, classifiers, and review. These layers have different false-positive and false-negative behavior; model-based checks are not authorization controls.

## Why it matters

A syntactically valid response can become dangerous when rendered or executed downstream.

## What to know

- [ ] Input policy versus output validation and action authorization
- [ ] HTML escaping, query parameters, and executable-output sinks
- [ ] Classifier uncertainty, bypasses, and defense in depth
- [ ] Safety datasets, false positives, and controlled failure behavior

## Depth and priority

**Depth:** Implement. **Priority:** Core. **Prerequisites:** Model fundamentals and API integration.

## Learn

Free reading and videos; hosted exercises can incur charges. Allow roughly 10–20 minutes per selected reading (editorial estimate). Older videos teach concepts; use compatible current documentation for APIs.

- **Worked risk examples:** [OWASP: Improper output handling](https://genai.owasp.org/llm2026/llm102026-improper-output-handling/) — Trace generated output into HTML, code, and database sinks.
- **Selected guide:** [OWASP: Prompt injection prevention](https://cheatsheetseries.owasp.org/cheatsheets/LLM_Prompt_Injection_Prevention_Cheat_Sheet.html) — Select indirect injection, tool checks, and defense in depth.
- **Selected guide:** [OWASP: AI agent security](https://cheatsheetseries.owasp.org/cheatsheets/AI_Agent_Security_Cheat_Sheet.html) — Read least privilege, isolation, and human approval.
- **Worked documentation:** [Pydantic: Validators](https://pydantic.dev/docs/validation/latest/concepts/validators/) — Add domain checks beyond output shape.
- **Selected introduction:** [NeMo Guardrails: Library overview](https://docs.nvidia.com/nemo/guardrails/latest/home) — Read input/output rails and runtime configuration.
- **Selected guide:** [OWASP: Authorization](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html) — Read deny-by-default and per-request access checks.
- **YouTube video:** [IBM: What is a prompt injection attack?](https://www.youtube.com/watch?v=jrHRe9lSqqA) — Watch injection examples and application defenses.
- **YouTube video:** [James Briggs: NeMo Guardrails walkthrough](https://www.youtube.com/watch?v=SwqusllMCnE) — Follow a guardrail example and inspect enforcement limits.

## Practice

- Reject unsafe generated HTML at the rendering boundary.
- Deny a valid tool call that violates application policy.
- Evaluate guardrails on benign and adversarial examples.

## Readiness check

Demonstrate policy enforcement outside the model and measure both missed violations and blocked legitimate requests.

## Related topics

[Prompt injection](/specialization-paths/ai-application-and-agent-engineering/prompt-injection/) · [Structured outputs](/specialization-paths/ai-application-and-agent-engineering/structured-outputs/) · [Permissions](/specialization-paths/ai-application-and-agent-engineering/permissions/)

[Back to AI application and agent engineering](/specialization-paths/ai-application-and-agent-engineering/)

_Resources reviewed: December 12, 2026._
