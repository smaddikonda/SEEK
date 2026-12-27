---
title: "Cloud and infrastructure engineering"
description: "Provision, connect, secure, operate, and optimize cloud infrastructure using transferable concepts."
sidebar:
  order: 0
---

Understand the infrastructure on which modern applications run, independent of any one cloud provider. Learn how compute, storage, networking, identity, provisioning, governance, operational limits, and economics relate to workload design. Examples from AWS, Azure, Google Cloud, Kubernetes, and infrastructure-as-code tooling illustrate shared models and differences, not product recommendations or certification syllabi.

## How to use this track

Start with service and failure-domain models, then compute, storage and networking. Add identity before making provisioning or governance decisions. Compare actual service guarantees rather than assuming identical behavior across clouds. Prefer local exercises, diagrams, or explicitly authorized disposable environments; verify pricing and cleanup before provisioning anything billable.

Each of the 15 topics follows SEEK's [topic format](/start-here/topic-format/). Core means foundational to this track; role-dependent topics matter for particular workloads or organizations.

## Topics

### Cloud foundations and compute

| Topic | What to focus on | Depth | Priority |
|---|---|---|---|
| [Cloud computing and service models](/designing-and-operating-systems/cloud-and-infrastructure-engineering/cloud-service-models/) | Understand cloud abstractions, elasticity, and shared responsibility. | Apply | Core |
| [Regions, availability zones, and failure domains](/designing-and-operating-systems/cloud-and-infrastructure-engineering/regions-and-availability-zones/) | Place resources according to latency, locality, availability, and recovery requirements. | Defend | Core |
| [Virtual machines, instance types, and machine images](/designing-and-operating-systems/cloud-and-infrastructure-engineering/virtual-machines-and-images/) | Manage compute lifecycle, sizing, isolation, and persistent versus ephemeral state. | Apply | Core |
| [Autoscaling, elasticity, and load distribution](/designing-and-operating-systems/cloud-and-infrastructure-engineering/autoscaling-and-elasticity/) | Match compute capacity to demand while keeping failure headroom and avoiding oscillation. | Defend | Core |
| [Serverless functions and event-driven execution](/designing-and-operating-systems/cloud-and-infrastructure-engineering/serverless-functions/) | Choose function runtimes deliberately and account for invocation, concurrency, and retries. | Apply | Core |
| [Managed container platforms and orchestration choices](/designing-and-operating-systems/cloud-and-infrastructure-engineering/managed-container-platforms/) | Choose managed container hosting or orchestration based on workload and operational responsibility. | Defend | Role-dependent |

### Storage and connectivity

| Topic | What to focus on | Depth | Priority |
|---|---|---|---|
| [Block, file, and object storage in the cloud](/designing-and-operating-systems/cloud-and-infrastructure-engineering/cloud-storage/) | Match storage semantics, lifecycle, resilience, and cost to workload needs. | Defend | Core |
| [Virtual cloud networks, subnets, routing, and NAT](/designing-and-operating-systems/cloud-and-infrastructure-engineering/virtual-cloud-networks/) | Design and reason about isolated networks and permitted packet paths. | Implement | Core |
| [Private connectivity, peering, VPNs, and transit networks](/designing-and-operating-systems/cloud-and-infrastructure-engineering/private-and-hybrid-connectivity/) | Choose network connectivity patterns with explicit security, routing, and failure tradeoffs. | Defend | Role-dependent |

### Identity, provisioning, and governance

| Topic | What to focus on | Depth | Priority |
|---|---|---|---|
| [Cloud IAM and workload identity](/designing-and-operating-systems/cloud-and-infrastructure-engineering/cloud-identity-and-access/) | Reason about principal, policy, resource, trust, and short-lived credentials across cloud services. | Defend | Core |
| [Infrastructure provisioning, state, and drift](/designing-and-operating-systems/cloud-and-infrastructure-engineering/infrastructure-as-code/) | Use repeatable infrastructure definitions with reviewable changes and bounded authority. | Implement | Core |
| [Cloud landing zones, resource hierarchy, and governance](/designing-and-operating-systems/cloud-and-infrastructure-engineering/landing-zones-and-governance/) | Design a multi-team cloud foundation with isolation, consistent controls, and delegated ownership. | Defend | Role-dependent |

### Operations and architecture

