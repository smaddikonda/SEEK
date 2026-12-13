---
title: "AI application and agent engineering"
description: "Production AI engineering: quality, reliability, security, and cost."
sidebar:
  order: 1
---

Build AI applications whose quality, authority, failure behavior, and operating cost can be demonstrated. These 25 topics cover model foundations, retrieval, tools, evaluation, security, operations, and human control. Each uses the shared topic format, focused learning resources, practical exercises, and an observable readiness check.

## How to use this track

Start with a small document assistant. Keep a deterministic baseline, a labeled evaluation set, and versioned configurations. Add tools only when the task requires actions, and add autonomous loops only when explicit workflows cannot meet the need.

Backend engineers can begin with API integration and model fundamentals. AI application engineers should implement retrieval, evaluations, and operational controls. Technical leads should also defend security boundaries, model migrations, routing, and review design. Fine-tuning and training infrastructure are optional follow-on specializations.

## Topics

### Model foundations

| Topic | Focus | Depth / priority |
|---|---|---|
| [Model fundamentals](/specialization-paths/ai-application-and-agent-engineering/model-fundamentals/) | A realistic model mental model prevents unsuitable tasks and unsupported trust. | Explain / Core |
| [Tokens and context](/specialization-paths/ai-application-and-agent-engineering/tokens-and-context/) | Overflow, truncation, and misplaced evidence can silently change application behavior. | Implement / Core |
| [Embeddings](/specialization-paths/ai-application-and-agent-engineering/embeddings/) | Poor model or distance choices undermine every downstream retrieval step. | Implement / Core |
| [Inference](/specialization-paths/ai-application-and-agent-engineering/inference/) | API integration and self-hosting both require explicit latency and capacity assumptions. | Implement / Core |
| [Structured outputs](/specialization-paths/ai-application-and-agent-engineering/structured-outputs/) | Machine-readable output needs a reliable failure path before it reaches business logic. | Implement / Core |

### Retrieval and evidence

| Topic | Focus | Depth / priority |
|---|---|---|
| [Retrieval](/specialization-paths/ai-application-and-agent-engineering/retrieval/) | An answer cannot reliably use a fact the retrieval pipeline never supplies. | Implement / Core |
| [Chunking](/specialization-paths/ai-application-and-agent-engineering/chunking/) | Splitting a requirement from its exception can make retrieved evidence misleading. | Implement / Core |
| [Hybrid search](/specialization-paths/ai-application-and-agent-engineering/hybrid-search/) | Exact identifiers and paraphrases often need different retrieval signals. | Implement / Core |
| [Reranking](/specialization-paths/ai-application-and-agent-engineering/reranking/) | Better ordering can improve evidence quality without repairing missing candidates. | Implement / Core |

### Tools and execution

| Topic | Focus | Depth / priority |
|---|---|---|
| [Tool calling](/specialization-paths/ai-application-and-agent-engineering/tool-calling/) | Tools turn unreliable text into potential side effects and therefore require firm execution boundaries. | Implement / Core |
| [Workflow orchestration](/specialization-paths/ai-application-and-agent-engineering/workflow-orchestration/) | Retries and partial failures must preserve the intended business process. | Implement / Core |
| [Agent state and termination](/specialization-paths/ai-application-and-agent-engineering/agent-state-and-termination/) | An agent that cannot stop predictably can waste resources or repeat harmful actions. | Implement / Core |

### Evaluation and change

| Topic | Focus | Depth / priority |
|---|---|---|
| [Evaluation datasets](/specialization-paths/ai-application-and-agent-engineering/evaluation-datasets/) | A convenient test set can conceal the failures users actually encounter. | Implement / Core |
| [Quality measurement](/specialization-paths/ai-application-and-agent-engineering/quality-measurement/) | An attractive aggregate score can hide severe errors or unreliable judging. | Defend / Core |
| [Model changes](/specialization-paths/ai-application-and-agent-engineering/model-changes/) | A nominal upgrade can regress tools, refusals, latency, or uncommon user tasks. | Defend / Core |
| [Hallucination handling](/specialization-paths/ai-application-and-agent-engineering/hallucination-handling/) | Plausible invented details can survive both schema validation and superficial review. | Implement / Core |

### Security and trust

| Topic | Focus | Depth / priority |
|---|---|---|
| [Prompt injection](/specialization-paths/ai-application-and-agent-engineering/prompt-injection/) | Instruction-following models may mistake attacker-controlled data for authorized commands. | Implement / Core |
| [Permissions](/specialization-paths/ai-application-and-agent-engineering/permissions/) | A model selecting a resource or action does not establish the caller’s authority. | Implement / Core |
| [Data leakage](/specialization-paths/ai-application-and-agent-engineering/data-leakage/) | A private datastore provides little protection if its contents enter an unrestricted prompt or log. | Implement / Core |

