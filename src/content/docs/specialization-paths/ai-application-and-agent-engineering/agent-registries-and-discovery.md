---
title: "Agent registries and discovery"
description: "Find compatible agents and tools without confusing catalog visibility with permission to execute."
sidebar:
  order: 47
---

## What it is

A registry catalogs agents, MCP servers, tools, or skills. Discovery locates candidates and inspects their contracts; selection chooses a suitable capability. A gateway handles invocation traffic. These responsibilities can share a product but remain distinct.

## Why it matters

Hard-coded endpoints become brittle as teams publish overlapping capabilities, change versions, or retire agents. Unfiltered discovery can expose private metadata or recommend unapproved services.

## What to know

- [ ] Compare configured endpoints, well-known Agent Cards, curated catalogs, and federated registries. A2A discovery does not mandate a universal registry API.
- [ ] Distinguish MCP server metadata from live tool enumeration and A2A agent skills from executable skill packages.
- [ ] Catalog owner, endpoint, protocol/schema version, capability, authentication requirements, data classification, approval status, and lifecycle state; keep credentials outside metadata.
- [ ] Separate inventory collection, human browsing, and runtime semantic discovery. Filter by tenant, permissions, compatibility, and policy before ranking a bounded candidate set.
- [ ] Verify publisher provenance and endpoint ownership; a listing or similarity score proves neither trust nor task suitability.
- [ ] Define publication review, version pinning, refresh/TTL, health checks, deprecation, revocation, and cache invalidation. Cached discovery must not bypass invocation authorization.

## Depth and priority

**Depth:** Implement. **Priority:** Role-dependent. **Prerequisites:** MCP, A2A, and permissions.

## Learn

Start with discovery strategies, then implement a small private catalog. Pin protocol versions; older videos explain concepts rather than current APIs.

- **Start with this · Guide:** [A2A: Agent discovery](https://a2a-protocol.org/latest/topics/agent-discovery/) — Compare well-known, curated, and private discovery.
- **Tutorial:** [A2A: Agent skills and card](https://a2a-protocol.org/latest/tutorials/python/3-agent-skills-and-card/) — Describe a service contract.
- **Overview:** [MCP Registry](https://modelcontextprotocol.io/registry/about) — Separate metadata from hosted code and execution.
- **Article:** [Introducing the MCP Registry](https://blog.modelcontextprotocol.io/posts/2025-09-08-mcp-registry-preview/) — Understand publishing and downstream curation.
- **Implementation guide:** [Registry aggregators](https://modelcontextprotocol.io/registry/registry-aggregators) — Explore consuming and curating metadata.
- **Comparison:** [AWS Agent Registry](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/registry.html) — Map a managed catalog to the same responsibilities; optional hosted costs.
- **YouTube video:** [Google Cloud: A2A and Agent Registry](https://www.youtube.com/watch?v=-MME36Ft9Gc) — Watch cards, registration, and dynamic discovery; separate concepts from Google-specific setup.
- **YouTube video:** [Solo.io: Adopting MCP at scale](https://www.youtube.com/watch?v=iKC71inhfNI) — Compare registry, multiplexing, and invocation responsibilities.

## Practice

- Catalog three services, including incompatible and deprecated versions; discover only approved candidates for one tenant.
- Retire an endpoint and revoke access while a client holds cached metadata.
- Compare fixed configuration with catalog search for a five-service application.

## Readiness check

Show discovery results, exclusion reasons, version selection, and traces proving a stale listing cannot authorize a revoked invocation.

## Related topics

- [A2A](/specialization-paths/ai-application-and-agent-engineering/a2a-protocol/)
- [MCP](/specialization-paths/ai-application-and-agent-engineering/model-context-protocol/)
- [Agent and tool gateways](/specialization-paths/ai-application-and-agent-engineering/agent-and-tool-gateways/)

[Back to AI application and agent engineering](/specialization-paths/ai-application-and-agent-engineering/)
