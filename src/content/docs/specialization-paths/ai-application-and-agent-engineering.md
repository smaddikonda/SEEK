---
title: "AI application and agent engineering"
description: "Models, RAG, agent protocols, frameworks, evaluation, security, and production operations."
sidebar:
  order: 1
---

Build AI applications whose behavior, authority, failure recovery, and operating cost can be demonstrated. This track contains **48 implemented topics** covering model use, knowledge systems, agents, interoperability, frameworks, evaluation, security, and deployment. Every topic includes at least eight focused resources, two useful videos, practical exercises, and an observable readiness check.

## How to use this track

Start with a small document assistant, a deterministic baseline, and a labeled evaluation set. Add tools and autonomous loops only when the task needs them. The fundamentals are core; protocols, individual frameworks, multimodal work, and deployment choices are role-dependent. Learn the transferable concept, then implement the same task using one appropriate stack.

For every SDK, protocol, and runtime exercise, record the package and schema versions you actually use. Older videos teach ideas but may show incompatible APIs. Protocol support, licensing, deployment requirements, and hosting costs need checking against the selected release.

## Coverage map

The track connects application behavior with interoperability and production platform responsibilities. Registries, gateways, and runtimes are separate concerns even when a product bundles them.

| Area | Explicit coverage |
|---|---|
| Model use | Prompting, context/memory, tokens, embeddings, inference, structured output, model selection/adaptation, multimodal inputs |
| RAG | Ingestion/freshness, vector indexing, chunking, hybrid search, reranking, citations, advanced and agentic retrieval |
| Agent behavior | Tools, workflows, persistent state, stopping, skills, sandboxing, multi-agent coordination |
| Interoperability | MCP, A2A, A2UI, AG-UI; identity, lifecycle, UI rendering, and version compatibility |
| Frameworks/platforms | Strands, CrewAI, LangChain/LangGraph, Langfuse; workload-based comparison and alternatives |
| Evaluation | Datasets, calibrated judges, retrieval/answer metrics, tool/trajectory/session checks, environment outcomes, repeated trials, release regressions |
| Agent platform | Registries, capability discovery, publication governance, agent/tool gateways, policy enforcement, and integration failure recovery |
| Production | Identity, injection/leakage defenses, guardrails, human control, telemetry, caching, routing, latency, cost, deployment/runtimes |

## Protocols, frameworks, and runtimes

These layers solve different problems and can coexist in one application.

| Layer | Examples | Responsibility |
|---|---|---|
| Tool/context integration | [MCP](/specialization-paths/ai-application-and-agent-engineering/model-context-protocol/) | Discover and invoke tools; expose resources and prompts |
| Independent agent services | [A2A](/specialization-paths/ai-application-and-agent-engineering/a2a-protocol/) | Discover capabilities; exchange messages, tasks, and artifacts |
| Capability catalog | [Registries and discovery](/specialization-paths/ai-application-and-agent-engineering/agent-registries-and-discovery/) | Publish, curate, find, and retire capability metadata |
| Invocation mediation | [Agent and tool gateways](/specialization-paths/ai-application-and-agent-engineering/agent-and-tool-gateways/) | Route calls, aggregate tools, enforce policy, and preserve protocol behavior |
| Declarative interface content | [A2UI](/specialization-paths/ai-application-and-agent-engineering/a2ui-and-generative-interfaces/) | Describe UI using supported components and data |
| Interactive application events | [AG-UI](/specialization-paths/ai-application-and-agent-engineering/agent-ui-streaming/) | Stream run, message, tool, and shared-state updates |
| Agent/workflow implementation | [Strands](/specialization-paths/ai-application-and-agent-engineering/strands-agents/), [CrewAI](/specialization-paths/ai-application-and-agent-engineering/crewai/), [LangChain/LangGraph](/specialization-paths/ai-application-and-agent-engineering/langchain-and-langgraph/) | Implement tool loops, state, delegation, and control flow |
| Observability/evaluation platform | [Langfuse](/specialization-paths/ai-application-and-agent-engineering/langfuse/) | Connect traces, prompts, datasets, experiments, and scores |
| Hosting/runtime | [AgentCore and deployment alternatives](/specialization-paths/ai-application-and-agent-engineering/deployment-and-agent-runtimes/) | Operate authenticated, isolated, observable execution |

