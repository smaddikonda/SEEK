---
title: "Context engineering and memory"
description: "More context can add distraction, stale beliefs, private data, and storage obligations."
sidebar:
  order: 27
---

## Definition

Context engineering selects and organizes information supplied to a model. Memory persists selected information across steps or sessions; conversation history, task state, and durable user knowledge have different lifecycles and trust requirements.

## Why it matters

More context can add distraction, stale beliefs, private data, and storage obligations.

## What to know

- [ ] Working context versus episodic, semantic, and procedural memory
- [ ] Compaction, summarization, and retrieval of memory
- [ ] Provenance, tenant namespaces, retention, and deletion
- [ ] Memory poisoning, contradictions, and budget limits

## Depth and priority

**Depth:** Implement. **Priority:** Core. **Prerequisites:** Model fundamentals and API integration.

## Learn

Free reading and videos; hosted exercises can incur charges. Allow roughly 10–20 minutes per selected reading (editorial estimate). Older videos teach concepts; use compatible current documentation for APIs.

- **Article:** [Anthropic: Effective context engineering](https://www.anthropic.com/research/effective-context-engineering-for-ai-agents) — Read context selection, compaction, and memory.
- **Selected guide:** [LangGraph: Memory](https://docs.langchain.com/oss/python/concepts/memory) — Compare thread state and long-term memory.
- **Worked guide:** [LangChain: Long-term memory](https://docs.langchain.com/oss/python/langchain/long-term-memory) — Read stores, namespaces, and memory access.
- **Worked guide:** [Agent Skills: Overview](https://agentskills.io/what-are-skills) — Compare procedural knowledge with tools and subagents.
- **Article:** [Anthropic: Effective harnesses for long-running agents](https://www.anthropic.com/research/effective-harnesses-for-long-running-agents) — Read incremental progress and completion evidence.
- **Short article:** [Simon Willison: The lethal trifecta](https://simonwillison.net/2025/Jun/16/the-lethal-trifecta/) — Read private data, untrusted content, and exfiltration.
- **YouTube video:** [Anthropic: Prompting 101](https://www.youtube.com/watch?v=ysPbXH0LpIE) — Select system prompts and examples; compare with the context-engineering article.
- **YouTube video:** [Anthropic: Agent Skills explained](https://www.youtube.com/watch?v=fOxC44g8vig) — Compare skills, MCP servers, and subagents.

## Practice

- Compare full history with a compacted context on a long task.
- Reject a retrieved instruction that tries to overwrite trusted memory.
- Delete a remembered fact and verify all read paths stop returning it.

## Readiness check

Demonstrate a bounded context policy and memory lifecycle, including conflicting facts, private namespaces, and deletion.

## Related topics

[Tokens and context](/specialization-paths/ai-application-and-agent-engineering/tokens-and-context/) · [Agent state and termination](/specialization-paths/ai-application-and-agent-engineering/agent-state-and-termination/) · [Data leakage](/specialization-paths/ai-application-and-agent-engineering/data-leakage/)

[Back to AI application and agent engineering](/specialization-paths/ai-application-and-agent-engineering/)

_Resources reviewed: December 12, 2026._
