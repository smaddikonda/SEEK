---
title: "IP addressing, CIDR, and subnetting"
description: "Calculate network membership and create nonoverlapping address plans."
sidebar:
  order: 20
---

## What it is

IP addresses identify interfaces or logical endpoints for packet forwarding. CIDR expresses prefixes and prefix lengths rather than fixed legacy class boundaries. Subnetting divides a network range into smaller address spaces. IPv4 and IPv6 differ in address size and common allocation conventions.

Address plans influence routing, growth, and private network connectivity. Some cloud providers reserve additional addresses; never apply a universal usable-host formula without accounting for the actual protocol and environment.

## Why it matters

Calculate network membership and create nonoverlapping address plans.

## What to know

- [ ] IPv4 and IPv6 address notation, prefixes, and masks
- [ ] CIDR membership, ranges, prefix size, and subnetting
- [ ] Private and public IPv4; IPv6 scope and address planning
- [ ] Default gateways, overlapping ranges, and route aggregation
- [ ] Provider-specific reservations and capacity planning

## Depth and priority

**Depth:** Apply. **Priority:** Core for this track. **Prerequisites:** Network layering; binary representation.

## Learn

Start with the highlighted pick, then use the other resources to close specific gaps in **What to know**. You do not need to finish them all.

- **Start with this · Read · guide:** [Cloudflare: What is a subnet?](https://www.cloudflare.com/learning/network-layer/what-is-a-subnet/) — Practice network prefixes and subnet boundaries.
- **Watch · YouTube:** [PowerCert: Subnet Mask — Explained](https://www.youtube.com/watch?v=s_Ntt6eTn94) — Work through network/host bits and prefix boundaries.
- **Watch · YouTube:** [Networking Fundamentals: IP Address, Subnet Mask, Gateway](https://www.youtube.com/watch?v=udE60TJG0Qg) — Follow host reachability and default-gateway reasoning.
- **Read · guide:** [Cloudflare: What is the Internet Protocol?](https://www.cloudflare.com/learning/network-layer/internet-protocol/) — Read packet addressing and IP versions.
- **Read · guide:** [Cloudflare: What is the network layer?](https://www.cloudflare.com/learning/network-layer/what-is-the-network-layer/) — Understand addressing and packet forwarding.
- **Read · guide:** [AWS: VPC CIDR blocks](https://docs.aws.amazon.com/vpc/latest/userguide/vpc-cidr-blocks.html) — Use range and overlap examples; provider reservations are not universal.
- **Read · guide:** [Google Cloud: Subnets](https://docs.cloud.google.com/vpc/docs/subnets) — Compare subnet address allocation and cloud implementation constraints.
- **Read · guide:** [Cloudflare: What is routing?](https://www.cloudflare.com/learning/network-layer/what-is-routing/) — Compare packet forwarding, routing tables, and routing protocols.

## Practice

- Split an example /24 into four nonoverlapping /26 networks; identify ranges and distinguish protocol from provider reservations.
- Plan disjoint CIDR blocks for two networks that may later peer, allowing expansion.

## Readiness check

Given addresses and prefixes, calculate membership and explain whether packets need a gateway to reach the destination.

## Related topics

- [Network layering and the TCP/IP model](/technical-foundations/networking-and-web-foundations/network-layering/)
- [Routing, gateways, and network address translation](/technical-foundations/networking-and-web-foundations/routing-and-nat/)
- [Virtual cloud networks, subnets, routing, and NAT](/designing-and-operating-systems/cloud-and-infrastructure-engineering/virtual-cloud-networks/)

[Back to Networking and web foundations](/technical-foundations/networking-and-web-foundations/)