None of these layers grants application-level permission merely because a request conforms to its protocol or schema.

## Topics

### Model foundations and adaptation

| Topic | Focus | Depth / priority |
|---|---|---|
| [Model fundamentals](/specialization-paths/ai-application-and-agent-engineering/model-fundamentals/) | A realistic model mental model prevents unsuitable tasks and unsupported trust. | Explain / Core |
| [Tokens and context](/specialization-paths/ai-application-and-agent-engineering/tokens-and-context/) | Overflow, truncation, and misplaced evidence can silently change application behavior. | Implement / Core |
| [Prompt engineering](/specialization-paths/ai-application-and-agent-engineering/prompt-engineering/) | Clear instructions need evidence of improvement, not confidence in a preferred wording. | Implement / Core |
| [Context engineering and memory](/specialization-paths/ai-application-and-agent-engineering/context-engineering-and-memory/) | More context can add distraction, stale beliefs, private data, and storage obligations. | Implement / Core |
| [Embeddings](/specialization-paths/ai-application-and-agent-engineering/embeddings/) | Poor model or distance choices undermine every downstream retrieval step. | Implement / Core |
| [Inference](/specialization-paths/ai-application-and-agent-engineering/inference/) | API integration and self-hosting both require explicit latency and capacity assumptions. | Implement / Core |
| [Structured outputs](/specialization-paths/ai-application-and-agent-engineering/structured-outputs/) | Machine-readable output needs a reliable failure path before it reaches business logic. | Implement / Core |
| [Model selection and adaptation](/specialization-paths/ai-application-and-agent-engineering/model-selection-and-adaptation/) | Training is costly when the real problem is missing context or an unclear task contract. | Defend / Role-dependent |
| [Multimodal applications](/specialization-paths/ai-application-and-agent-engineering/multimodal-applications/) | A correct text pipeline can still miss a chart, spoken qualifier, or short video event. | Implement / Role-dependent |

### RAG and knowledge systems

| Topic | Focus | Depth / priority |
|---|---|---|
| [Retrieval-augmented generation (RAG)](/specialization-paths/ai-application-and-agent-engineering/retrieval/) | An answer cannot reliably use a fact the retrieval pipeline never supplies. | Implement / Core |
| [Document ingestion and freshness](/specialization-paths/ai-application-and-agent-engineering/document-ingestion-and-freshness/) | A stale or incorrectly parsed corpus can produce confidently wrong answers even with good retrieval. | Implement / Core |
| [Chunking](/specialization-paths/ai-application-and-agent-engineering/chunking/) | Splitting a requirement from its exception can make retrieved evidence misleading. | Implement / Core |
| [Vector indexing and search](/specialization-paths/ai-application-and-agent-engineering/vector-indexing-and-search/) | An embedding model alone does not provide a reliable, permission-aware search service. | Implement / Role-dependent |
| [Hybrid search](/specialization-paths/ai-application-and-agent-engineering/hybrid-search/) | Exact identifiers and paraphrases often need different retrieval signals. | Implement / Core |
| [Reranking](/specialization-paths/ai-application-and-agent-engineering/reranking/) | Better ordering can improve evidence quality without repairing missing candidates. | Implement / Core |
| [Advanced and agentic RAG](/specialization-paths/ai-application-and-agent-engineering/advanced-and-agentic-rag/) | More retrieval steps only help when they resolve measured failures within cost and latency limits. | Implement / Role-dependent |

### Agents and execution

