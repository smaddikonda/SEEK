---
title: "Workload and runtime hardening"
description: "Runtime containment reduces the impact of a compromised application or dependency."
sidebar:
  order: 28
---

## What it is

Hardening reduces unnecessary privileges and reachable functionality on hosts, containers and managed workloads. Use minimal images, scoped identities, read-only or restricted filesystems when possible, network controls and timely patching. Admission policies verify deployment requirements; runtime telemetry observes deviations. Container boundaries share a kernel and must not be mistaken for virtual-machine isolation.

## Why it matters

Runtime containment reduces the impact of a compromised application or dependency.

## What to know

- [ ] Host, VM and container trust and isolation boundaries
- [ ] Minimal privileges, capabilities, filesystem and process constraints
- [ ] Image provenance, patching and workload identities
- [ ] Admission policy, network segmentation and secret delivery
- [ ] Runtime telemetry, isolation validation and recovery

## Depth and priority

**Depth:** Apply. **Priority:** Role-dependent. **Prerequisites:** Containers, operating systems, cloud IAM and network policy.

## Learn

Start with the highlighted pick, then use the other resources to close specific gaps in **What to know**. You do not need to finish them all.

- **Start with this · Read · guide:** [Kubernetes: Security checklist](https://kubernetes.io/docs/concepts/security/security-checklist/) — Choose relevant hardening controls.
- **Read · article or guide:** [Kubernetes: Pod security standards](https://kubernetes.io/docs/concepts/security/pod-security-standards/) — Compare restricted and baseline policies.
- **Read · article or guide:** [Kubernetes: Network policies](https://kubernetes.io/docs/concepts/services-networking/network-policies/) — Inspect network enforcement and limitations.
- **Read · article or guide:** [Kubernetes: Security context](https://kubernetes.io/docs/tasks/configure-pod-container/security-context/) — Compare isolation and privilege controls.
- **Read · article or guide:** [SPIFFE: Concepts](https://spiffe.io/docs/latest/spiffe-about/spiffe-concepts/) — Understand workload identity and trust domains.
- **Read · article or guide:** [AWS: IAM best practices](https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html) — Compare temporary credentials and access analysis.
- **Watch · YouTube:** [CNCF: Hardening Kubernetes clusters](https://www.youtube.com/watch?v=vTgQLzeBfRU) — Focus on defensive controls; use current docs.
- **Watch · YouTube:** [Vishakha Sadhwani: Kubernetes security practices](https://www.youtube.com/watch?v=eJh6K_ntasU) — Review privilege and isolation.

## Practice

- Review a toy workload manifest for root privilege, unnecessary capabilities and credential exposure.
- Define admission checks and verify a restricted workload still functions.
- Explain what network isolation cannot prevent and plan recovery from a compromised workload.

## Readiness check

Present a least-privilege deployment baseline with tests and known isolation limits.

## Related topics

- [Rootless execution and container supply-chain controls](/designing-and-operating-systems/delivery-testing-and-platform/container-supply-chain/)
- [Namespaces, RBAC, and workload isolation](/designing-and-operating-systems/delivery-testing-and-platform/workload-isolation/)
- [Load balancing and network policies](/designing-and-operating-systems/delivery-testing-and-platform/network-policies/)
- [Cloud security posture and preventive guardrails](/designing-and-operating-systems/security-privacy-and-trust/cloud-security-posture-and-guardrails/)

[Back to Security, privacy, and trust](/designing-and-operating-systems/security-privacy-and-trust/)
