---
title: "TCP and UDP"
description: "Transport behavior explains latency, connection limits, retransmission, and protocol choices for APIs, media, and realtime systems."
sidebar:
  order: 2
---

## What it is

TCP and UDP are transport protocols used above IP. TCP provides an ordered byte stream with retransmission, flow control, and congestion control. It does not preserve application message boundaries: one write may be read in several pieces, and several writes may arrive together. Applications still need framing and end-to-end success criteria.

UDP sends datagrams without built-in guarantees of delivery, ordering, or duplicate suppression. Applications can build additional behavior above it. QUIC, for example, runs over UDP while providing encrypted, reliable streams and congestion control; using UDP does not automatically make an application unreliable or faster.

IP addressing and routing move packets between networks. Ports identify transport endpoints, while NAT and firewalls affect whether traffic can reach them. A TCP connection is commonly identified by its local and remote IP addresses and ports.

## Why it matters

Transport behavior explains latency, connection limits, retransmission, and protocol choices for APIs, media, and realtime systems.

## What to know

- [ ] IP addresses, IPv4/IPv6, CIDR/subnets, routing, ports, NAT, and firewall boundaries
- [ ] TCP handshake, byte-stream framing, sequence numbers, acknowledgements, FIN and RST
- [ ] Retransmission, flow control versus congestion control; loss and head-of-line blocking
- [ ] UDP datagrams, MTU and fragmentation; application-level reliability
- [ ] QUIC streams over UDP; transport delivery versus successful application processing

## Depth and priority

**Depth:** Apply. **Priority:** Core for this track. **Prerequisites:** Basic binary data and client/server communication.

Use the checklist to find gaps, then practice at the stated depth. Protocol internals beyond the checklist are optional unless your role needs them.

## Learn

Start with the highlighted pick, then use the other resources to close specific gaps in **What to know**. You do not need to finish them all.
- **Start with this · YouTube video:** [PowerCert: TCP vs UDP comparison](https://www.youtube.com/watch?v=uwoD5YsGACg) — Use the animation for transport intuition, then read framing and congestion details.
- **YouTube video:** [ByteByteGo: HTTP/1 to HTTP/2 to HTTP/3](https://www.youtube.com/watch?v=a-sBfyiXysI) — Compare connection reuse and multiplexing; distinguish HTTP versions from application semantics.
- **Open book chapter:** [Ilya Grigorik: Building Blocks of TCP](https://hpbn.co/building-blocks-of-tcp/) — Read handshake, flow control, congestion control, and head-of-line blocking; skip tuning on a first pass.
- **Open book chapter:** [Ilya Grigorik: Building Blocks of UDP](https://hpbn.co/building-blocks-of-udp/) — Read datagrams, NAT state, and application responsibilities.
- **Open book chapter:** [Ilya Grigorik: Primer on Latency and Bandwidth](https://hpbn.co/primer-on-latency-and-bandwidth/) — Separate propagation, transmission, processing, and queueing delay.
- **Illustrated explainer:** [Cloudflare: What is DNS?](https://www.cloudflare.com/learning/dns/what-is-dns/) — Follow recursive resolution and distinguish authoritative servers from resolvers.
- **Engineering article:** [Cloudflare: How to stop running out of ephemeral ports](https://blog.cloudflare.com/how-to-stop-running-out-of-ephemeral-ports-and-start-to-love-long-lived-connections/) — Focus on the connection four-tuple, port exhaustion, and long-lived connections.
- **Scoped guide:** [Amazon VPC: VPC CIDR blocks](https://docs.aws.amazon.com/vpc/latest/userguide/vpc-cidr-blocks.html) — Read the IPv4 CIDR notation and IPv6 sections, then calculate the address range for a /24 and /28 before inspecting transport ports.

For precise details after the introductions:

- **Optional reference:** [RFC 9293: Transmission Control Protocol](https://www.rfc-editor.org/rfc/rfc9293) — The TCP model, connection lifecycle, and reliability. <a class="resource-details" href="/start-here/resource-catalog/#net-tcp-doc" aria-label="Resource details for RFC 9293: Transmission Control Protocol">Resource details</a>
- **Optional reference:** [RFC 768: User Datagram Protocol](https://www.rfc-editor.org/rfc/rfc768) — UDP datagrams and the minimal transport contract. <a class="resource-details" href="/start-here/resource-catalog/#net-udp-doc" aria-label="Resource details for RFC 768: User Datagram Protocol">Resource details</a>

## Practice

- Write a local TCP echo client and server with length-prefixed messages. Deliberately split writes and verify the parser handles partial reads.
- Compare a lost packet in a file transfer, a voice call, and a QUIC-based request. Explain the reliability and latency requirements of each.
- Draw the route from a private-subnet service through NAT to a public endpoint. Identify which addresses, ports, and firewall rules you would inspect when it fails.

## Readiness check

Explain why a successful TCP write does not establish that a remote business operation completed, and choose a transport for three contrasting workloads.

## Related topics

- [Network layering and the TCP/IP model](/technical-foundations/networking-and-web-foundations/network-layering/)
- [IP addressing, CIDR, and subnetting](/technical-foundations/networking-and-web-foundations/ip-addressing-and-subnetting/)
- [Routing, gateways, and network address translation](/technical-foundations/networking-and-web-foundations/routing-and-nat/)
- [TLS](/technical-foundations/networking-and-web-foundations/tls/)
- [HTTP semantics and versions](/technical-foundations/networking-and-web-foundations/http-semantics-and-versions/)
- [Network failures](/technical-foundations/networking-and-web-foundations/network-failures/)

[Back to Networking and web foundations](/technical-foundations/networking-and-web-foundations/)
