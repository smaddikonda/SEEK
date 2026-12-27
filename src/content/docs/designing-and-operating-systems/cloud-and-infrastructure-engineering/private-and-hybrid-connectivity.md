---
title: "Private connectivity, peering, VPNs, and transit networks"
description: "Choose network connectivity patterns with explicit security, routing, and failure tradeoffs."
sidebar:
  order: 9
---

## What it is

Cloud and on-premises networks can connect using peering, encrypted VPN tunnels, dedicated circuits, transit hubs, or private service endpoints. Peering generally connects networks, while a private endpoint exposes access to a specific service without necessarily sharing its broader network. These mechanisms differ in route propagation, bandwidth, encryption, and transitivity.

Private routing is not equivalent to authenticated or authorized access. Verify identity, DNS, network filtering, encryption, redundancy, and return paths separately.

## Why it matters

Choose network connectivity patterns with explicit security, routing, and failure tradeoffs.

## What to know

- [ ] Network peering versus hub-and-spoke transit and private endpoints
- [ ] VPN and dedicated interconnect; bandwidth and redundancy
- [ ] Address overlap, advertised routes, transitivity and DNS
- [ ] Encryption, network segmentation, and service authorization
- [ ] Cross-region connectivity, failover, monitoring, and cost

## Depth and priority

**Depth:** Defend. **Priority:** Role-dependent. **Prerequisites:** Virtual cloud networks; IP routing; TLS.

## Learn

Start with the highlighted pick, then use the other resources to close specific gaps in **What to know**. You do not need to finish them all.

- **Start with this · Read · guide:** [Google Cloud: Choosing a Network Connectivity product](https://docs.cloud.google.com/network-connectivity/docs/how-to/choose-product) — Compare VPN, interconnect, peering, and private connectivity.
- **Watch · YouTube:** [How to Connect Multicloud Securely Without the Public Internet](https://www.youtube.com/watch?v=gm7ST9i6WeA) — Compare private interconnects and the role of network boundaries.
- **Watch · YouTube:** [How Private Connectivity Simplifies Multicloud Networking](https://www.youtube.com/watch?v=Z3yiyQm13k0) — Focus on private network paths and architecture tradeoffs.
- **Read · guide:** [Google Cloud: Cloud VPN overview](https://docs.cloud.google.com/network-connectivity/docs/vpn/concepts/overview) — Read encrypted tunnels, routing, and high-availability options.
- **Read · guide:** [Google Cloud: Networks and tunnel routing](https://docs.cloud.google.com/network-connectivity/docs/vpn/concepts/choosing-networks-routing) — Understand advertised routes and reachability.
- **Read · guide:** [Microsoft: Azure Private Link overview](https://learn.microsoft.com/azure/private-link/private-link-overview) — Distinguish service endpoint access from shared routing.
- **Read · guide:** [Microsoft: What is a private endpoint?](https://learn.microsoft.com/en-us/azure/private-link/private-endpoint-overview/) — Trace private IP connectivity and DNS implications.
- **Read · guide:** [Google Cloud: Network Connectivity Center overview](https://docs.cloud.google.com/network-connectivity/docs/network-connectivity-center/concepts/overview) — Compare hub/spoke and transit patterns.
- **Read · guide:** [Microsoft cloud security benchmark: Network security](https://learn.microsoft.com/en-us/security/benchmark/azure/mcsb-network-security) — Review segmentation and connectivity governance.

## Practice

- Select connectivity for an on-premises analytics pipeline and a service reaching a privately exposed managed database.
- Draw the redundant paths and identify overlapping addresses, DNS dependencies, and how failover is tested.

## Readiness check

Explain the difference between private reachability and authorization, and defend the chosen topology against failure and cost constraints.

## Related topics

- [Virtual cloud networks, subnets, routing, and NAT](/designing-and-operating-systems/cloud-and-infrastructure-engineering/virtual-cloud-networks/)
- [Hybrid cloud, multicloud, and managed-service tradeoffs](/designing-and-operating-systems/cloud-and-infrastructure-engineering/hybrid-multicloud-and-managed-services/)
- [Routing, gateways, and network address translation](/technical-foundations/networking-and-web-foundations/routing-and-nat/)

[Back to Cloud and infrastructure engineering](/designing-and-operating-systems/cloud-and-infrastructure-engineering/)
