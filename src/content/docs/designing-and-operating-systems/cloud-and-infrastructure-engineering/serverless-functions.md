---
title: "Serverless functions and event-driven execution"
description: "Choose function runtimes deliberately and account for invocation, concurrency, and retries."
sidebar:
  order: 5
---

## What it is

Function platforms allocate execution environments to incoming invocations and manage much of the server fleet. Functions commonly integrate with HTTP, queues, storage events, and schedules. The environment may be reused, but developers should not rely on its persistence for correctness.

Cold starts, concurrency limits, execution limits, delivery guarantees, and downstream capacity shape design. Pricing usually follows consumption, which can benefit intermittent workloads but does not guarantee low cost at sustained load.

## Why it matters

Choose function runtimes deliberately and account for invocation, concurrency, and retries.

## What to know

- [ ] Invocation sources, triggers, synchronous and asynchronous outcomes
- [ ] Initialization, environment reuse, cold starts, and state
- [ ] Concurrency quotas, timeouts, and event retries
- [ ] Idempotency, poison events, dead-letter handling, and observability
- [ ] Consumption pricing, operational boundaries, and alternatives

## Depth and priority

**Depth:** Apply. **Priority:** Core for this track. **Prerequisites:** Cloud models; event delivery and idempotency.

## Learn

Start with the highlighted pick, then use the other resources to close specific gaps in **What to know**. You do not need to finish them all.

- **Start with this · Read · guide:** [AWS: What is AWS Lambda?](https://docs.aws.amazon.com/lambda/latest/dg/welcome.html) — Read the function/event, runtime, and scaling model.
- **Watch · YouTube:** [IBM Technology: What is Serverless?](https://www.youtube.com/watch?v=vxJobGtqKVM) — Compare operational abstraction and event-driven execution with server-based hosting.
- **Watch · YouTube:** [IBM Technology: What is FaaS?](https://www.youtube.com/watch?v=EOIja7yFScs) — Follow a function invocation and understand consumption and lifecycle assumptions.
- **Read · guide:** [AWS: Execution environment lifecycle](https://docs.aws.amazon.com/lambda/latest/dg/web-functions-env-lifecycle.html) — Study initialization, invocation, reuse, and shutdown.
- **Read · guide:** [Microsoft: Azure Functions scale and hosting](https://learn.microsoft.com/en-us/azure/azure-functions/functions-scale) — Compare hosting plans and scaling responsibility.
- **Read · guide:** [Microsoft: Event-driven scaling in Azure Functions](https://learn.microsoft.com/en-us/azure/azure-functions/event-driven-scaling) — Study triggers, scaling boundaries, and cold starts.
- **Read · guide:** [AWS Builders' Library: Making retries safe with idempotent APIs](https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/) — Apply idempotency to repeated event delivery and unknown outcomes.
- **Read · guide:** [Microsoft: Choose an Azure compute service](https://learn.microsoft.com/en-us/azure/architecture/guide/technology-choices/compute-decision-tree) — Use the decision tree for management, workload, and scaling choices; abstract the provider-specific product labels.

## Practice

- Compare a function and a long-running service for a bursty image-processing job including failures and retry behavior.
- Design a handler that tolerates duplicate events and respects a downstream concurrency limit.

## Readiness check

Explain when a function is a poor choice and how you would verify correctness under cold starts and repeated delivery.

## Related topics

- [Cloud computing and service models](/designing-and-operating-systems/cloud-and-infrastructure-engineering/cloud-service-models/)
- [Autoscaling, elasticity, and load distribution](/designing-and-operating-systems/cloud-and-infrastructure-engineering/autoscaling-and-elasticity/)
- [Managed container platforms and orchestration choices](/designing-and-operating-systems/cloud-and-infrastructure-engineering/managed-container-platforms/)

[Back to Cloud and infrastructure engineering](/designing-and-operating-systems/cloud-and-infrastructure-engineering/)