| Topic | Focus | Depth / priority |
|---|---|---|
| [Tool calling](/specialization-paths/ai-application-and-agent-engineering/tool-calling/) | Tools turn unreliable text into potential side effects and therefore require firm execution boundaries. | Implement / Core |
| [Workflow orchestration](/specialization-paths/ai-application-and-agent-engineering/workflow-orchestration/) | Retries and partial failures must preserve the intended business process. | Implement / Core |
| [Agent state and termination](/specialization-paths/ai-application-and-agent-engineering/agent-state-and-termination/) | An agent that cannot stop predictably can waste resources or repeat harmful actions. | Implement / Core |
| [Agent skills and sandboxed execution](/specialization-paths/ai-application-and-agent-engineering/agent-skills-and-sandboxed-execution/) | Loading a useful-looking skill must not silently grant access to private data or unrestricted execution. | Implement / Role-dependent |
| [Multi-agent coordination](/specialization-paths/ai-application-and-agent-engineering/multi-agent-coordination/) | Parallel agents can duplicate work, lose context, or amplify correlated mistakes. | Defend / Role-dependent |

### Protocols and agent interfaces

| Topic | Focus | Depth / priority |
|---|---|---|
| [Model Context Protocol (MCP)](/specialization-paths/ai-application-and-agent-engineering/model-context-protocol/) | Standard tool integration needs explicit discovery, transport, identity, and error behavior. | Implement / Role-dependent |
| [Agent2Agent protocol (A2A)](/specialization-paths/ai-application-and-agent-engineering/a2a-protocol/) | Interoperable delegation still needs identity, lifecycle management, and a contract for partial results. | Implement / Role-dependent |
| [Agent registries and discovery](/specialization-paths/ai-application-and-agent-engineering/agent-registries-and-discovery/) | Find compatible, approved capabilities and handle stale metadata and revocation. | Implement / Role-dependent |
| [Agent and tool gateways](/specialization-paths/ai-application-and-agent-engineering/agent-and-tool-gateways/) | Mediate calls with scoped identity, protocol-aware routing, and bounded failures. | Implement / Role-dependent |
| [A2UI and generative interfaces](/specialization-paths/ai-application-and-agent-engineering/a2ui-and-generative-interfaces/) | A useful agent interface must preserve application security, accessibility, and predictable user control. | Implement / Role-dependent |
| [Agent–UI streaming (AG-UI)](/specialization-paths/ai-application-and-agent-engineering/agent-ui-streaming/) | A streaming chat demo can conceal lost state, incomplete tools, and failed or duplicated actions. | Implement / Role-dependent |

### Frameworks and developer platforms

| Topic | Focus | Depth / priority |
|---|---|---|
| [Agent framework selection](/specialization-paths/ai-application-and-agent-engineering/framework-selection/) | A feature matrix is useful only when backed by a workload and failure tests. | Defend / Role-dependent |
| [Strands Agents](/specialization-paths/ai-application-and-agent-engineering/strands-agents/) | A short agent definition still needs production controls and tests. | Implement / Role-dependent |
| [CrewAI](/specialization-paths/ai-application-and-agent-engineering/crewai/) | Role descriptions alone do not define reliable coordination or recovery. | Implement / Role-dependent |
| [LangChain and LangGraph](/specialization-paths/ai-application-and-agent-engineering/langchain-and-langgraph/) | Framework selection should match control-flow and recovery needs rather than a library’s popularity. | Implement / Role-dependent |
| [Langfuse](/specialization-paths/ai-application-and-agent-engineering/langfuse/) | A platform dashboard must support concrete diagnosis and release decisions. | Implement / Role-dependent |

### Evaluation and change

| Topic | Focus | Depth / priority |
|---|---|---|
| [Evaluation datasets](/specialization-paths/ai-application-and-agent-engineering/evaluation-datasets/) | A convenient test set can conceal the failures users actually encounter. | Implement / Core |
| [Quality measurement](/specialization-paths/ai-application-and-agent-engineering/quality-measurement/) | An attractive aggregate score can hide severe errors or unreliable judging. | Defend / Core |
| [Agentic evaluation](/specialization-paths/ai-application-and-agent-engineering/agentic-evaluation/) | Agents can claim completion after incorrect tool calls or failed external effects. | Implement / Core |
| [Model changes](/specialization-paths/ai-application-and-agent-engineering/model-changes/) | A nominal upgrade can regress tools, refusals, latency, or uncommon user tasks. | Defend / Core |
| [Hallucination handling](/specialization-paths/ai-application-and-agent-engineering/hallucination-handling/) | Plausible invented details can survive both schema validation and superficial review. | Implement / Core |

