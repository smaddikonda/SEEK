---
title: "Virtual machines, instance types, and machine images"
description: "Manage compute lifecycle, sizing, isolation, and persistent versus ephemeral state."
sidebar:
  order: 3
---

## What it is

A virtual machine is a guest operating system running on virtualized physical resources. Instance families expose different CPU, memory, accelerator, network, and disk characteristics. An image provides a repeatable starting state for provisioning; an instance and its disks have separate life cycles.

A VM offers substantial control but requires patching, operating-system configuration, image provenance, and monitoring. Stopping, rebooting, replacing, or deleting an instance can affect addresses, local storage, and billing differently.

## Why it matters

Manage compute lifecycle, sizing, isolation, and persistent versus ephemeral state.

## What to know

- [ ] Virtualization, guest OS, vCPU, memory, and hardware profiles
- [ ] Images, bootstrapping, and immutable replacement
- [ ] Instance life cycle and persistent versus local disks
- [ ] Instance metadata, scoped identities, and patching
- [ ] Sizing, capacity, isolation, and purchasing choices

## Depth and priority

**Depth:** Apply. **Priority:** Core for this track. **Prerequisites:** Cloud foundations; computer science and runtime fundamentals.

## Learn

Start with the highlighted pick, then use the other resources to close specific gaps in **What to know**. You do not need to finish them all.

- **Start with this · Read · guide:** [Google Cloud: Compute Engine instances](https://docs.cloud.google.com/compute/docs/instances/) — Identify VM compute, disks, networking, and metadata.
- **Watch · YouTube:** [What is a virtual machine?](https://www.youtube.com/watch?v=euhss5g6YKE) — Trace guest OS and virtual resources to the physical host.
- **Watch · YouTube:** [IBM Technology: Containers vs VMs](https://www.youtube.com/watch?v=cjXI-yxqGTI) — Compare virtualization, shared kernel, isolation, and operational responsibility.
- **Read · guide:** [Microsoft: Overview of Linux virtual machines](https://learn.microsoft.com/en-us/azure/virtual-machines/linux/overview) — Explore VM sizing, OS disks, availability, and management.
- **Read · guide:** [AWS: EC2 instance state changes](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-instance-lifecycle.html) — Trace start, stop, reboot, terminate, and associated data behavior.
- **Read · guide:** [Google Cloud: Image management best practices](https://docs.cloud.google.com/compute/docs/images/image-management-best-practices) — Learn to version, validate, and govern machine images.
- **Read · guide:** [Google Cloud: Machine images](https://docs.cloud.google.com/compute/docs/machine-images) — Identify what an image captures and what external dependencies it cannot.
- **Read · guide:** [Google Cloud: Choose a disk type](https://docs.cloud.google.com/compute/docs/disks) — Compare persistent disks, local storage, performance, and lifecycle.

## Practice

- Choose a VM profile for a memory-heavy and a CPU-heavy workload based on measured requirements.
- Design a replacement process using a versioned image; distinguish data that survives instance deletion.

## Readiness check

Explain how to replace a failed VM without manually rebuilding it or losing persistent application state.

## Related topics

- [Cloud computing and service models](/designing-and-operating-systems/cloud-and-infrastructure-engineering/cloud-service-models/)
- [Block, file, and object storage in the cloud](/designing-and-operating-systems/cloud-and-infrastructure-engineering/cloud-storage/)
- [Autoscaling, elasticity, and load distribution](/designing-and-operating-systems/cloud-and-infrastructure-engineering/autoscaling-and-elasticity/)

[Back to Cloud and infrastructure engineering](/designing-and-operating-systems/cloud-and-infrastructure-engineering/)
