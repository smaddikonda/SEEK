---
title: "Hybrid cloud, multicloud, and managed-service tradeoffs"
description: "Choose workload placement based on constraints rather than vendor preference or abstraction alone."
sidebar:
  order: 15
---

## What it is

Hybrid cloud combines on-premises or private environments with public cloud services; multicloud uses services from more than one cloud provider. These approaches can satisfy organizational, residency, latency, sourcing, or acquisition requirements, but introduce integration and operating complexity.

Managed services shift selected operational responsibilities to providers; self-managed services retain more control but require expertise, capacity and maintenance. Portability has several dimensions—data formats, runtime, APIs, identity, operational knowledge, and switching cost—and is rarely all-or-nothing.

## Why it matters

Choose workload placement based on constraints rather than vendor preference or abstraction alone.

## What to know

- [ ] Hybrid versus multicloud; business and technical drivers
- [ ] Managed versus self-managed services and operating cost
- [ ] Portability, data gravity, egress and migration costs
- [ ] Cross-environment identity, networking, monitoring, and disaster recovery
- [ ] Failure dependency, skills, governance and exit strategy

## Depth and priority

**Depth:** Defend. **Priority:** Role-dependent. **Prerequisites:** Cloud models, connectivity, IAM and cost.

## Learn

Start with the highlighted pick, then use the other resources to close specific gaps in **What to know**. You do not need to finish them all.

- **Start with this · Read · guide:** [Google Cloud: Plan a hybrid and multicloud strategy](https://docs.cloud.google.com/architecture/hybrid-multicloud-patterns/strategy) — Start with drivers, dependencies, and operating model.
- **Watch · YouTube:** [IBM Technology: Multicloud vs. hybrid cloud and how to manage it all](https://www.youtube.com/watch?v=CDtjlshp1KI) — Compare connectivity, operating model, and deployment choices.
- **Watch · YouTube:** [IBM Technology: Hybrid Multicloud Use Cases](https://www.youtube.com/watch?v=9dzb6eNhqOE) — Use workload cases to distinguish requirements from platform preference.
- **Read · guide:** [Microsoft: Azure hybrid options](https://learn.microsoft.com/en-us/azure/architecture/guide/technology-choices/hybrid-considerations) — Compare hybrid workload placement and management requirements.
- **Read · guide:** [Google Cloud: Architectural approaches to hybrid or multicloud](https://docs.cloud.google.com/architecture/hybrid-multicloud-patterns/adopt) — Compare topology and application placement options.
- **Read · guide:** [Google Cloud: Hybrid and multicloud monitoring and logging patterns](https://docs.cloud.google.com/architecture/hybrid-and-multi-cloud-monitoring-and-logging-patterns) — Study consistent visibility across platforms.
- **Read · guide:** [Microsoft: Technology choices for Azure solutions](https://learn.microsoft.com/en-us/azure/architecture/guide/technology-choices/technology-choices-overview) — Use workload requirements to narrow managed-service decisions, not product familiarity.
- **Read · guide:** [Microsoft: Choose an Azure compute service](https://learn.microsoft.com/en-us/azure/architecture/guide/technology-choices/compute-decision-tree) — Use the decision tree for management, workload, and scaling choices; abstract the provider-specific product labels.

## Practice

- Compare managed and self-hosted database options for a small team with a given uptime and data residency requirement.
- Evaluate a hypothetical second-cloud requirement: estimate data migration, operations, identity and recovery complexity.

## Readiness check

Present a workload-placement decision with a clear reason for each environment and a realistic migration or exit plan.

## Related topics

- [Cloud computing and service models](/designing-and-operating-systems/cloud-and-infrastructure-engineering/cloud-service-models/)
- [Private connectivity, peering, VPNs, and transit networks](/designing-and-operating-systems/cloud-and-infrastructure-engineering/private-and-hybrid-connectivity/)
- [Cloud pricing, cost allocation, and FinOps](/designing-and-operating-systems/cloud-and-infrastructure-engineering/cloud-cost-and-finops/)

[Back to Cloud and infrastructure engineering](/designing-and-operating-systems/cloud-and-infrastructure-engineering/)
