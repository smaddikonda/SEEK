---
title: "QUIC and HTTP/3"
description: "Understand modern HTTP transport tradeoffs without confusing application semantics with wire behavior."
sidebar:
  order: 23
---

## What it is

QUIC is a secure multiplexed transport implemented over UDP. It integrates TLS 1.3 and supports multiple independent streams, connection identifiers, and forms of connection migration. HTTP/3 maps HTTP semantics onto QUIC streams instead of TCP-based HTTP/2 connections.

Independent streams can reduce transport-level head-of-line blocking across streams, but congestion, packet loss within a stream, and application dependencies still affect latency. Deployment must handle UDP reachability, negotiation, compatibility, and fallback. Early data has replay considerations.

## Why it matters

Understand modern HTTP transport tradeoffs without confusing application semantics with wire behavior.

## What to know

- [ ] HTTP/2 over TCP versus HTTP/3 over QUIC
- [ ] Secure handshake, connection identifiers, and stream multiplexing
- [ ] Per-stream ordering, loss recovery, congestion, and head-of-line blocking
- [ ] Connection migration, 0-RTT replay caveats and negotiation
- [ ] UDP reachability, protocol fallback, observability and benchmarking

## Depth and priority

**Depth:** Apply. **Priority:** Role-dependent. **Prerequisites:** TCP and UDP, TLS, HTTP semantics.

## Learn

Start with the highlighted pick, then use the other resources to close specific gaps in **What to know**. You do not need to finish them all.

- **Start with this · Read · guide:** [MDN: Evolution of HTTP](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Evolution_of_HTTP) — Compare HTTP versions, especially HTTP/2 multiplexing and HTTP/3.
- **Watch · YouTube:** [Computerphile: HTTP/3 and the QUIC Protocol](https://www.youtube.com/watch?v=wV9FSyFB8tk) — Follow protocol-stack and handshake changes.
- **Watch · YouTube:** [ByteByteGo: HTTP/1 to HTTP/2 to HTTP/3](https://www.youtube.com/watch?v=a-sBfyiXysI) — Compare multiplexing, transport choices, and connection reuse.
- **Read · guide:** [MDN: QUIC glossary](https://developer.mozilla.org/en-US/docs/Glossary/QUIC) — Use the overview for transport, multiplexing, and secure connections.
- **Read · guide:** [Cloudflare: What is HTTP/3?](https://www.cloudflare.com/learning/performance/what-is-http3/) — Study the move from TCP to QUIC and independent streams.
- **Read · guide:** [Cloudflare: HTTP/3 from root to tip](https://blog.cloudflare.com/http-3-from-root-to-tip/) — Read handshake, transport, and HTTP framing discussion.
- **Read · guide:** [Cloudflare: A Last Call for QUIC](https://blog.cloudflare.com/last-call-for-quic) — Study the motivation for QUIC and how deployment evolves; use current standards for protocol details.
- **Read · optional reference:** [RFC 9000: QUIC](https://www.rfc-editor.org/rfc/rfc9000) — Optional: read the introduction and stream and connection-ID sections; skip wire details.

## Practice

- Compare the effect of a lost TCP packet and a lost QUIC packet carrying data from one of two independent streams.
- Plan a browser test comparing HTTP/2 and HTTP/3 over a controlled, authorized network; include blocked UDP and fallback.

## Readiness check

Explain what HTTP/3 can improve, what it cannot guarantee, and how you would measure whether enabling it helps your application.

## Related topics

- [HTTP semantics and versions](/technical-foundations/networking-and-web-foundations/http-semantics-and-versions/)
- [TCP and UDP](/technical-foundations/networking-and-web-foundations/tcp-and-udp/)
- [Network diagnostics and troubleshooting tools](/technical-foundations/networking-and-web-foundations/network-diagnostics/)

[Back to Networking and web foundations](/technical-foundations/networking-and-web-foundations/)
