---
title: "Rootless execution and container supply-chain controls"
description: "A field guide to Rootless execution and container supply-chain controls."
sidebar:
  order: 9
---

## Definition

Container security combines artifact trust with runtime authority. Rootless runtime operation and running an application as a non-root user are distinct controls. Neither removes the shared-kernel threat model or compensates for broad mounts, network access, or exposed credentials.

Build with reviewed inputs, minimal required runtime content, scoped secrets, and verifiable provenance. Scan for known issues and maintain an update process, but do not treat a clean scan as proof of safety. Runtime capabilities, filesystem access, syscall policy, identity, and resource limits should match the task. Verify controls after deployment, not only in the Dockerfile.

## Why it matters

A secure image and a constrained runtime are complementary parts of the trust boundary.

## What to know

- [ ] Rootless daemon/runtime versus non-root application identity
- [ ] Minimal images, base updates, dependency scanning, and remediation
- [ ] Capabilities, mounts, read-only filesystems, seccomp/MAC, and network authority
- [ ] Build/runtime secret handling, workload identity, and least privilege
- [ ] Digests, provenance/signature policy, admission, and deployed inventory

## Depth and priority

**Depth:** Apply. **Priority:** Core for this track. **Prerequisites:** Container isolation; least privilege; supply-chain risks.

## Learn

- **Primary:** [Docker Engine: Security](https://docs.docker.com/engine/security/) — Study kernel isolation, capabilities, daemon authority, and security profiles; verify effective deployed settings. <a class="resource-details" href="/start-here/resource-catalog/#dpe-docker-security" aria-label="Resource details for Docker Engine: Security">Resource details</a>
- **Complementary:** [Docker: Rootless mode](https://docs.docker.com/engine/security/rootless/) — Study rootless runtime operation, prerequisites, and limitations; distinguish it from merely setting a non-root application user. <a class="resource-details" href="/start-here/resource-catalog/#dpe-rootless" aria-label="Resource details for Docker: Rootless mode">Resource details</a>
- **Complementary:** [SLSA: Specification](https://slsa.dev/spec/) — Study provenance, builder trust, and verification policy; an attestation must match an expected origin and threat model. <a class="resource-details" href="/start-here/resource-catalog/#pse-slsa" aria-label="Resource details for SLSA: Specification">Resource details</a>

## Practice

- Run a small service with only required identity, capabilities, mounts, filesystem writes, and network access.
- Inspect a build for credentials in context, layers, arguments, or artifacts and replace the exposure path.
- Verify the running artifact matches its promoted digest and provenance policy, then rehearse a vulnerable-base update.

## Readiness check

Defend both artifact trust and effective runtime authority with verified controls and an executable update path.

## Related topics

[Namespaces, cgroups, and the shared kernel](/designing-and-operating-systems/delivery-testing-and-platform/namespaces-and-cgroups/) · [Image layers, caching, multi-stage builds, tags, and digests](/designing-and-operating-systems/delivery-testing-and-platform/image-layers-and-digests/) · [Configuration, ConfigMaps, Secrets, and access controls](/designing-and-operating-systems/delivery-testing-and-platform/configuration-and-secrets/)

[Back to Delivery, testing, and platform engineering](/designing-and-operating-systems/delivery-testing-and-platform/)

_Resources reviewed: December 12, 2026._