### Security and human control

| Topic | Focus | Depth / priority |
|---|---|---|
| [Prompt injection](/specialization-paths/ai-application-and-agent-engineering/prompt-injection/) | Instruction-following models may mistake attacker-controlled data for authorized commands. | Implement / Core |
| [Permissions](/specialization-paths/ai-application-and-agent-engineering/permissions/) | A model selecting a resource or action does not establish the caller’s authority. | Implement / Core |
| [Data leakage](/specialization-paths/ai-application-and-agent-engineering/data-leakage/) | A private datastore provides little protection if its contents enter an unrestricted prompt or log. | Implement / Core |
| [Guardrails and output safety](/specialization-paths/ai-application-and-agent-engineering/guardrails-and-output-safety/) | A syntactically valid response can become dangerous when rendered or executed downstream. | Implement / Core |
| [Human oversight](/specialization-paths/ai-application-and-agent-engineering/human-oversight/) | A nominal approval step is ineffective if reviewers cannot understand or stop the action. | Defend / Core |

### Production operations

| Topic | Focus | Depth / priority |
|---|---|---|
| [Observability](/specialization-paths/ai-application-and-agent-engineering/observability/) | A successful HTTP response can still contain a failed task or unsupported answer. | Implement / Core |
| [Latency](/specialization-paths/ai-application-and-agent-engineering/latency/) | Streaming can hide waiting without reducing the time needed for a useful outcome. | Implement / Core |
| [Cost](/specialization-paths/ai-application-and-agent-engineering/cost/) | A cheaper model call can increase total spend through retries and incorrect work. | Defend / Core |
| [Caching](/specialization-paths/ai-application-and-agent-engineering/caching/) | Unsafe reuse can return stale or unauthorized answers even when it saves compute. | Implement / Core |
| [Routing](/specialization-paths/ai-application-and-agent-engineering/routing/) | A route that reduces cost can silently harm difficult or sensitive requests. | Defend / Core |
| [Deployment and agent runtimes](/specialization-paths/ai-application-and-agent-engineering/deployment-and-agent-runtimes/) | An agent that works locally can fail under concurrent sessions, expired credentials, or long-running tasks. | Defend / Role-dependent |

## Suggested route

1. **Build a baseline:** Models, tokens, prompts, context, and structured outputs; compare model choice with retrieval or adaptation.
2. **Ground answers:** Ingest documents, build RAG, measure retrieval and answer quality, then test advanced retrieval against the baseline.
3. **Control actions:** Tools, workflows, state, termination, memory, skills, sandboxing, and human review.
4. **Connect boundaries:** MCP for tools, A2A for remote agents, A2UI for interface descriptions, AG-UI for interactive execution events. Use a registry when capability catalogs outgrow fixed configuration and a gateway when invocation mediation is justified. Implement only the boundaries your application needs.
5. **Choose a stack:** Compare a direct SDK baseline with Strands, CrewAI, or LangChain/LangGraph. Use Langfuse or another platform to connect traces and evaluations.
6. **Prove and operate:** Test agent outcomes and safety, rehearse failures and model changes, then deploy with scoped identity, isolation, telemetry, budgets, and rollback.

## Ecosystem alternatives and scope

The named framework pages are practical implementations, not an exhaustive ranking. Evaluate alternatives using the same workload, held-out cases, recovery checks, and operational constraints.

