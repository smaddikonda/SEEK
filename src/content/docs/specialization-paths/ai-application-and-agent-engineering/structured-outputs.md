---
title: "Structured outputs"
description: "Machine-readable output needs a reliable failure path before it reaches business logic."
sidebar:
  order: 5
---

## Definition

Structured outputs constrain generated responses to an explicit schema. Schema adherence controls shape; application validation must still check factual accuracy, allowed values, relationships, and authorization.

## Why it matters

Machine-readable output needs a reliable failure path before it reaches business logic.

## What to know

- [ ] JSON validity versus schema and domain validity
- [ ] Required fields, enums, and extra properties
- [ ] Refusals, truncation, and parser errors
- [ ] Versioned schemas and bounded repair

## Depth and priority

**Depth:** Implement. **Priority:** Core for this track. **Prerequisites:** API integration and basic software testing.

## Learn

Start with an explanation, then fill checklist gaps. Reading and videos are free; hosted examples may incur charges. Allow roughly 10–20 minutes per selected reading (editorial estimate); use the indicated sections of longer resources.

- **Notebook tutorial:** [OpenAI: Structured outputs introduction](https://developers.openai.com/cookbook/examples/structured_outputs_intro) — Run the schema-parsing examples.
- **Selected documentation:** [OpenAI: Structured outputs](https://developers.openai.com/api/docs/guides/structured-outputs) — Read schema constraints, refusals, and incomplete output.
- **Worked reference:** [JSON Schema: Object reference](https://json-schema.org/understanding-json-schema/reference/object) — Read required fields and additional properties.
- **Worked documentation:** [Pydantic: Validators](https://pydantic.dev/docs/validation/latest/concepts/validators/) — Add domain checks beyond output shape.
- **Quickstart:** [Outlines: Structured generation](https://dottxt-ai.github.io/outlines/latest/) — Read the first typed-generation example.
- **Worked documentation:** [OpenAI: Function calling](https://developers.openai.com/api/docs/guides/function-calling) — Trace argument generation, execution, and result submission.
- **YouTube video:** [OpenAI DevDay: Structured outputs](https://www.youtube.com/watch?v=kE4BkATIl9c) — Watch schema constraints and application integration.
- **YouTube video:** [Microsoft Developer: Python + AI, structured outputs](https://www.youtube.com/watch?v=OudnE_HOwJA) — Follow typed response parsing and validation.

## Practice

- Extract an invoice into a typed schema and validate totals.
- Test refusals, incomplete responses, and missing fields.
- Reject a valid JSON object containing an unauthorized account ID.

## Readiness check

Demonstrate schema parsing and domain validation with explicit handling for refusal, invalid content, and incomplete generation.

## Related topics

[Tool calling](/specialization-paths/ai-application-and-agent-engineering/tool-calling/) · [Quality measurement](/specialization-paths/ai-application-and-agent-engineering/quality-measurement/) · [Hallucination handling](/specialization-paths/ai-application-and-agent-engineering/hallucination-handling/) · [A2UI and generative interfaces](/specialization-paths/ai-application-and-agent-engineering/a2ui-and-generative-interfaces/) · [Guardrails and output safety](/specialization-paths/ai-application-and-agent-engineering/guardrails-and-output-safety/)

[Back to AI application and agent engineering](/specialization-paths/ai-application-and-agent-engineering/)

_Resources reviewed: December 12, 2026._