### Production operations

| Topic | Focus | Depth / priority |
|---|---|---|
| [Observability](/specialization-paths/ai-application-and-agent-engineering/observability/) | A successful HTTP response can still contain a failed task or unsupported answer. | Implement / Core |
| [Latency](/specialization-paths/ai-application-and-agent-engineering/latency/) | Streaming can hide waiting without reducing the time needed for a useful outcome. | Implement / Core |
| [Cost](/specialization-paths/ai-application-and-agent-engineering/cost/) | A cheaper model call can increase total spend through retries and incorrect work. | Defend / Core |
| [Caching](/specialization-paths/ai-application-and-agent-engineering/caching/) | Unsafe reuse can return stale or unauthorized answers even when it saves compute. | Implement / Core |
| [Routing](/specialization-paths/ai-application-and-agent-engineering/routing/) | A route that reduces cost can silently harm difficult or sensitive requests. | Defend / Core |

### Human control

| Topic | Focus | Depth / priority |
|---|---|---|
| [Human oversight](/specialization-paths/ai-application-and-agent-engineering/human-oversight/) | A nominal approval step is ineffective if reviewers cannot understand or stop the action. | Defend / Core |

## Suggested route

1. **Understand the boundary:** Study models, tokens, embeddings, inference, and structured outputs. Validate every model response before use.
2. **Ground the task:** Build retrieval, compare chunking and hybrid search, and measure reranking against labeled queries.
3. **Control execution:** Add a read-only tool, then explicit workflows, checkpoints, termination budgets, and meaningful approval.
4. **Measure before release:** Build representative datasets, calibrate quality measures, test unsupported claims, and rehearse model changes.
5. **Operate safely:** Test injection and leakage, enforce permissions, trace failures, and optimize latency and cost against a quality floor.

## Track self-assessment

- **Conceptual understanding:** Distinguish model knowledge from context, retrieval from reranking, schema validity from correctness, and tool selection from authorization.
- **Hands-on ability:** Build a grounded assistant with validated outputs, scoped tools, bounded execution, and useful traces.
- **Experience evidence:** Present held-out evaluation results, failure analysis, security tests, and measured quality/cost/latency tradeoffs. Label practice results and untested production assumptions honestly.

## Track readiness

Demonstrate an assistant over a small, permissioned corpus with one consequential tool behind review. Evaluate answerable, unanswerable, adversarial, and cross-tenant cases. Recover from a timeout without repeating a side effect, stop a non-progressing loop, and reject an injected instruction. Compare a model change using held-out quality, latency, and cost per successful task; show rollback and trace evidence.

## Books for this track

Optional deeper companions; each topic provides a free learning route.

| Book | Author | Purpose | Access |
|---|---|---|---|
| [AI Engineering](https://huyenchip.com/books/) | Chip Huyen | Application evaluation, retrieval, inference, and production tradeoffs. | Paid book; author essays are free. |
| [Hands-On Large Language Models](https://www.llm-book.com/) | Jay Alammar and Maarten Grootendorst | Illustrated explanations of embeddings, transformers, semantic search, and generation. | Paid book; companion code is free. |
| [Build a Large Language Model (From Scratch)](https://sebastianraschka.com/llms-from-scratch/) | Sebastian Raschka | Optional implementation depth for tokenization, attention, and model training. | Paid book; companion code is free. |
| [Speech and Language Processing](https://web.stanford.edu/~jurafsky/slp3/) | Daniel Jurafsky and James H. Martin | Selected chapters on language models, transformers, information retrieval, and evaluation. | Free online draft; chapter organization may change. |

## Overarching resources

- [Hugging Face LLM course](https://huggingface.co/learn/llm-course/en/chapter1/1) — Free course; begin with transformer and tokenizer lessons. Local examples require Python and model downloads.
- [Anthropic: Building effective agents](https://www.anthropic.com/research/building-effective-agents) — Free illustrated guide to choosing simple workflows and bounded autonomy.
- [Hamel Husain: Your AI product needs evals](https://hamel.dev/blog/posts/evals/) — Free worked introduction to inspecting traces and building task-specific evaluation.

## Related tracks

- [High-level system design](/designing-and-operating-systems/high-level-system-design/) for distributed boundaries and failure handling.
- [Security, privacy, and trust](/designing-and-operating-systems/security-privacy-and-trust/) for shared security foundations.
- [Performance and efficiency](/designing-and-operating-systems/performance-and-efficiency/) for measurement and optimization.
- [Delivery, testing, and platform engineering](/designing-and-operating-systems/delivery-testing-and-platform/) for controlled releases and operations.

_Resources reviewed: December 12, 2026._
