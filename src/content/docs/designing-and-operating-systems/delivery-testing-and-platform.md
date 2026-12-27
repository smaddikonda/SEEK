---
title: "Delivery, testing, and platform engineering"
description: "Build trustworthy artifacts, test useful behavior, deliver safely, and operate developer platforms."
sidebar:
  order: 5
---

This track follows software from declared build inputs through tests, deployment, connectivity, and the platform experience that supports its teams. It covers **39 topics in four areas**.

Aim for conceptual familiarity across the track, then choose implementation depth according to your role. Understanding why orchestration or a mesh exists does not require operating a production cluster. Each topic includes a definition, checklist, learning links, three practice scenarios, and an observable readiness check.

## Topic pages

### Build and package

| Topic | Focus | Depth | Priority |
|---|---|---|---|
| [Reproducible builds and dependency management](/designing-and-operating-systems/delivery-testing-and-platform/reproducible-builds/) | Declared inputs, toolchain/platform identity, lockfiles, and transitive dependencies | Apply | Core |
| [Containers versus virtual machines](/designing-and-operating-systems/delivery-testing-and-platform/containers-versus-vms/) | Processes/shared kernel versus guest kernels/hypervisors | Explain | Core |
| [Docker images, containers, Dockerfiles, and build contexts](/designing-and-operating-systems/delivery-testing-and-platform/docker-fundamentals/) | Image/container/build context/Dockerfile and registry roles | Implement | Core |
| [Image layers, caching, multi-stage builds, tags, and digests](/designing-and-operating-systems/delivery-testing-and-platform/image-layers-and-digests/) | Layers, manifests/indexes, configuration, tags, digests, and platforms | Implement | Core |
| [OCI image/runtime concepts and container registries](/designing-and-operating-systems/delivery-testing-and-platform/oci-and-registries/) | OCI image/runtime/distribution scopes and runtime interoperability | Apply | Role-dependent |
| [Namespaces, cgroups, and the shared kernel](/designing-and-operating-systems/delivery-testing-and-platform/namespaces-and-cgroups/) | Namespace types, resource views, user mapping, and host integration | Apply | Role-dependent |
| [Container networking, ports, volumes, and persistent data](/designing-and-operating-systems/delivery-testing-and-platform/container-networking-and-storage/) | Listen address, container/host ports, publishing, bridges, and DNS | Implement | Core |
| [Resource limits, signals, and graceful shutdown](/designing-and-operating-systems/delivery-testing-and-platform/container-lifecycle/) | Entrypoint/PID 1, exec versus shell wrappers, signals, and child reaping | Implement | Core |
| [Rootless execution and container supply-chain controls](/designing-and-operating-systems/delivery-testing-and-platform/container-supply-chain/) | Rootless daemon/runtime versus non-root application identity | Apply | Core |
| [Environment consistency and local multi-service development](/designing-and-operating-systems/delivery-testing-and-platform/local-development/) | Declared services, networks, volumes, configuration, versions, and seed data | Implement | Core |

### Deploy and orchestrate

