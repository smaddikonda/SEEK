---
title: "Routing, gateways, and network address translation"
description: "Trace next-hop selection, address translation, and the return path through a network."
sidebar:
  order: 21
---

## What it is

Routers forward packets according to destination prefixes and routing policy. In many routing contexts the most specific matching prefix wins; route sources and preferences can resolve ties. A default route applies when no more specific route is selected.

Network address translation changes addresses and, commonly, ports. It maintains mapping state for certain flows, which introduces capacity and failure boundaries. NAT does not itself prove that access is secure, and asymmetric routing can disrupt stateful devices.

## Why it matters

Trace next-hop selection, address translation, and the return path through a network.

## What to know

- [ ] Route table, destination prefix, next hop, and default gateway
- [ ] Longest-prefix match, static and dynamic routing; priorities
- [ ] Source and destination NAT, port translation and connection state
- [ ] Return path, asymmetric routing, and overlapping networks
- [ ] Port exhaustion, route failures, and diagnostic evidence

## Depth and priority

**Depth:** Apply. **Priority:** Core for this track. **Prerequisites:** IP addressing and TCP/UDP.

## Learn

Start with the highlighted pick, then use the other resources to close specific gaps in **What to know**. You do not need to finish them all.

- **Start with this · Read · guide:** [Cloudflare: What is routing?](https://www.cloudflare.com/learning/network-layer/what-is-routing/) — Compare packet forwarding, routing tables, and routing protocols.
- **Watch · YouTube:** [PowerCert: NAT Explained](https://www.youtube.com/watch?v=FTUV0t6JaDA) — Trace translated addresses and return traffic.
- **Watch · YouTube:** [Routing Tables — CCNA Explained](https://www.youtube.com/watch?v=CGmTvukObOw) — Inspect destination prefixes and next-hop decisions.
- **Read · guide:** [Cloudflare: What is the network layer?](https://www.cloudflare.com/learning/network-layer/what-is-the-network-layer/) — Understand addressing and packet forwarding.
- **Read · guide:** [Google Cloud: Routes](https://docs.cloud.google.com/vpc/docs/routes) — Read destination prefix, next hop, and route priority.
- **Read · guide:** [Google Cloud: Cloud NAT overview](https://docs.cloud.google.com/nat/docs/overview) — Explore address translation and shared-port constraints.
- **Read · guide:** [Cloudflare: How to stop running out of ephemeral ports](https://blog.cloudflare.com/how-to-stop-running-out-of-ephemeral-ports-and-start-to-love-long-lived-connections/) — Connect source ports, connection reuse, and resource exhaustion.
- **Read · guide:** [AWS: Configure route tables](https://docs.aws.amazon.com/vpc/latest/userguide/VPC_Route_Tables.html) — Follow route destination and target decisions.
- **Read · focused reference:** [Linux manual: ip-route(8)](https://man7.org/linux/man-pages/man8/ip-route.8.html) — Use local route lookups and inspect next hops.

## Practice

- Trace two packets through different matching routes and select the next hop; explain the return path.
- Sketch an outbound NAT mapping for two clients reaching the same service, then reason about port exhaustion.

## Readiness check

Predict how a packet is forwarded and translated, and identify whether a failed connection stems from missing routes, NAT, policy, or endpoint state.

## Related topics

- [IP addressing, CIDR, and subnetting](/technical-foundations/networking-and-web-foundations/ip-addressing-and-subnetting/)
- [Firewalls, stateful filtering, and network segmentation](/technical-foundations/networking-and-web-foundations/firewalls-and-network-segmentation/)
- [Network diagnostics and troubleshooting tools](/technical-foundations/networking-and-web-foundations/network-diagnostics/)

[Back to Networking and web foundations](/technical-foundations/networking-and-web-foundations/)
