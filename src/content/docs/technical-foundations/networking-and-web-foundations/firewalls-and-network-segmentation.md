---
title: "Firewalls, stateful filtering, and network segmentation"
description: "Reduce unnecessary reachability while preserving required traffic and independent authorization checks."
sidebar:
  order: 22
---

## What it is

Firewalls enforce permitted traffic according to rules such as source, destination, protocol, port, or connection state. Stateful filters track flows and often allow return traffic matching established state; stateless filters evaluate packets independently. Application-layer proxies may additionally inspect protocol semantics.

Segmentation divides networks or workloads into controlled trust boundaries to limit unwanted reachability and reduce failure or compromise scope. It complements authentication, encryption, and application authorization rather than replacing them.

## Why it matters

Reduce unnecessary reachability while preserving required traffic and independent authorization checks.

## What to know

- [ ] Ingress and egress, default deny, rule ordering and scope
- [ ] Stateful versus stateless filtering and return traffic
- [ ] Network-level segmentation, workload isolation and least privilege
- [ ] L3/L4 filters versus application-layer controls
- [ ] Testing intended access and blocked paths; logging and change review

## Depth and priority

**Depth:** Apply. **Priority:** Core for this track. **Prerequisites:** Network layering, routing, TCP/UDP.

## Learn

Start with the highlighted pick, then use the other resources to close specific gaps in **What to know**. You do not need to finish them all.

- **Start with this · Read · guide:** [Cloudflare: What is a firewall?](https://www.cloudflare.com/learning/security/what-is-a-firewall/) — Compare filtering and prevention roles.
- **Watch · YouTube:** [What is a Firewall?](https://www.youtube.com/watch?v=kDEX1HXybrU) — Identify rule filtering, trust boundaries, and network traffic.
- **Watch · YouTube:** [IBM Technology: What is a Virtual Private Cloud?](https://www.youtube.com/watch?v=NbkPRn1mqlU) — Connect network isolation and private segments to cloud deployments.
- **Read · guide:** [Cloudflare: What is network segmentation?](https://www.cloudflare.com/learning/security/what-is-network-segmentation/) — Follow the isolation and lateral movement examples.
- **Read · guide:** [Cloudflare: What is zero trust security?](https://www.cloudflare.com/learning/zero-trust/what-is-zero-trust/) — Distinguish network location from trust and access.
- **Read · guide:** [Google Cloud: VPC firewall rules](https://docs.cloud.google.com/firewall/docs/firewalls) — Review stateful firewall rules, direction, targets, and firewall connection tracking.
- **Read · guide:** [Microsoft cloud security benchmark: Network security](https://learn.microsoft.com/en-us/security/benchmark/azure/mcsb-network-security) — Select network segmentation and filtering controls.
- **Read · guide:** [Cloudflare: What is TLS?](https://www.cloudflare.com/learning/ssl/transport-layer-security-tls/) — Distinguish encryption/authentication from network filtering.

## Practice

- Draw allowed flows among a web tier, API tier, and database; include outbound dependencies and expected return traffic.
- Design safe positive and negative connectivity checks in a local test environment and identify what application authorization still must enforce.

## Readiness check

Given a policy and a flow diagram, explain which traffic is permitted and why reachability alone cannot authorize a request.

## Related topics

- [Routing, gateways, and network address translation](/technical-foundations/networking-and-web-foundations/routing-and-nat/)
- [Network diagnostics and troubleshooting tools](/technical-foundations/networking-and-web-foundations/network-diagnostics/)
- [Least privilege](/designing-and-operating-systems/security-privacy-and-trust/least-privilege/)

[Back to Networking and web foundations](/technical-foundations/networking-and-web-foundations/)