| Alternative | Useful scope | Free starting resource |
|---|---|---|
| Google ADK | Agent, tool, runner, and service integration | [Get started](https://google.github.io/adk-docs/get-started/) |
| Pydantic AI | Typed dependencies, results, and agent tools | [Agents guide](https://ai.pydantic.dev/agents/) |
| LlamaIndex | Ingestion, document retrieval, and query composition | [Ingestion pipeline](https://docs.llamaindex.ai/en/stable/module_guides/loading/ingestion_pipeline/) |
| Haystack | Explicit retrieval and generation pipelines | [First RAG pipeline](https://haystack.deepset.ai/tutorials/27_first_rag_pipeline) |
| DSPy | Programmatic optimization of LM pipelines | [Getting started](https://dspy.ai/current/tutorials/) |
| Microsoft Agent Framework | Agent workflows and integrations | [Overview](https://learn.microsoft.com/en-us/agent-framework/overview/) |
| LangSmith | Tracing and evaluation in the LangChain ecosystem | [Evaluation concepts](https://docs.langchain.com/langsmith/evaluation-concepts) |

Pretraining large models, distributed training infrastructure, reinforcement-learning research, and specialized robotics are outside this application-engineering track. Fine-tuning appears as a model-adaptation decision with an introductory implementation route. Expand a specialization when a concrete role requires more depth.

## Track self-assessment

- **Conceptual understanding:** Distinguish retrieval from generation, schema validity from correctness, skills from tools, agent orchestration from interoperability, and SDKs from hosting.
- **Hands-on ability:** Build grounded answers, scoped tools, bounded agent execution, interoperable boundaries, useful interfaces, and trace-linked evaluations.
- **Experience evidence:** Present held-out results, inspected failures, adversarial tests, and measured quality/cost/latency tradeoffs. Label practice outcomes and untested production assumptions honestly.

## Track readiness

Demonstrate a document assistant with fresh permissioned evidence, validated outputs, a reviewed consequential tool, and a bounded loop. Evaluate no-answer, multi-turn, adversarial, cross-tenant, tool-failure, and repeated-run cases against environment state. Implement one necessary interoperability boundary and explain the others. Compare frameworks and a model change on the same cases; show traces, deployment isolation, cancellation, cost, and rollback.

## Books for this track

Optional deeper companions; each topic provides a free learning route.

| Book | Author | Purpose | Access |
|---|---|---|---|
| [AI Engineering](https://huyenchip.com/books/) | Chip Huyen | Application evaluation, retrieval, inference, and production tradeoffs. | Paid book; author essays are free. |
| [Hands-On Large Language Models](https://www.llm-book.com/) | Jay Alammar and Maarten Grootendorst | Illustrated explanations of embeddings, transformers, semantic search, and generation. | Paid book; companion code is free. |
| [Build a Large Language Model (From Scratch)](https://sebastianraschka.com/llms-from-scratch/) | Sebastian Raschka | Optional implementation depth for tokenization, attention, and model training. | Paid book; companion code is free. |
| [Speech and Language Processing](https://web.stanford.edu/~jurafsky/slp3/) | Daniel Jurafsky and James H. Martin | Selected chapters on language models, transformers, information retrieval, and evaluation. | Free online draft; chapter organization may change. |

## Overarching resources

- [Hugging Face LLM course](https://huggingface.co/learn/llm-course/en/chapter1/1) — Free model/tokenizer foundations and worked examples.
- [Anthropic: Building effective agents](https://www.anthropic.com/research/building-effective-agents) — Free patterns for simple workflows and bounded autonomy.
- [Hamel Husain: Your AI product needs evals](https://hamel.dev/blog/posts/evals/) — Free worked introduction to inspecting failures and building task-specific checks.

## Related tracks

Use [high-level system design](/designing-and-operating-systems/high-level-system-design/), [security, privacy, and trust](/designing-and-operating-systems/security-privacy-and-trust/), [performance and efficiency](/designing-and-operating-systems/performance-and-efficiency/), and [delivery, testing, and platform engineering](/designing-and-operating-systems/delivery-testing-and-platform/) for shared foundations. Use [frontend engineering and user experience](/specialization-paths/frontend-engineering-and-ux/) for browser behavior, interface architecture, accessibility, and performance.

_Coverage and resources reviewed: December 18, 2026._

## Connected track

- [Machine learning engineering and MLOps](/specialization-paths/machine-learning-engineering-and-mlops/)
