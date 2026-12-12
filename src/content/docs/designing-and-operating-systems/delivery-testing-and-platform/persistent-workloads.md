---
title: "Persistent volumes and stateful workload tradeoffs"
description: "A field guide to Persistent volumes and stateful workload tradeoffs."
sidebar:
  order: 23
---

## Definition

Persistent workload design separates process lifetime from data ownership and recovery. Kubernetes volumes, claims, storage classes, and provisioners connect workloads to storage under particular topology, access, performance, and reclaim rules. Persistence alone does not provide replication, backup, or application-consistent recovery.

A replacement Pod may need a volume attachment or placement that cannot move immediately. Access modes do not substitute for a database's concurrency protocol. Snapshots may require application coordination and validation. Compare running state in the cluster with managed or external storage using recovery, operational skill, cost, and failure-domain requirements.

## Why it matters

State turns simple process replacement into a storage, consistency, and recovery problem.

## What to know

- [ ] Volumes/PVCs/storage classes/provisioners; binding and lifecycle
- [ ] Access modes, topology, attachment, permissions, and reclaim policy
- [ ] Stateful identity, replication, concurrency, backup/snapshot, and consistency
- [ ] Node/zone failure, restore, capacity/performance, and maintenance
- [ ] Managed/external versus in-cluster state; ownership and operating burden

## Depth and priority

**Depth:** Defend. **Priority:** Role-dependent. **Prerequisites:** Storage; backups; Kubernetes workloads.

Explain the purpose and tradeoffs broadly; take this to the stated depth when you build or operate the relevant platform capability.

## Learn

- **Primary:** [Kubernetes: Persistent Volumes](https://kubernetes.io/docs/concepts/storage/persistent-volumes/) — Study claims, binding, access modes, reclaim, and lifecycle; persistent storage does not provide application-consistent backup. <a class="resource-details" href="/start-here/resource-catalog/#dpe-persistent-volumes" aria-label="Resource details for Kubernetes: Persistent Volumes">Resource details</a>
- **Complementary:** [Kubernetes: Storage Classes](https://kubernetes.io/docs/concepts/storage/storage-classes/) — Study provisioners, binding, reclaim, and topology options; behavior is provider-specific. <a class="resource-details" href="/start-here/resource-catalog/#dpe-storage-classes" aria-label="Resource details for Kubernetes: Storage Classes">Resource details</a>

## Practice

- Replace a stateful Pod and then lose its node or zone, tracing storage attachment and data availability.
- Take and restore a test snapshot while verifying application consistency rather than only filesystem presence.
- Compare a managed database with an in-cluster database against operator skill, RPO/RTO, upgrade, and cost requirements.

## Readiness check

Explain data survival and recovery under process, node, and zone failure without treating a PVC as a backup plan.

## Related topics

[Deployments, StatefulSets, DaemonSets, Jobs, and CronJobs](/designing-and-operating-systems/delivery-testing-and-platform/kubernetes-workloads/) · [Requests, limits, quotas, placement, and disruption budgets](/designing-and-operating-systems/delivery-testing-and-platform/resource-placement-and-disruption/) · [Build-versus-buy and platform operating cost](/designing-and-operating-systems/delivery-testing-and-platform/platform-build-versus-buy/) · [Restore testing](/designing-and-operating-systems/reliability-and-operations/restore-testing/)

[Back to Delivery, testing, and platform engineering](/designing-and-operating-systems/delivery-testing-and-platform/)

_Resources reviewed: December 12, 2026._
