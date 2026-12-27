---
title: "Cloud computing and service models"
description: "Understand cloud abstractions, elasticity, and shared responsibility."
sidebar:
  order: 1
---

## What it is

Cloud computing provides configurable resources through on-demand interfaces and measured consumption. Infrastructure as a service offers virtualized resources; platform as a service abstracts parts of hosting and operations; software as a service exposes a finished application. Managed services sit at different points on this spectrum.

The provider manages selected layers, not the application's outcomes. Security, reliability, data protection, identity, configuration, and recovery remain shared responsibilities whose allocation depends on the actual service and contract.

## Why it matters

Understand cloud abstractions, elasticity, and shared responsibility.

## What to know

- [ ] On-demand provisioning, resource pooling, elasticity, and metering
- [ ] IaaS, PaaS, SaaS, and functions as a service
- [ ] Public, private, and hybrid deployment models
- [ ] Control plane versus data plane; managed service boundaries
- [ ] Responsibility matrix for security, reliability, and data

## Depth and priority

**Depth:** Apply. **Priority:** Core for this track. **Prerequisites:** Basic distributed systems and networking.

## Learn

Start with the highlighted pick, then use the other resources to close specific gaps in **What to know**. You do not need to finish them all.

- **Start with this · Read · guide:** [Microsoft Azure: What are IaaS, PaaS, and SaaS?](https://azure.microsoft.com/en-us/resources/cloud-computing-dictionary/what-are-iaas-paas-and-saas) — Compare infrastructure, platforms, and applications.
- **Watch · YouTube:** [IBM Developer: What is Cloud Computing?](https://www.youtube.com/watch?v=Y-Jhlwy2sW4) — Identify on-demand services, resource pooling, and consumption.
- **Watch · YouTube:** [IBM Technology: IaaS Explained](https://www.youtube.com/watch?v=XRdmfo4M_YA) — Focus on rented compute, storage, networks, and the customer responsibility boundary.
- **Read · reference:** [NIST: Definition of Cloud Computing](https://csrc.nist.gov/pubs/sp/800/145/final) — Read the short service and deployment model definitions.
- **Read · guide:** [Microsoft: Shared responsibility in the cloud](https://learn.microsoft.com/en-us/azure/security/fundamentals/shared-responsibility) — Use the responsibility matrix across hosting models.
- **Read · guide:** [AWS: Shared responsibility model for resilience](https://docs.aws.amazon.com/wellarchitected/latest/framework/rel-shared-responsibility.html) — Study responsibility for availability and recovery, not just security.
- **Read · guide:** [Microsoft: Types of cloud computing](https://azure.microsoft.com/en-us/resources/cloud-computing-dictionary/types-of-cloud-computing) — Compare public, private, and hybrid deployment choices.
- **Read · guide:** [Microsoft: Choose an Azure compute service](https://learn.microsoft.com/en-us/azure/architecture/guide/technology-choices/compute-decision-tree) — Use the decision tree for management, workload, and scaling choices; abstract the provider-specific product labels.

## Practice

- Draw responsibility matrices for a VM-hosted service, a managed container, and a hosted application.
- For each option, identify who patches software, configures authorization, protects data, and tests recovery.

## Readiness check

Choose a service model for a workload and justify what control you gain or give up, including what your team must still own.

## Related topics

- [Regions, availability zones, and failure domains](/designing-and-operating-systems/cloud-and-infrastructure-engineering/regions-and-availability-zones/)
- [Virtual machines, instance types, and machine images](/designing-and-operating-systems/cloud-and-infrastructure-engineering/virtual-machines-and-images/)
- [Hybrid cloud, multicloud, and managed-service tradeoffs](/designing-and-operating-systems/cloud-and-infrastructure-engineering/hybrid-multicloud-and-managed-services/)

[Back to Cloud and infrastructure engineering](/designing-and-operating-systems/cloud-and-infrastructure-engineering/)
