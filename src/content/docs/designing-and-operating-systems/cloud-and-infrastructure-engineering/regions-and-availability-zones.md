---
title: "Regions, availability zones, and failure domains"
description: "Place resources according to latency, locality, availability, and recovery requirements."
sidebar:
  order: 2
---

## What it is

A region typically denotes a geographic area, and a zone is an isolated infrastructure failure domain within a region. Exact independence, regional availability, and replication guarantees are service-specific. Edge sites are another placement option for reducing user latency, not a substitute for durable regional architecture.

Multi-zone deployments can reduce exposure to localized failures; they do not automatically survive regional failures, control-plane outages, or correlated dependencies. Recovery requires explicit capacity, data placement, routing, and verification.

## Why it matters

Place resources according to latency, locality, availability, and recovery requirements.

## What to know

- [ ] Regions, zones, edge locations, and service-specific failure scope
- [ ] Zonal, regional, and multi-region resources
- [ ] Fault isolation versus replication; correlated dependencies
- [ ] Data residency, cross-region latency, and transfer costs
- [ ] Static stability, failover capacity, RTO and RPO

## Depth and priority

**Depth:** Defend. **Priority:** Core for this track. **Prerequisites:** Cloud service models; availability and durability.

## Learn

Start with the highlighted pick, then use the other resources to close specific gaps in **What to know**. You do not need to finish them all.

- **Start with this · Read · guide:** [Google Cloud: Regions and zones](https://docs.cloud.google.com/compute/docs/regions-zones) — Compare failure domains and regional versus zonal resources.
- **Watch · YouTube:** [Azure Fundamentals: Geographies, Regions and Availability Zones](https://www.youtube.com/watch?v=C-nNw1mGwzE) — Identify geographic and failure-domain boundaries; check the actual service's availability model.
- **Watch · YouTube:** [AWS Global Infrastructure Overview](https://www.youtube.com/watch?v=0hlZvybbaGk) — Compare regions, zones, and edge sites using AWS terminology as an example.
- **Read · guide:** [Microsoft: What are Azure regions?](https://learn.microsoft.com/en-us/azure/reliability/regions-overview) — Read regions, geography, and availability characteristics.
- **Read · guide:** [Microsoft: Comparing AWS and Azure regions and zones](https://learn.microsoft.com/en-gb/azure/architecture/aws-professional/regions-zones) — Compare provider vocabulary without assuming feature equivalence.
- **Read · guide:** [AWS Builders' Library: Static stability using Availability Zones](https://aws.amazon.com/builders-library/static-stability-using-availability-zones/) — Study spare capacity and resilience without depending on new provisioning.
- **Read · guide:** [Google Cloud: Architecting disaster recovery for cloud infrastructure outages](https://docs.cloud.google.com/architecture/disaster-recovery) — Compare outage scenarios and recovery assumptions.
- **Read · guide:** [Microsoft: Geode pattern](https://learn.microsoft.com/en-us/azure/architecture/patterns/geodes) — Explore regional request routing and independent deployments.

## Practice

- Place a service and its database across failure domains for a defined availability target; show what stops during a zone outage.
- Compare multi-zone versus multi-region deployment for latency, recovery objectives, residency, and cost.

## Readiness check

Draw a fault-domain diagram and explain the capacity and data guarantees that must remain true during failover.

## Related topics

- [Cloud computing and service models](/designing-and-operating-systems/cloud-and-infrastructure-engineering/cloud-service-models/)
- [Autoscaling, elasticity, and load distribution](/designing-and-operating-systems/cloud-and-infrastructure-engineering/autoscaling-and-elasticity/)
- [Disaster recovery](/designing-and-operating-systems/reliability-and-operations/disaster-recovery/)

[Back to Cloud and infrastructure engineering](/designing-and-operating-systems/cloud-and-infrastructure-engineering/)
