---
title: "TLS"
description: "Certificate outages and incorrect trust boundaries can break otherwise healthy services or expose traffic."
sidebar:
  order: 3
---

## What it is

Transport Layer Security protects communication between endpoints by authenticating peers and providing confidentiality and integrity. In typical HTTPS, the server presents a certificate, the client validates its chain and hostname, and the handshake establishes keys for encrypted communication. Mutual TLS additionally authenticates the client with a certificate.

TLS protection ends where the TLS connection terminates. If a load balancer decrypts a request and forwards plaintext, that second hop needs its own security decision. Certificate validation, private-key handling, renewal, and protocol configuration are operational responsibilities, not properties supplied by encryption alone.

TLS 1.3 simplifies the handshake compared with older versions. Session resumption can reduce setup cost, while early data has replay considerations. TLS does not replace application authorization, input validation, or protection of stored data.

## Why it matters

Certificate outages and incorrect trust boundaries can break otherwise healthy services or expose traffic.

## What to know

- [ ] Certificate chains, trust stores, hostname validation, expiration, and renewal
- [ ] Handshake, key agreement, forward secrecy, TLS 1.2 versus 1.3
- [ ] SNI and ALPN; HTTP negotiation and shared endpoints
- [ ] TLS termination, re-encryption, mutual TLS, and private-key custody
- [ ] Resumption and early-data replay; why disabling validation is unsafe

## Depth and priority

**Depth:** Apply. **Priority:** Core for this track. **Prerequisites:** TCP and UDP; public-key cryptography at a conceptual level.

Use the checklist to find gaps, then practice at the stated depth. Protocol internals beyond the checklist are optional unless your role needs them.

## Learn

Start with the highlighted pick, then use the other resources to close specific gaps in **What to know**. You do not need to finish them all.
- **Start with this · YouTube video:** [ByteByteGo: SSL, TLS, HTTPS Explained](https://www.youtube.com/watch?v=j9QmMEWmcfo) — Watch the certificate and key-exchange overview before the packet walkthrough.
- **YouTube video:** [ByteByteGo: HTTP/1 to HTTP/2 to HTTP/3](https://www.youtube.com/watch?v=a-sBfyiXysI) — Compare connection reuse and multiplexing; distinguish HTTP versions from application semantics.
- **Illustrated explainer:** [Cloudflare: What is TLS?](https://www.cloudflare.com/learning/ssl/transport-layer-security-tls/) — Separate encryption, authentication, and integrity.
- **Short explainer:** [Cloudflare: Why use TLS 1.3?](https://www.cloudflare.com/learning/ssl/why-use-tls-1.3/) — Compare handshake round trips and removed legacy cryptography.
- **Illustrated tutorial:** [Let's Encrypt: How It Works](https://letsencrypt.org/how-it-works/) — Trace domain validation, certificate issuance, renewal, and revocation.
- **Short explainer:** [Cloudflare: What is mutual TLS?](https://www.cloudflare.com/learning/access-management/what-is-mutual-tls/) — Compare server-only and mutual certificate authentication.
- **Interactive packet walkthrough:** [The Illustrated TLS 1.3 Connection](https://tls13.xargs.org/) — Inspect ClientHello, key agreement, certificates, and encrypted records; follow the overview before byte details.
- **Open book chapter:** [Ilya Grigorik: Transport Layer Security](https://hpbn.co/transport-layer-security-tls/) — Focus on trust chains, SNI, ALPN, and resumption; historical handshake examples predate TLS 1.3.

For precise details after the introductions:

- **Optional reference:** [RFC 8446: The Transport Layer Security (TLS) Protocol Version 1.3](https://www.rfc-editor.org/rfc/rfc8446) — TLS 1.3 handshake and security properties. <a class="resource-details" href="/start-here/resource-catalog/#net-tls-doc" aria-label="Resource details for RFC 8446: The Transport Layer Security (TLS) Protocol Version 1.3">Resource details</a>

## Practice

- Inspect a public endpoint with openssl s_client or browser security tools. Identify the hostname, issuer, chain, expiration, and negotiated protocol.
- Draw browser-to-edge-to-origin TLS boundaries. Specify which identity is checked at each hop and who renews each certificate.
- Design a certificate rotation with overlapping validity, monitoring, and rollback. Include a client with an outdated trust store.

## Readiness check

Diagnose hostname mismatch, expired certificate, and untrusted issuer errors without disabling certificate validation.

## Related topics

- [DNS](/technical-foundations/networking-and-web-foundations/dns/)
- [Proxies](/technical-foundations/networking-and-web-foundations/proxies/)
- [Connection management](/technical-foundations/networking-and-web-foundations/connection-management/)

[Back to Networking and web foundations](/technical-foundations/networking-and-web-foundations/)
