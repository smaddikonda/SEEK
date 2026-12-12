---
title: "Namespaces, cgroups, and the shared kernel"
description: "A field guide to Namespaces, cgroups, and the shared kernel."
sidebar:
  order: 6
---

## Definition

Linux namespaces give processes scoped views of resources such as process IDs, mounts, and networks. Control groups account for and control resource usage. Container runtimes combine these with capabilities, syscall filtering, filesystem controls, and other mechanisms.

These are layers of isolation rather than a separate operating-system kernel. Privileged mode, host namespaces, mounted runtime sockets, device access, or unsafe mounts can weaken the boundary substantially. Resource controls also depend on host and runtime configuration. Understand what the application sees, what it may affect, and how the host enforces policy before treating a container as a strong trust boundary.

## Why it matters

The kernel and privilege model explain both resource behavior and container escape consequences.

## What to know

- [ ] Namespace types, resource views, user mapping, and host integration
- [ ] cgroup accounting/limits, CPU throttling, memory pressure, and OOM
- [ ] Shared kernel, capabilities, seccomp, MAC controls, and filesystem scope
- [ ] Privileged mode, host namespaces, devices, mounts, and runtime sockets
- [ ] Rootless versus non-root, runtime policies, and isolation verification

## Depth and priority

**Depth:** Apply. **Priority:** Role-dependent. **Prerequisites:** Linux processes; containers versus VMs.

Explain the purpose and tradeoffs broadly; take this to the stated depth when you build or operate the relevant platform capability.

## Learn

- **Primary:** [Linux man-pages: namespaces(7)](https://man7.org/linux/man-pages/man7/namespaces.7.html) — Study namespace-scoped views and types; namespace isolation is not an independent guest kernel. <a class="resource-details" href="/start-here/resource-catalog/#dpe-namespaces" aria-label="Resource details for Linux man-pages: namespaces(7)">Resource details</a>
- **Complementary:** [Linux man-pages: cgroups(7)](https://man7.org/linux/man-pages/man7/cgroups.7.html) — Study resource organization, accounting, and control; behavior depends on hierarchy, kernel, and runtime configuration. <a class="resource-details" href="/start-here/resource-catalog/#dpe-cgroups" aria-label="Resource details for Linux man-pages: cgroups(7)">Resource details</a>
- **Complementary:** [Docker Engine: Security](https://docs.docker.com/engine/security/) — Study kernel isolation, capabilities, daemon authority, and security profiles; verify effective deployed settings. <a class="resource-details" href="/start-here/resource-catalog/#dpe-docker-security" aria-label="Resource details for Docker Engine: Security">Resource details</a>

## Practice

- Compare process, mount, and network views inside a disposable container and its host.
- Apply CPU and memory limits and inspect throttling or termination without treating low host-wide utilization as proof of spare quota.
- Review a deployment for host mounts, capabilities, and privileged access and explain each weakened boundary.

## Readiness check

Explain the actual kernel-enforced boundaries and resource controls of a container configuration.

## Related topics

[Containers versus virtual machines](/designing-and-operating-systems/delivery-testing-and-platform/containers-versus-vms/) · [Rootless execution and container supply-chain controls](/designing-and-operating-systems/delivery-testing-and-platform/container-supply-chain/) · [Requests, limits, quotas, placement, and disruption budgets](/designing-and-operating-systems/delivery-testing-and-platform/resource-placement-and-disruption/)

[Back to Delivery, testing, and platform engineering](/designing-and-operating-systems/delivery-testing-and-platform/)

_Resources reviewed: December 12, 2026._
