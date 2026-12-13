---
title: "Prompt engineering"
description: "Clear instructions need evidence of improvement, not confidence in a preferred wording."
sidebar:
  order: 26
---

## Definition

Prompt engineering specifies a task, context, examples, constraints, and output expectations so model behavior can be evaluated and improved. Treat a prompt as a versioned application artifact rather than a collection of magic phrases.

## Why it matters

Clear instructions need evidence of improvement, not confidence in a preferred wording.

## What to know

- [ ] Instruction hierarchy and separation of source data
- [ ] Few-shot examples, delimiters, and output contracts
- [ ] Versioning, ablation, and held-out comparisons
- [ ] Model-specific guidance and unnecessary reasoning requests

## Depth and priority

**Depth:** Implement. **Priority:** Core. **Prerequisites:** Model fundamentals and API integration.

## Learn

Free reading and videos; hosted exercises can incur charges. Allow roughly 10–20 minutes per selected reading (editorial estimate). Older videos teach concepts; use compatible current documentation for APIs.

- **Worked guide:** [Anthropic: Prompting overview](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/overview) — Start with goals, success criteria, and prompt iteration.
- **Interactive tutorial:** [Anthropic: Prompt engineering exercises](https://github.com/anthropics/prompt-eng-interactive-tutorial) — Select clear instructions, examples, and output-format exercises.
- **Worked guide:** [Google: Prompt design strategies](https://ai.google.dev/gemini-api/docs/prompting-strategies) — Compare examples, instructions, and context organization.
- **Selected guide:** [Anthropic: Prompting best practices](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices) — Read examples and delimiters; formatting does not enforce a trust boundary.
- **Worked article:** [Hamel Husain: Your AI product needs evals](https://hamel.dev/blog/posts/evals/) — Start with traces, error analysis, and task criteria.
- **Worked documentation:** [Langfuse: Prompt versioning](https://langfuse.com/docs/prompt-management/features/prompt-version-control) — Track prompt versions and deployment labels.
- **YouTube video:** [Anthropic: Prompt engineering deep dive](https://www.youtube.com/watch?v=T9aRN5JkmL8) — Select prompt refinement and practical tips; this is a longer discussion.
- **YouTube video:** [OpenAI DevDay: Structured outputs](https://www.youtube.com/watch?v=kE4BkATIl9c) — Watch schema constraints and application integration.

## Practice

- Write a baseline prompt for classification with explicit abstention.
- Add examples, then remove them in an ablation test.
- Compare prompt versions on held-out edge cases.

## Readiness check

Demonstrate a measurable task improvement and identify which prompt change caused it without weakening safety or overfitting examples.

## Related topics

[Context engineering and memory](/specialization-paths/ai-application-and-agent-engineering/context-engineering-and-memory/) · [Structured outputs](/specialization-paths/ai-application-and-agent-engineering/structured-outputs/) · [Evaluation datasets](/specialization-paths/ai-application-and-agent-engineering/evaluation-datasets/)

[Back to AI application and agent engineering](/specialization-paths/ai-application-and-agent-engineering/)

_Resources reviewed: December 12, 2026._
