---
title: "Containers versus virtual machines"
description: "A field guide to Containers versus virtual machines."
sidebar:
  order: 2
---

## Definition

Containers package and run isolated processes using operating-system facilities; virtual machines provide a virtualized machine that runs its own guest kernel. A container image supplies filesystem and execution metadata, not an independent kernel. Their startup, density, compatibility, and isolation properties differ.

Portability depends on architecture, operating-system compatibility, configuration, network, storage, and external services. Containers do not guarantee identical behavior everywhere or make an application secure automatically. Choose the packaging and isolation boundary from workload and threat requirements; managed functions and simpler process deployments remain alternatives.

## Why it matters

Understanding the boundary prevents unrealistic portability and security assumptions.

## What to know

- [ ] Processes/shared kernel versus guest kernels/hypervisors
- [ ] Images versus running containers; startup, density, and architecture compatibility
- [ ] Isolation, privilege, kernel exposure, and threat assumptions
- [ ] Configuration, network, storage, dependencies, and portability limits
- [ ] Containers/VMs/managed runtimes; operating burden and workload fit

## Depth and priority

**Depth:** Explain. **Priority:** Core for this track. **Prerequisites:** Processes; operating-system basics.

## Learn

Start with an explanation or demo, then use the focused guides to close gaps in **What to know**. These are alternatives and complements; you do not need to finish every resource. Videos drawn from longer courses are for the indicated section, not the entire course.

- **Guide:** [Docker: What is a container?](https://docs.docker.com/get-started/docker-concepts/the-basics/what-is-a-container/) — Short comparison with virtual machines.
- **Guide:** [Docker: What is an image?](https://docs.docker.com/get-started/docker-concepts/the-basics/what-is-an-image/) — Immutable image versus running process.
- **Guide:** [Docker: Docker security](https://docs.docker.com/engine/security/) — Shared kernel, daemon authority, and capabilities.
- **Guide:** [Docker: Rootless mode](https://docs.docker.com/engine/security/rootless/) — Differentiate runtime authority from application UID.
- **Guide:** [Docker: Resource constraints](https://docs.docker.com/engine/containers/resource_constraints/) — CPU and memory accounting, limits, and failure.
- **Guide:** [Kubernetes: Components](https://kubernetes.io/docs/concepts/overview/components/) — Control-plane versus node duties.
- **YouTube video:** [TechWorld with Nana: Docker tutorial](https://www.youtube.com/watch?v=3c-iBn73dDE&t=656s) — Watch 10:56–23:53: containers and the VM comparison. Current runtime details may differ.
- **YouTube video:** [TechWorld with Nana: Kubernetes tutorial](https://www.youtube.com/watch?v=X48VuDVv0do&t=320s) — Watch 5:20–22:29: Pod, Service, configuration, and workload components as a visual foundation for this topic.

## Practice

- Draw the application, filesystem, runtime, and kernel boundaries for a VM and a container.
- Compare packaging a Linux workload for a local laptop and a production host, including CPU architecture and external dependencies.
- Choose a deployment boundary for an untrusted plugin and explain what stronger isolation would need beyond packaging.

## Readiness check

Explain what is packaged, shared, isolated, and environment-dependent without equating containers with lightweight guest operating systems.

## Related topics

[Docker images, containers, Dockerfiles, and build contexts](/designing-and-operating-systems/delivery-testing-and-platform/docker-fundamentals/) · [Namespaces, cgroups, and the shared kernel](/designing-and-operating-systems/delivery-testing-and-platform/namespaces-and-cgroups/) · [Rootless execution and container supply-chain controls](/designing-and-operating-systems/delivery-testing-and-platform/container-supply-chain/)

[Back to Delivery, testing, and platform engineering](/designing-and-operating-systems/delivery-testing-and-platform/)

_Resources reviewed: December 12, 2026._

