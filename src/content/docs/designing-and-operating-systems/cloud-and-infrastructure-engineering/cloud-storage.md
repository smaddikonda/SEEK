---
title: "Block, file, and object storage in the cloud"
description: "Match storage semantics, lifecycle, resilience, and cost to workload needs."
sidebar:
  order: 7
---

## What it is

Block storage exposes a virtual device typically used through a filesystem or database engine. File storage offers shared file operations. Object storage addresses objects by keys and exposes service APIs rather than arbitrary in-place block updates. Their access, concurrency, metadata, and scaling characteristics differ.

Storage durability, availability, replication, backup, and deletion are distinct guarantees. Select placement and redundancy explicitly; local disks, persistent volumes, and object stores behave differently when compute is replaced.

## Why it matters

Match storage semantics, lifecycle, resilience, and cost to workload needs.

## What to know

- [ ] Block devices, filesystems, shared file access, and object APIs
- [ ] Persistent versus ephemeral storage; attachment and sharing
- [ ] Throughput, IOPS, latency, consistency and concurrency
- [ ] Redundancy, snapshots, backup, encryption and data lifecycle
- [ ] Capacity, requests, retrieval, transfer, and storage class costs

## Depth and priority

**Depth:** Defend. **Priority:** Core for this track. **Prerequisites:** Cloud models; database and storage foundations.

## Learn

Start with the highlighted pick, then use the other resources to close specific gaps in **What to know**. You do not need to finish them all.

- **Start with this · Read · guide:** [AWS: Block versus file versus object storage](https://aws.amazon.com/compare/the-difference-between-block-file-object-storage/) — Compare storage access semantics, intended workloads, and scale.
- **Watch · YouTube:** [IBM Technology: Block vs. File Storage](https://www.youtube.com/watch?v=PmxWTTpXNLI) — Compare filesystem interfaces with block devices.
- **Watch · YouTube:** [What is Cloud Storage?](https://www.youtube.com/watch?v=O-XBhVv2pgE) — Classify storage interfaces and identify durability and access requirements.
- **Read · guide:** [Microsoft: Introduction to Azure Storage](https://learn.microsoft.com/azure/storage/common/storage-introduction) — Compare blobs, files, disks, and related storage primitives.
- **Read · guide:** [Google Cloud: Choose a disk type](https://docs.cloud.google.com/compute/docs/disks) — Compare persistent disks, local storage, performance, and lifecycle.
- **Read · guide:** [Microsoft: Azure Storage data redundancy](https://learn.microsoft.com/en-us/azure/storage/common/storage-redundancy) — Compare redundancy scope and protection limits.
- **Read · guide:** [Google Cloud: Storage classes](https://docs.cloud.google.com/storage/docs/storage-classes) — Connect access patterns with class and retrieval costs.
- **Read · guide:** [Google Cloud: Storage consistency](https://docs.cloud.google.com/storage/docs/consistency) — Inspect operations with strong guarantees and documented exceptions.
- **Read · guide:** [Google Cloud: Manage object lifecycles](https://docs.cloud.google.com/storage/docs/managing-lifecycles) — Review transition and deletion rules.

## Practice

- Choose a storage interface for a relational database, shared assets, and large immutable uploads.
- Model a compute replacement and accidental deletion: identify what redundancy protects, and what needs backup/versioning.

## Readiness check

Explain why availability, durability, and recoverability are different for each storage option and justify a cost-aware selection.

## Related topics

- [Virtual machines, instance types, and machine images](/designing-and-operating-systems/cloud-and-infrastructure-engineering/virtual-machines-and-images/)
- [Regions, availability zones, and failure domains](/designing-and-operating-systems/cloud-and-infrastructure-engineering/regions-and-availability-zones/)
- [Object storage](/technical-foundations/databases-and-storage/object-storage/)

[Back to Cloud and infrastructure engineering](/designing-and-operating-systems/cloud-and-infrastructure-engineering/)
