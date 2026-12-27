---
title: "Network layering and the TCP/IP model"
description: "Trace encapsulation and diagnose failures at the right protocol boundary."
sidebar:
  order: 19
---

## What it is

Networking layers separate concerns: links move frames between local peers, IP provides addressing and forwarding, transport protocols connect communication endpoints, and application protocols express application behavior. The OSI model is a teaching framework; real Internet protocols are often described using fewer TCP/IP layers and do not fit neatly into one layer.

Encapsulation adds and interprets headers along the path. Check the layer relevant to an observed failure; the success of one layer does not prove success of another.

## Why it matters

Trace encapsulation and diagnose failures at the right protocol boundary.

## What to know

- [ ] OSI reference model versus TCP/IP stack
- [ ] Frames, packets, segments/datagrams, and application messages
- [ ] MAC addresses, IP addresses, ports and application names
- [ ] Encapsulation, MTU, intermediaries and layer boundaries
- [ ] Layer-by-layer reasoning about connectivity and failures

## Depth and priority

**Depth:** Apply. **Priority:** Core for this track. **Prerequisites:** Basic client/server communication.

## Learn

Start with the highlighted pick, then use the other resources to close specific gaps in **What to know**. You do not need to finish them all.

- **Start with this · Read · guide:** [Cloudflare: What is the OSI model?](https://www.cloudflare.com/learning/ddos/glossary/open-systems-interconnection-model-osi/) — Map protocols to layers and use the model to ask diagnostic questions.
- **Watch · YouTube:** [IT Dose: OSI Model Explained — The 7 Layers](https://www.youtube.com/watch?v=61kRxdZ5p-o) — Map an application message through transport, network, and link layers.
- **Watch · YouTube:** [OSI Model: A Practical Perspective](https://www.youtube.com/watch?v=LkolbURrtTs) — Use the encapsulation and troubleshooting examples; remember that real protocols do not always map perfectly.
- **Read · guide:** [Cloudflare: Network layers](https://developers.cloudflare.com/fundamentals/reference/network-layers/) — Compare the layers and typical protocols.
- **Read · guide:** [Cloudflare: What is the network layer?](https://www.cloudflare.com/learning/network-layer/what-is-the-network-layer/) — Understand addressing and packet forwarding.
- **Read · guide:** [Cloudflare: What is the Internet Protocol?](https://www.cloudflare.com/learning/network-layer/internet-protocol/) — Read packet addressing and IP versions.
- **Read · guide:** [Ilya Grigorik: Building Blocks of TCP](https://hpbn.co/building-blocks-of-tcp/) — Read handshake, congestion, reliability, and byte-stream model.
- **Read · guide:** [MDN: Overview of HTTP](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Overview) — Study the application message, intermediaries, and underlying transports.

## Practice

- Draw the headers and endpoints for a browser request through a router and reverse proxy.
- Classify DNS failure, TCP refusal, TLS validation error, and HTTP 403 by evidence and responsibility.

## Readiness check

Explain the distinction between successful packet forwarding, transport connection, and successful application request.

## Related topics

- [IP addressing, CIDR, and subnetting](/technical-foundations/networking-and-web-foundations/ip-addressing-and-subnetting/)
- [TCP and UDP](/technical-foundations/networking-and-web-foundations/tcp-and-udp/)
- [Network diagnostics and troubleshooting tools](/technical-foundations/networking-and-web-foundations/network-diagnostics/)

[Back to Networking and web foundations](/technical-foundations/networking-and-web-foundations/)
