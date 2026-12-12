---
title: "13. Delivery, testing, and platform engineering"
description: "Shipping changes safely and building the platform others build on."
sidebar:
  order: 5
---

Shipping changes safely and building the platform others build on.

:::note[Status]
Concept inventory only. Priority, depth, resources, practice prompts, and readiness checks are added per topic during curation.
:::

## Concept inventory

Aim for conceptual familiarity across these areas, then choose hands-on depth according to your role. Operating a production cluster or mesh is a specialist responsibility, not a prerequisite for understanding its purpose.

### Build and package

- [ ] Reproducible builds and dependency management
- [ ] Containerization: containers versus virtual machines
- [ ] Docker: images, containers, Dockerfiles, and build contexts
- [ ] Image layers, caching, multi-stage builds, tags, and digests
- [ ] OCI image/runtime concepts and container registries
- [ ] Isolation: namespaces, cgroups, and the shared kernel
- [ ] Container networking, ports, volumes, and persistent data
- [ ] Resource limits, process lifecycle, signals, and graceful shutdown
- [ ] Rootless/non-root execution, least privilege, image scanning, and supply-chain controls
- [ ] Environment consistency and local multi-service development

### Deploy and orchestrate

- [ ] CI/CD and infrastructure as code
- [ ] Test pyramids and alternatives
- [ ] Unit, integration, contract, and end-to-end testing
- [ ] Deterministic testing
- [ ] Feature flags, deployment strategies, rollback, and database compatibility
- [ ] Orchestration: desired state, reconciliation, scheduling, and recovery
- [ ] Kubernetes: control plane, worker nodes, pods, and controllers
- [ ] Deployments, ReplicaSets, StatefulSets, DaemonSets, Jobs, and CronJobs
- [ ] Configuration management, ConfigMaps, Secrets, and access controls
- [ ] Resource requests/limits, quotas, placement, affinity, and disruption budgets
- [ ] Startup, readiness, and liveness probes
- [ ] Autoscaling, rollout, rollback, and safe termination
- [ ] Persistent volumes, storage classes, and stateful workload tradeoffs
- [ ] Multi-tenancy, namespaces, RBAC, and workload isolation

### Service connectivity

- [ ] Service discovery, Kubernetes Services, DNS, ingress, and gateways
- [ ] Load balancing and network policies
- [ ] Service mesh: purpose, applicability, and operational costs
- [ ] Control plane versus data plane
- [ ] Sidecar and sidecarless/ambient approaches
- [ ] Workload identity, mutual TLS, and certificate lifecycle
- [ ] Traffic splitting, routing policies, retries, timeouts, and retry amplification
- [ ] Dependency isolation, telemetry, and debugging cross-service failures
- [ ] Choosing between application libraries, gateways, and a mesh

### Developer platforms

- [ ] Developer experience, self-service workflows, and paved paths
- [ ] Templates, platform APIs, and policy enforcement
- [ ] Platform adoption, documentation, and feedback loops
- [ ] Ownership boundaries and support responsibilities
- [ ] Build-versus-buy decisions and platform operating cost

For failure-handling mechanisms, see [Distributed systems](/technical-foundations/distributed-systems/). For rollout and incident outcomes, see [Reliability and production operations](/designing-and-operating-systems/reliability-and-operations/). Apply platform choices in [system design](/designing-and-operating-systems/high-level-system-design/); the [reading lists](/further-reading/) include cluster-management papers and production case studies.

## Topic pages

_Not yet written. See the [pilot plan](/start-here/build-plan/)._

## Track readiness

_To be defined: observable evidence that a reader has covered this track._
