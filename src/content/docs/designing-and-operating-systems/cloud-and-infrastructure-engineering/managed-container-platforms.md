---
title: "Managed container platforms and orchestration choices"
description: "Choose managed container hosting or orchestration based on workload and operational responsibility."
sidebar:
  order: 6
---

## What it is

Managed container services can run an image as a service, job, or scheduled task, or provide a hosted orchestrator such as Kubernetes. Providers differ in control-plane ownership, worker management, network features, scale-to-zero behavior, and supported workload models.

A standardized image does not standardize every dependency: identity, persistent volumes, routing, deployment, and telemetry still need design. Choose the simplest platform that meets requirements rather than selecting Kubernetes by default.

## Why it matters

Choose managed container hosting or orchestration based on workload and operational responsibility.

## What to know

- [ ] Container image versus running workload; service versus job
- [ ] Managed control plane versus managed worker capacity
- [ ] Requests, limits, concurrency, scale-to-zero, and placement
- [ ] Ingress, workload identity, persistent data, and lifecycle
- [ ] Operational ownership and portability tradeoffs

## Depth and priority

**Depth:** Defend. **Priority:** Role-dependent. **Prerequisites:** Containers and virtual machines; cloud service models.

## Learn

Start with the highlighted pick, then use the other resources to close specific gaps in **What to know**. You do not need to finish them all.

- **Start with this · Read · guide:** [Microsoft: Comparing AKS with other Azure container options](https://learn.microsoft.com/en-ca/azure/aks/compare-container-options-with-aks) — Compare managed orchestration, container hosting, and ownership.
- **Watch · YouTube:** [Run containerized workloads on IBM Cloud Code Engine](https://www.youtube.com/watch?v=x9ZTBQZGQ_0) — Use a managed container example to reason about what the provider owns.
- **Watch · YouTube:** [ByteByteGo: Kubernetes Explained in 6 Minutes](https://www.youtube.com/watch?v=TlHvYWVUZyc) — Identify controller, pod, and service responsibilities.
- **Read · guide:** [Google Cloud: What is Cloud Run?](https://docs.cloud.google.com/run/docs/overview/what-is-cloud-run) — Distinguish service and job execution models.
- **Read · guide:** [AWS: What is Amazon Elastic Container Service?](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/Welcome.html) — Identify the managed scheduler, workload definitions, and compute choices.
- **Read · guide:** [Kubernetes: Components](https://kubernetes.io/docs/concepts/overview/components/) — Find the control-plane and worker responsibilities behind hosted Kubernetes.
- **Read · guide:** [Kubernetes: Resource management for Pods and containers](https://kubernetes.io/docs/concepts/configuration/manage-resources-containers/) — Read requests and limits; connect workload demand with placement.
- **Read · guide:** [Google Cloud: About instance autoscaling in Cloud Run services](https://docs.cloud.google.com/run/docs/about-instance-autoscaling) — Compare request concurrency, minimum instances, and scaling controls.

## Practice

- Compare managed container hosting and Kubernetes for a small HTTP service plus nightly job.
- Draw responsibility boundaries for control plane, workers, image security, deployment and monitoring.

## Readiness check

Defend a hosting choice and explain what would justify moving to a more customizable orchestration platform.

## Related topics

- [Virtual machines, instance types, and machine images](/designing-and-operating-systems/cloud-and-infrastructure-engineering/virtual-machines-and-images/)
- [Serverless functions and event-driven execution](/designing-and-operating-systems/cloud-and-infrastructure-engineering/serverless-functions/)
- [Orchestration: desired state and reconciliation](/designing-and-operating-systems/delivery-testing-and-platform/orchestration/)

[Back to Cloud and infrastructure engineering](/designing-and-operating-systems/cloud-and-infrastructure-engineering/)