| Topic | What to focus on | Depth | Priority |
|---|---|---|---|
| [Resource quotas, tagging, inventory, and configuration](/designing-and-operating-systems/cloud-and-infrastructure-engineering/cloud-resource-operations/) | Maintain visibility and operating limits across a growing fleet of cloud resources. | Apply | Core |
| [Cloud pricing, cost allocation, and FinOps](/designing-and-operating-systems/cloud-and-infrastructure-engineering/cloud-cost-and-finops/) | Connect metered resource use with engineering value and responsible financial decisions. | Defend | Core |
| [Hybrid cloud, multicloud, and managed-service tradeoffs](/designing-and-operating-systems/cloud-and-infrastructure-engineering/hybrid-multicloud-and-managed-services/) | Choose workload placement based on constraints rather than vendor preference or abstraction alone. | Defend | Role-dependent |

## Suggested routes

- **Backend and full-stack engineers:** Cloud service models → Regions and availability zones → Compute and storage → Virtual cloud networks → Cloud IAM → Autoscaling and cost.
- **DevOps, SRE, and platform engineers:** Compute and scaling → Cloud networks and connectivity → Workload identity → Infrastructure as code → Landing zones → Resource operations → FinOps.
- **Security engineers:** Cloud service models → Virtual cloud networks → Private connectivity → Cloud IAM → Landing zones and governance → Resource operations.
- **Architects:** Regions and failure domains → Compute and storage choices → Connectivity → Governance → FinOps → Hybrid and multicloud decisions.

## Track self-assessment

- Draw and defend a workload architecture spanning compute, storage, network, identity, and failure domains.
- Describe how a versioned infrastructure change is proposed, reviewed, applied, observed, and recovered without broad credentials.
- Estimate capacity and cost with assumptions, identify shared responsibilities, and explain the operational evidence needed before production.

## Books for deeper study

| Book | Best use | Access |
|---|---|---|
| [Cloud Computing: Concepts, Technology, and Architecture — Thomas Erl and colleagues](https://www.informit.com/store/cloud-computing-concepts-technology-architecture-9780133489903) | Provider-neutral grounding in cloud concepts, service models, and architectural mechanisms; map older examples to current services. | Paid book. |
| [Cloud Native Patterns — Cornelia Davis](https://www.manning.com/books/cloud-native-patterns) | Application and runtime patterns for building change-tolerant services in cloud environments. | Paid book; publisher sample material available. |
| [Cloud Strategy — Gregor Hohpe](https://leanpub.com/cloudstrategy) | Cloud architecture, operating model, investment choices, and adoption tradeoffs. | Paid book; sample material available. |
| [The Site Reliability Workbook — Beyer, Murphy, Rensin, Kawahara, and Thorne](https://sre.google/workbook/table-of-contents/) | Practical reliability, capacity, release, and operational exercises that complement infrastructure study. | Free online; print edition paid. |

## Overarching courses and practical resources

- [Microsoft Azure Architecture Center: technology choices](https://learn.microsoft.com/en-us/azure/architecture/guide/technology-choices/technology-choices-overview) — Free decision guides; translate product names into underlying workload constraints.
- [Google Cloud Architecture Center: hybrid and multicloud patterns](https://docs.cloud.google.com/architecture/hybrid-multicloud-patterns) — Free architecture guidance; begin with strategy and connectivity.
- [HashiCorp Developer: Introduction to Terraform](https://developer.hashicorp.com/terraform/intro) — Free IaC overview; practice plan and state in a disposable environment.
- [FinOps Framework](https://www.finops.org/framework/) — Free reference; focus on allocation, forecasting, usage optimization, and unit economics.

## Related tracks

- [Networking and web foundations](/technical-foundations/networking-and-web-foundations/): Understand the packet paths beneath virtual networks.
- [High-level system design](/designing-and-operating-systems/high-level-system-design/): Connect infrastructure choices to quality attributes and tradeoffs.
- [Delivery, testing, and platform engineering](/designing-and-operating-systems/delivery-testing-and-platform/): Container internals, Kubernetes, service connectivity, CI/CD, developer platforms.
- [Security, privacy, and trust](/designing-and-operating-systems/security-privacy-and-trust/): Threat modeling, authorization, secrets, and data protection.
- [Reliability and production operations](/designing-and-operating-systems/reliability-and-operations/): SLOs, incidents, recovery and operational ownership.

## Connected track

- [Machine learning engineering and MLOps](/specialization-paths/machine-learning-engineering-and-mlops/)
