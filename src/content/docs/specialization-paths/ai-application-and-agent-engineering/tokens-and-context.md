---
title: "Tokens and context"
description: "Overflow, truncation, and misplaced evidence can silently change application behavior."
sidebar:
  order: 2
---

## Definition

Tokenization converts input into model-specific units. A context window bounds the material a model can process in one request; usable context depends on both token budgets and information placement.

## Why it matters

Overflow, truncation, and misplaced evidence can silently change application behavior.

## What to know

- [ ] Subwords, special tokens, and chat templates
- [ ] Input, output, and reasoning budgets where applicable
- [ ] Truncation, compaction, and position effects
- [ ] Language-dependent token counts and versioned tokenizers

## Depth and priority

**Depth:** Implement. **Priority:** Core for this track. **Prerequisites:** API integration and basic software testing.

## Learn

Start with an explanation, then fill checklist gaps. Reading and videos are free; hosted examples may incur charges. Allow roughly 10–20 minutes per selected reading (editorial estimate); use the indicated sections of longer resources.

- **Worked lesson:** [Hugging Face: Tokenizers](https://huggingface.co/learn/llm-course/en/chapter2/4) — Compare word, character, and subword tokenization.
- **Worked lesson:** [Hugging Face: Byte-Pair Encoding](https://huggingface.co/learn/llm-course/en/chapter6/5) — Follow the small BPE training example.
- **Selected documentation:** [Hugging Face: Chat templates](https://huggingface.co/docs/transformers/chat_templating) — Read message roles and special-token formatting.
- **Article:** [Anthropic: Effective context engineering](https://www.anthropic.com/research/effective-context-engineering-for-ai-agents) — Read context selection, compaction, and memory.
- **Illustrated guide:** [Hugging Face: Caching](https://huggingface.co/docs/transformers/cache_explanation) — Read prefill, decode, and cache growth.
- **Worked lesson:** [Hugging Face: Behind the pipeline](https://huggingface.co/learn/llm-course/en/chapter2/2) — Trace preprocessing, inference, and postprocessing.
- **YouTube video:** [3Blue1Brown: Transformers, the tech behind LLMs](https://www.youtube.com/watch?v=wjZofJX0v4M) — Watch the token, embedding, and prediction walkthrough.
- **YouTube video:** [3Blue1Brown: Attention in transformers](https://www.youtube.com/watch?v=eMlx5fFNoYc) — Watch how token representations acquire context.

## Practice

- Count tokens for English, Telugu, code, and JSON using one tokenizer.
- Reserve an output budget before packing retrieved passages.
- Compare truncation with summarization on a multi-turn task.

## Readiness check

Show a deterministic context-budget policy that preserves required instructions and evidence while handling overlong input explicitly.

## Related topics

[Chunking](/specialization-paths/ai-application-and-agent-engineering/chunking/) · [Agent state and termination](/specialization-paths/ai-application-and-agent-engineering/agent-state-and-termination/) · [Caching](/specialization-paths/ai-application-and-agent-engineering/caching/) · [Prompt engineering](/specialization-paths/ai-application-and-agent-engineering/prompt-engineering/) · [Context engineering and memory](/specialization-paths/ai-application-and-agent-engineering/context-engineering-and-memory/)

[Back to AI application and agent engineering](/specialization-paths/ai-application-and-agent-engineering/)

_Resources reviewed: December 12, 2026._
