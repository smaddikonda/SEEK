---
title: "Virtual cloud networks, subnets, routing, and NAT"
description: "Design and reason about isolated networks and permitted packet paths."
sidebar:
  order: 8
---

## What it is

A virtual cloud network defines logical connectivity and isolation between resources. Subnets allocate address ranges; route tables choose next hops; gateways and network address translation connect selected networks or external destinations. Firewalls or security policies independently determine which traffic is permitted.

A subnet is not inherently public or private in every platform. Reachability depends on addresses, route targets, endpoints, and filtering along the path. Plan address allocation and failure boundaries before creating links between networks.

## Why it matters

Design and reason about isolated networks and permitted packet paths.

## What to know

- [ ] CIDR plans, subnet scope, IPv4/IPv6, overlap avoidance
- [ ] Routes, next hop, route precedence and return path
- [ ] Public and private reachability, internet and NAT gateways
- [ ] Stateful versus stateless filtering; ingress and egress
- [ ] Network segmentation, DNS and traffic-path diagnosis

## Depth and priority

**Depth:** Implement. **Priority:** Core for this track. **Prerequisites:** IP addressing, routing, and firewalls.

## Learn

Start with the highlighted pick, then use the other resources to close specific gaps in **What to know**. You do not need to finish them all.

- **Start with this · Read · guide:** [Google Cloud: VPC networks](https://docs.cloud.google.com/vpc/docs/vpc) — Explore network scope, subnets, routing, and firewall boundaries.
- **Watch · YouTube:** [IBM Technology: What is a Virtual Private Cloud?](https://www.youtube.com/watch?v=NbkPRn1mqlU) — Map logical isolation, subnets, and connectivity.
- **Watch · YouTube:** [AWS Networking: VPC, Subnet, NAT Gateway, Internet Gateway, Route Table](https://www.youtube.com/watch?v=A5tDuJVAVEA) — Trace routes from public and private subnets in one implementation.
- **Read · guide:** [Google Cloud: Subnets](https://docs.cloud.google.com/vpc/docs/subnets) — Read subnet address ranges, regions, and IP allocation.
- **Read · guide:** [Google Cloud: Routes](https://docs.cloud.google.com/vpc/docs/routes) — Trace destination ranges, route selection, and next hops.
- **Read · guide:** [AWS: Configure route tables](https://docs.aws.amazon.com/vpc/latest/userguide/VPC_Route_Tables.html) — Compare subnet association, target, and route decisions.
- **Read · guide:** [Google Cloud: Cloud NAT overview](https://docs.cloud.google.com/nat/docs/overview) — Read translation, outbound connectivity, and port allocation.
- **Read · guide:** [Google Cloud: VPC firewall rules](https://docs.cloud.google.com/firewall/docs/firewalls) — Compare rule directions, targets, and stateful processing.
- **Read · guide:** [AWS: VPC CIDR blocks](https://docs.aws.amazon.com/vpc/latest/userguide/vpc-cidr-blocks.html) — Work through address ranges and overlap constraints.

## Practice

- Design a two-zone address plan for a public API and private workers; trace inbound and outbound paths.
- Explain why an instance with a private address can reach an external package mirror while remaining unreachable from unsolicited inbound traffic.

## Readiness check

Given a source, destination, route and policy diagram, predict whether a connection succeeds and identify the next diagnostic evidence.

## Related topics

- [Private connectivity, peering, VPNs, and transit networks](/designing-and-operating-systems/cloud-and-infrastructure-engineering/private-and-hybrid-connectivity/)
- [Cloud IAM and workload identity](/designing-and-operating-systems/cloud-and-infrastructure-engineering/cloud-identity-and-access/)
- [IP addressing, CIDR, and subnetting](/technical-foundations/networking-and-web-foundations/ip-addressing-and-subnetting/)

[Back to Cloud and infrastructure engineering](/designing-and-operating-systems/cloud-and-infrastructure-engineering/)
