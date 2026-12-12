---
title: "Deployments, StatefulSets, DaemonSets, Jobs, and CronJobs"
description: "A field guide to Deployments, StatefulSets, DaemonSets, Jobs, and CronJobs."
sidebar:
  order: 18
---

## Definition

Kubernetes workload controllers encode different lifecycle intentions. Deployments commonly manage replaceable application replicas through ReplicaSets; StatefulSets provide stable identities and ordered-management options; DaemonSets place agents on eligible nodes; Jobs and CronJobs manage finite or scheduled work.

Controller semantics do not remove application responsibilities. A StatefulSet is not a database replication or backup protocol, and a scheduled or retried job must tolerate duplicate or delayed execution. Choose the controller from identity, storage, placement, completion, and update requirements. Understand ownership and cleanup before operating individual Pods manually.

## Why it matters

Correct workload semantics prevent accidental loss, duplicate business work, and misleading assumptions about stateful safety.

## What to know

- [ ] Deployment/ReplicaSet ownership and replaceable replicas
- [ ] StatefulSet identity, storage association, ordering options, and limits
- [ ] DaemonSet node-scoped work and placement
- [ ] Job/CronJob completion, retries, schedules, overlap, and idempotency
- [ ] Updates, deletion/cleanup, resource ownership, observability, and recovery

## Depth and priority

**Depth:** Apply. **Priority:** Role-dependent. **Prerequisites:** Kubernetes architecture; durable work and identity.

Explain the purpose and tradeoffs broadly; take this to the stated depth when you build or operate the relevant platform capability.

## Learn

- **Primary:** [Kubernetes: Workloads](https://kubernetes.io/docs/concepts/workloads/) — Compare controllers for replaceable, stateful, node-wide, and finite work; application guarantees remain explicit. <a class="resource-details" href="/start-here/resource-catalog/#dpe-workloads" aria-label="Resource details for Kubernetes: Workloads">Resource details</a>
- **Complementary:** [Kubernetes: Jobs](https://kubernetes.io/docs/concepts/workloads/controllers/job/) — Study completion, parallelism, retries, and related CronJob scheduling; business effects must tolerate repeats and delays. <a class="resource-details" href="/start-here/resource-catalog/#dpe-jobs" aria-label="Resource details for Kubernetes: Jobs">Resource details</a>

## Practice

- Choose controllers for a stateless API, node telemetry agent, database member, and nightly reconciliation.
- Make a scheduled job safe when delayed, overlapped, or retried, using explicit business identity and progress.
- Replace a stateful Pod in a disposable setup and distinguish identity/storage behavior from application-level data recovery.

## Readiness check

Defend controller choices and state the business guarantees each controller does not provide.

## Related topics

[Persistent volumes and stateful workload tradeoffs](/designing-and-operating-systems/delivery-testing-and-platform/persistent-workloads/) · [Autoscaling, rollout, rollback, and safe termination](/designing-and-operating-systems/delivery-testing-and-platform/autoscaling-and-safe-rollouts/) · [Resource limits, signals, and graceful shutdown](/designing-and-operating-systems/delivery-testing-and-platform/container-lifecycle/)

[Back to Delivery, testing, and platform engineering](/designing-and-operating-systems/delivery-testing-and-platform/)

_Resources reviewed: December 12, 2026._