| Topic | Focus | Depth | Priority |
|---|---|---|---|
| [CI/CD and infrastructure as code](/designing-and-operating-systems/delivery-testing-and-platform/ci-cd-and-iac/) | Integration/delivery/deployment distinctions; stages, gates, and feedback | Implement | Core |
| [Test pyramids and alternatives](/designing-and-operating-systems/delivery-testing-and-platform/test-strategy/) | Risk/invariant-based selection; pyramid and alternative portfolios | Defend | Core |
| [Unit, integration, contract, and end-to-end testing](/designing-and-operating-systems/delivery-testing-and-platform/test-levels/) | Scope and evidence of unit/integration/contract/end-to-end tests | Implement | Core |
| [Deterministic testing](/designing-and-operating-systems/delivery-testing-and-platform/deterministic-testing/) | Controlled clocks, randomness/seeds, locale, environment, and input data | Implement | Core |
| [Feature flags, deployment strategies, and compatibility](/designing-and-operating-systems/delivery-testing-and-platform/feature-flags-and-deployments/) | Deployment versus release; flags, cohorts, access, and retirement | Defend | Core |
| [Post-launch evaluation and product lifecycle management](/designing-and-operating-systems/delivery-testing-and-platform/product-lifecycle-and-post-launch-ownership/) | Own a delivered feature through improvement, maintenance, and responsible retirement. | Apply | Role-dependent |
| [Orchestration: desired state and reconciliation](/designing-and-operating-systems/delivery-testing-and-platform/orchestration/) | Desired/observed state, reconciliation loops, idempotence, and convergence | Explain | Core |
| [Kubernetes control plane, nodes, pods, and controllers](/designing-and-operating-systems/delivery-testing-and-platform/kubernetes-architecture/) | API server, state store, scheduler, controller manager, and node agents | Apply | Role-dependent |
| [Deployments, StatefulSets, DaemonSets, Jobs, and CronJobs](/designing-and-operating-systems/delivery-testing-and-platform/kubernetes-workloads/) | Deployment/ReplicaSet ownership and replaceable replicas | Apply | Role-dependent |
| [Configuration, ConfigMaps, Secrets, and access controls](/designing-and-operating-systems/delivery-testing-and-platform/configuration-and-secrets/) | ConfigMaps/Secrets, encoding versus encryption, and identity/RBAC access | Implement | Core |
| [Requests, limits, quotas, placement, and disruption budgets](/designing-and-operating-systems/delivery-testing-and-platform/resource-placement-and-disruption/) | Requests versus limits; CPU/memory behavior and scheduler accounting | Apply | Role-dependent |
| [Startup, readiness, and liveness probes](/designing-and-operating-systems/delivery-testing-and-platform/probes/) | Startup/readiness/liveness responsibilities and interactions | Implement | Core |
| [Autoscaling, rollout, rollback, and safe termination](/designing-and-operating-systems/delivery-testing-and-platform/autoscaling-and-safe-rollouts/) | Horizontal/vertical/node scaling concepts; signals, delays, limits, and stabilization | Defend | Role-dependent |
| [Persistent volumes and stateful workload tradeoffs](/designing-and-operating-systems/delivery-testing-and-platform/persistent-workloads/) | Volumes/PVCs/storage classes/provisioners; binding and lifecycle | Defend | Role-dependent |
| [Namespaces, RBAC, and workload isolation](/designing-and-operating-systems/delivery-testing-and-platform/workload-isolation/) | Namespace scope, API/RBAC identity, service accounts, and effective permissions | Defend | Role-dependent |

### Service connectivity

| Topic | Focus | Depth | Priority |
|---|---|---|---|
| [Service discovery, Services, DNS, ingress, and gateways](/designing-and-operating-systems/delivery-testing-and-platform/service-discovery-and-gateways/) | Service discovery, DNS, Services, EndpointSlices, and changing endpoints | Apply | Core |
| [Load balancing and network policies](/designing-and-operating-systems/delivery-testing-and-platform/network-policies/) | Endpoint eligibility, distribution scope, connection reuse, and traffic skew | Apply | Role-dependent |
| [Service mesh purpose and operational costs](/designing-and-operating-systems/delivery-testing-and-platform/service-mesh/) | Identity, encryption, routing, telemetry, policy, and their scopes | Explain | Core |
| [Control plane versus data plane](/designing-and-operating-systems/delivery-testing-and-platform/control-and-data-planes/) | Configuration/identity/topology authority versus live execution | Apply | Core |
| [Sidecar and sidecarless or ambient approaches](/designing-and-operating-systems/delivery-testing-and-platform/mesh-deployment-modes/) | Per-workload versus shared/node data-plane components | Apply | Role-dependent |
| [Workload identity, mutual TLS, and certificate lifecycle](/designing-and-operating-systems/delivery-testing-and-platform/mesh-identity/) | Workload identifiers, trust domains, issuers, attestation, and bootstrap | Apply | Role-dependent |
| [Traffic splitting, routing, retries, and timeouts](/designing-and-operating-systems/delivery-testing-and-platform/traffic-policies/) | Routing/splitting, cohorts, affinity, weights, and propagation | Defend | Core |
| [Dependency isolation, telemetry, and cross-service debugging](/designing-and-operating-systems/delivery-testing-and-platform/dependency-debugging/) | Application/proxy/node/network/dependency evidence and operation correlation | Implement | Core |
| [Choosing libraries, gateways, or a mesh](/designing-and-operating-systems/delivery-testing-and-platform/connectivity-selection/) | North-south versus east-west paths; library/gateway/mesh responsibilities | Defend | Core |

### Developer platforms

| Topic | Focus | Depth | Priority |
|---|---|---|---|
| [Developer experience, self-service, and paved paths](/designing-and-operating-systems/delivery-testing-and-platform/developer-experience/) | Developer journeys, user research, friction, cognitive load, and useful outcomes | Defend | Core |
| [Templates, platform APIs, and policy enforcement](/designing-and-operating-systems/delivery-testing-and-platform/platform-apis-and-policies/) | Scaffolding versus managed lifecycle; API contracts, versions, and status | Implement | Role-dependent |
| [Platform adoption, documentation, and feedback](/designing-and-operating-systems/delivery-testing-and-platform/platform-adoption/) | User segments, discovery, onboarding, examples, and task-oriented documentation | Apply | Core |
| [Ownership boundaries and support responsibilities](/designing-and-operating-systems/delivery-testing-and-platform/platform-ownership/) | Platform/product/consumer responsibilities and supported contracts | Defend | Core |
| [Build-versus-buy and platform operating cost](/designing-and-operating-systems/delivery-testing-and-platform/platform-build-versus-buy/) | Requirements and alternatives: build, open source, managed, or simpler workflow | Defend | Core |


Core identifies foundations for this track; role-dependent topics need deeper hands-on study when the platform is part of your work. The [topic format](/start-here/topic-format/) explains depth and priority labels.

## Product Engineer focus

Use these topics with the [Product Engineer roadmap](/start-here/tracks/#product-engineer) to connect engineering decisions to customer outcomes.

- [Post-launch evaluation and product lifecycle management](/designing-and-operating-systems/delivery-testing-and-platform/product-lifecycle-and-post-launch-ownership/)

## Suggested routes

For specialist test design and automation, continue with [Software testing and quality engineering](/designing-and-operating-systems/software-testing-and-quality-engineering/). The existing topics in this track remain the foundation.

- **Package a small service:** [Containers versus virtual machines](/designing-and-operating-systems/delivery-testing-and-platform/containers-versus-vms/) → [Docker images, containers, Dockerfiles, and build contexts](/designing-and-operating-systems/delivery-testing-and-platform/docker-fundamentals/) → [Reproducible builds and dependency management](/designing-and-operating-systems/delivery-testing-and-platform/reproducible-builds/) → [Image layers, caching, multi-stage builds, tags, and digests](/designing-and-operating-systems/delivery-testing-and-platform/image-layers-and-digests/) → [Container networking, ports, volumes, and persistent data](/designing-and-operating-systems/delivery-testing-and-platform/container-networking-and-storage/) → [Resource limits, signals, and graceful shutdown](/designing-and-operating-systems/delivery-testing-and-platform/container-lifecycle/) → [Environment consistency and local multi-service development](/designing-and-operating-systems/delivery-testing-and-platform/local-development/). Include [Rootless execution and container supply-chain controls](/designing-and-operating-systems/delivery-testing-and-platform/container-supply-chain/) and understand the limits of [Namespaces, cgroups, and the shared kernel](/designing-and-operating-systems/delivery-testing-and-platform/namespaces-and-cgroups/).
- **Establish reliable delivery evidence:** [Test pyramids and alternatives](/designing-and-operating-systems/delivery-testing-and-platform/test-strategy/) → [Unit, integration, contract, and end-to-end testing](/designing-and-operating-systems/delivery-testing-and-platform/test-levels/) → [Deterministic testing](/designing-and-operating-systems/delivery-testing-and-platform/deterministic-testing/) → [CI/CD and infrastructure as code](/designing-and-operating-systems/delivery-testing-and-platform/ci-cd-and-iac/) → [Feature flags, deployment strategies, and compatibility](/designing-and-operating-systems/delivery-testing-and-platform/feature-flags-and-deployments/). Know which artifact was validated and what each test actually proves.
- **Learn orchestration at the needed depth:** [Orchestration: desired state and reconciliation](/designing-and-operating-systems/delivery-testing-and-platform/orchestration/) → [Kubernetes control plane, nodes, pods, and controllers](/designing-and-operating-systems/delivery-testing-and-platform/kubernetes-architecture/) → [Deployments, StatefulSets, DaemonSets, Jobs, and CronJobs](/designing-and-operating-systems/delivery-testing-and-platform/kubernetes-workloads/) → [Configuration, ConfigMaps, Secrets, and access controls](/designing-and-operating-systems/delivery-testing-and-platform/configuration-and-secrets/) → [Requests, limits, quotas, placement, and disruption budgets](/designing-and-operating-systems/delivery-testing-and-platform/resource-placement-and-disruption/) → [Startup, readiness, and liveness probes](/designing-and-operating-systems/delivery-testing-and-platform/probes/) → [Autoscaling, rollout, rollback, and safe termination](/designing-and-operating-systems/delivery-testing-and-platform/autoscaling-and-safe-rollouts/). Add [Persistent volumes and stateful workload tradeoffs](/designing-and-operating-systems/delivery-testing-and-platform/persistent-workloads/) and [Namespaces, RBAC, and workload isolation](/designing-and-operating-systems/delivery-testing-and-platform/workload-isolation/) for relevant workloads.
- **Reason about connectivity:** [Service discovery, Services, DNS, ingress, and gateways](/designing-and-operating-systems/delivery-testing-and-platform/service-discovery-and-gateways/) → [Load balancing and network policies](/designing-and-operating-systems/delivery-testing-and-platform/network-policies/) → [Service mesh purpose and operational costs](/designing-and-operating-systems/delivery-testing-and-platform/service-mesh/) → [Control plane versus data plane](/designing-and-operating-systems/delivery-testing-and-platform/control-and-data-planes/) → [Sidecar and sidecarless or ambient approaches](/designing-and-operating-systems/delivery-testing-and-platform/mesh-deployment-modes/) → [Workload identity, mutual TLS, and certificate lifecycle](/designing-and-operating-systems/delivery-testing-and-platform/mesh-identity/) → [Traffic splitting, routing, retries, and timeouts](/designing-and-operating-systems/delivery-testing-and-platform/traffic-policies/) → [Dependency isolation, telemetry, and cross-service debugging](/designing-and-operating-systems/delivery-testing-and-platform/dependency-debugging/) → [Choosing libraries, gateways, or a mesh](/designing-and-operating-systems/delivery-testing-and-platform/connectivity-selection/).
- **Treat platforms as products:** [Developer experience, self-service, and paved paths](/designing-and-operating-systems/delivery-testing-and-platform/developer-experience/) → [Templates, platform APIs, and policy enforcement](/designing-and-operating-systems/delivery-testing-and-platform/platform-apis-and-policies/) → [Platform adoption, documentation, and feedback](/designing-and-operating-systems/delivery-testing-and-platform/platform-adoption/) → [Ownership boundaries and support responsibilities](/designing-and-operating-systems/delivery-testing-and-platform/platform-ownership/) → [Build-versus-buy and platform operating cost](/designing-and-operating-systems/delivery-testing-and-platform/platform-build-versus-buy/). Validate developer outcomes and total lifecycle cost.

These are study sequences, not enforced prerequisites. Use each topic's prerequisites and related links to revisit foundations.

## Practice approach

Start with a small service, a real disposable dependency, and one background worker. Build an identified artifact; create a repeatable local environment; test a business invariant, dependency contract, and critical journey; then stage a compatible release with observable stop conditions.

For platform-focused practice, use a disposable cluster or simulation to inspect reconciliation, routing, permissions, resource pressure, probes, termination, and recovery. Test one changed or failed boundary at a time. Keep production credentials and real customer effects out of the exercise.

Retain a build-input record, artifact digest, test portfolio, pipeline sketch, rollout plan, connectivity trace, policy test, ownership matrix, and platform decision record as evidence.

## Learning resources

Resources favor Docker, OCI, Kubernetes, Istio, SPIFFE, DORA, CNCF, testing-tool documentation, and original engineering guidance. YouTube lessons from TechWorld with Nana and ByteByteGo provide visual introductions; older videos are paired with current documentation for supported APIs, security defaults, and commands.

Product examples illustrate contracts and tradeoffs rather than prescribe one stack. The [resource catalog](/start-here/resource-catalog/) records prerequisites, scope, format, and suggested study time.

## Books for deeper study

Choose one book for your current role; the topic pages supply shorter alternatives. Paid books are optional, and examples in older editions should be checked against current tool documentation.

| Book | Best use in this track | Access |
|---|---|---|
| [Continuous Delivery — Jez Humble and David Farley](https://continuousdelivery.com/) | Deployment pipelines, automated confidence, artifact promotion, configuration, and release safety | Paid book; free author site and essays |
| [Software Engineering at Google — Titus Winters, Tom Manshreck, and Hyrum Wright, editors](https://abseil.io/resources/swe-book/html/toc.html) | Read testing chapters 11–14, then build systems and continuous delivery for a coherent testing and delivery model | Free online |
| [Kubernetes: Up and Running, 3rd edition — Brendan Burns, Joe Beda, Kelsey Hightower, and Lachlan Evenson](https://www.oreilly.com/library/view/kubernetes-up-and/9781098110192/) | Work through Pods, deployments, storage, discovery, and the Kubernetes API in one small cluster | Paid book or subscription; publisher preview |
| [Container Security — Liz Rice](https://github.com/lizrice/container-security) | Linux isolation, privilege, images, and runtime security; linked repository accompanies the paid book | Paid book; free companion resources |
| [Team Topologies — Matthew Skelton and Manuel Pais](https://teamtopologies.com/book) | Platform-as-product thinking, team interfaces, cognitive load, and ownership; especially useful for platform adoption decisions | Paid book; free author resources |

## Overarching courses and resources

- **Visual container foundation:** [TechWorld with Nana: Docker tutorial](https://www.youtube.com/watch?v=3c-iBn73dDE). Use the image, Dockerfile, networking, and volume chapters before the container exercises; commands may have changed since recording.
- **Visual orchestration foundation:** [TechWorld with Nana: Kubernetes tutorial](https://www.youtube.com/watch?v=X48VuDVv0do). Work through components and a local deployment, then choose the configuration, networking, or storage chapters relevant to your role.
- **Hands-on path:** [Docker workshop](https://docs.docker.com/get-started/workshop/). Build and run one application, then move to the [Kubernetes basics tutorial](https://kubernetes.io/docs/tutorials/kubernetes-basics/) to observe reconciliation and deployment behavior.
- **Delivery practice:** [DORA capabilities](https://dora.dev/capabilities/). Use continuous integration, test automation, deployment automation, and platform engineering as a menu of improvements tied to observed bottlenecks.
- **Platform perspective:** [CNCF Platforms White Paper](https://tag-app-delivery.cncf.io/whitepapers/platforms/). Read the purpose, users, and platform-as-product sections; revisit implementation detail when a specific developer need justifies it.
- **Testing perspective:** [Dave Farley: Testing Strategy for DevOps](https://www.youtube.com/watch?v=z-3aSVfoyBY). A concise starting point for selecting evidence across development, release, and production.

## Track readiness

- [ ] Identify build inputs and trace a promoted artifact through validation and release.
- [ ] Explain container/VM boundaries, image identity, runtime authority, networking, storage, and graceful lifecycle.
- [ ] Build a representative local workflow while stating its production-equivalence limits.
- [ ] Defend a risk-based test portfolio and reproduce failures without uncontrolled time, state, or randomness.
- [ ] Deliver compatible code, configuration, infrastructure, and schema changes with rollout and recovery evidence.
- [ ] Explain reconciliation, controllers, scheduling, probes, and what orchestration cannot guarantee about business state.
- [ ] For platform work, verify resource, storage, access, tenancy, and disruption policy under change and failure.
- [ ] Trace a service request through discovery, routing, identity, policy, and telemetry.
- [ ] Coordinate retry/deadline behavior and compare libraries, gateways, and mesh options.
- [ ] Demonstrate developer value, ongoing API/policy support, clear ownership, and an affordable build/buy/exit plan.

## Connected tracks

[System design](/designing-and-operating-systems/high-level-system-design/) establishes architecture and migration tradeoffs. [Reliability and production operations](/designing-and-operating-systems/reliability-and-operations/) supplies capacity, incident, and recovery practices. [Security, privacy, and trust](/designing-and-operating-systems/security-privacy-and-trust/) covers identities, supply chains, secrets, and tenant boundaries. [Distributed systems](/technical-foundations/distributed-systems/) explains delivery and coordination guarantees. [Further reading](/further-reading/) includes cluster-management papers and production case studies.

