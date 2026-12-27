---
title: "Networking and web foundations"
description: "Understand, measure, and troubleshoot the path from browser to backend."
sidebar:
  order: 5
---

Follow a request from name resolution through secure transport, intermediaries, application protocols, and failure recovery. This track connects browser behavior with the service boundaries engineers build and operate.

Each topic gives a short definition, a checklist of concepts, curated learning links, practice scenarios, and an observable readiness check. Use it for everyday engineering, finding gaps, or preparing to explain a design.

## Topics

| Topic | What to focus on | Depth | Priority |
|---|---|---|---|
| [Network layering and the TCP/IP model](/technical-foundations/networking-and-web-foundations/network-layering/) | Trace encapsulation and diagnose failures at the right protocol boundary. | Apply | Core |
| [IP addressing, CIDR, and subnetting](/technical-foundations/networking-and-web-foundations/ip-addressing-and-subnetting/) | Calculate network membership and create nonoverlapping address plans. | Apply | Core |
| [Routing, gateways, and network address translation](/technical-foundations/networking-and-web-foundations/routing-and-nat/) | Trace next-hop selection, address translation, and the return path through a network. | Apply | Core |
| [Firewalls, stateful filtering, and network segmentation](/technical-foundations/networking-and-web-foundations/firewalls-and-network-segmentation/) | Reduce unnecessary reachability while preserving required traffic and independent authorization checks. | Apply | Core |
| [DNS](/technical-foundations/networking-and-web-foundations/dns/) | Recursive versus authoritative DNS; delegation, zones, and resolvers | Apply | Core |
| [TCP and UDP](/technical-foundations/networking-and-web-foundations/tcp-and-udp/) | IP addresses, IPv4/IPv6, CIDR/subnets, routing, ports, NAT, and firewall boundaries | Apply | Core |
| [TLS](/technical-foundations/networking-and-web-foundations/tls/) | Certificate chains, trust stores, hostname validation, expiration, and renewal | Apply | Core |
| [HTTP semantics and versions](/technical-foundations/networking-and-web-foundations/http-semantics-and-versions/) | Methods; safe versus idempotent operations; GET/HEAD/POST/PUT/PATCH/DELETE | Apply | Core |
| [QUIC and HTTP/3](/technical-foundations/networking-and-web-foundations/quic-and-http3/) | Understand modern HTTP transport tradeoffs without confusing application semantics with wire behavior. | Apply | Role-dependent |
| [Connection management](/technical-foundations/networking-and-web-foundations/connection-management/) | Connection setup cost, reuse, idle timeouts, maximum age, and closure | Apply | Core |
| [Proxies](/technical-foundations/networking-and-web-foundations/proxies/) | Forward versus reverse proxies; gateways versus load-balancing functions | Apply | Core |
| [Load balancing](/technical-foundations/networking-and-web-foundations/load-balancing/) | L4 versus L7; connection-level versus request-level balancing | Defend | Core |
| [CDNs](/technical-foundations/networking-and-web-foundations/cdns/) | Edge points of presence, origin fetches, shields, and routing | Apply | Core |
| [Caching semantics](/technical-foundations/networking-and-web-foundations/caching-semantics/) | Freshness, age, max-age, s-maxage, and heuristic caching | Apply | Core |
| [Cookies and sessions](/technical-foundations/networking-and-web-foundations/cookies-and-sessions/) | Set-Cookie versus Cookie; domain/path scope, expiration, and host-only cookies | Apply | Core |
| [WebSockets](/technical-foundations/networking-and-web-foundations/websockets/) | Handshake and origin validation; ws versus wss; proxy support | Implement | Role-dependent |
| [Server-sent events](/technical-foundations/networking-and-web-foundations/server-sent-events/) | Event-stream framing, data/event/id/retry fields, UTF-8, and comments | Implement | Role-dependent |
| [RPC](/technical-foundations/networking-and-web-foundations/rpc/) | IDLs, generated stubs, unary/client-streaming/server-streaming/bidirectional calls | Apply | Core |
| [Serialization](/technical-foundations/networking-and-web-foundations/serialization/) | JSON versus schema-based binary formats; encoding versus compression | Implement | Core |
| [Timeouts](/technical-foundations/networking-and-web-foundations/timeouts/) | Connect, handshake, read/write, idle, pool-acquisition, and total timeouts | Defend | Core |
| [Connection pooling](/technical-foundations/networking-and-web-foundations/connection-pooling/) | Pool scope, ownership, reuse, maximum connections, and per-origin limits | Implement | Core |
| [Network failures](/technical-foundations/networking-and-web-foundations/network-failures/) | Name resolution, routing, firewall, connect, TLS, protocol, and application failures | Defend | Core |
| [Network diagnostics and troubleshooting tools](/technical-foundations/networking-and-web-foundations/network-diagnostics/) | Identify whether DNS, routing, transport, TLS, or application behavior causes a request failure. | Implement | Core |
| [Browser-to-backend request lifecycle](/technical-foundations/networking-and-web-foundations/browser-to-backend-request-lifecycle/) | URL/origin/site, service workers, browser caches, redirects, and CORS preflights | Defend | Core |

Core means a foundation for this track. WebSockets, server-sent events, and QUIC/HTTP/3 are role-dependent at their respective depths; every reader should understand when each fits. The [topic format](/start-here/topic-format/) explains the depth and priority labels.

## Suggested routes

- **Build the foundation:** [Network layering and the TCP/IP model](/technical-foundations/networking-and-web-foundations/network-layering/) → [IP addressing, CIDR, and subnetting](/technical-foundations/networking-and-web-foundations/ip-addressing-and-subnetting/) → [Routing, gateways, and network address translation](/technical-foundations/networking-and-web-foundations/routing-and-nat/) → [Firewalls and network segmentation](/technical-foundations/networking-and-web-foundations/firewalls-and-network-segmentation/) → [TCP and UDP](/technical-foundations/networking-and-web-foundations/tcp-and-udp/) → [DNS](/technical-foundations/networking-and-web-foundations/dns/) → [TLS](/technical-foundations/networking-and-web-foundations/tls/) → [HTTP semantics and versions](/technical-foundations/networking-and-web-foundations/http-semantics-and-versions/). Continue to [QUIC and HTTP/3](/technical-foundations/networking-and-web-foundations/quic-and-http3/) where relevant.
- **Build browser-facing services:** Foundation → [Caching semantics](/technical-foundations/networking-and-web-foundations/caching-semantics/) → [Cookies and sessions](/technical-foundations/networking-and-web-foundations/cookies-and-sessions/) → [CDNs](/technical-foundations/networking-and-web-foundations/cdns/) → [Browser-to-backend request lifecycle](/technical-foundations/networking-and-web-foundations/browser-to-backend-request-lifecycle/). Include origin, CORS, and preflight behavior in HTTP.
- **Operate backend services:** Foundation → [Connection management](/technical-foundations/networking-and-web-foundations/connection-management/) → [Proxies](/technical-foundations/networking-and-web-foundations/proxies/) → [Load balancing](/technical-foundations/networking-and-web-foundations/load-balancing/) → [Connection pooling](/technical-foundations/networking-and-web-foundations/connection-pooling/) → [Timeouts](/technical-foundations/networking-and-web-foundations/timeouts/) → [Network failures](/technical-foundations/networking-and-web-foundations/network-failures/) → [Network diagnostics](/technical-foundations/networking-and-web-foundations/network-diagnostics/).
- **Design service contracts:** Foundation → [Serialization](/technical-foundations/networking-and-web-foundations/serialization/) → [Timeouts](/technical-foundations/networking-and-web-foundations/timeouts/) → [RPC](/technical-foundations/networking-and-web-foundations/rpc/). Use those prerequisites before evaluating a framework.
- **Add realtime delivery:** Foundation → [Connection management](/technical-foundations/networking-and-web-foundations/connection-management/) → [WebSockets](/technical-foundations/networking-and-web-foundations/websockets/) and [Server-sent events](/technical-foundations/networking-and-web-foundations/server-sent-events/). Compare delivery, recovery, slow consumers, and intermediary behavior.

These are suggested study sequences, not prerequisites enforced by navigation. Return to the request lifecycle after studying individual layers.

## Learning resources

Every topic starts with primary documentation or an original engineering source. Relevant topics also include short YouTube explainers from ByteByteGo or PowerCert Animated Videos. Videos provide a visual introduction; use the linked documentation for precise behavior, configuration, and current security guidance.

The [resource catalog](/start-here/resource-catalog/) records format, prerequisites, scope, and suggested study time. Audience metrics change, so they are not used as a readiness measure.

## Books for deeper study

Choose one general networking text, then use the browser and sockets books for practical depth. Topic pages provide shorter starting points.

| Book | Best fit and suggested reading | Access |
|---|---|---|
| [Computer Networking: A Top-Down Approach — James Kurose and Keith Ross](https://gaia.cs.umass.edu/kurose_ross/) | A coherent first networking course. Start with application and transport layers, then IP/routing; pair the reading with the authors' Wireshark labs. | Paid textbook; companion lectures, animations, and labs are free. |
| [High Performance Browser Networking — Ilya Grigorik](https://hpbn.co/) | Latency, TCP/UDP/TLS, HTTP, and browser streaming APIs. Select chapters to match the request path. Historical optimization advice and older TLS examples need comparison with current implementations. | Free online; print edition available. |
| [Computer Networks: A Systems Approach — Larry Peterson and Bruce Davie](https://book.systemsapproach.org/) | Layering, network architecture, reliable transport, congestion control, and implementation tradeoffs. Useful after the first browser-to-backend walkthrough. | Open online textbook. |
| [Beej's Guide to Network Programming — Brian Hall](https://beej.us/guide/bgnet/) | Socket programming, address resolution, TCP clients/servers, and UDP. Work through one local client/server; basic C is a prerequisite. | Free online; print edition available. |
| [Everything curl — Daniel Stenberg and contributors](https://everything.curl.dev/) | A practical companion for inspecting HTTP, DNS, proxies, TLS, timeouts, and connection reuse from a terminal. Read by the failure you are investigating. | Free online. |

## Overarching courses and practical resources

- [Kurose's online networking lectures](https://gaia.cs.umass.edu/kurose_ross/online_lectures.htm) — Short university videos arranged by the textbook's layers; start with HTTP, DNS, transport, and congestion control.
- [Kurose/Ross Wireshark labs](https://gaia.cs.umass.edu/kurose_ross/wireshark.php) — Guided packet observations for HTTP, DNS, TCP, UDP, IP, and TLS; use the supplied traces when capture is unavailable.
- [MDN: HTTP guides](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides) — A reference map for HTTP semantics, caching, cookies, CORS, connections, and proxies. Follow the focused links on topic pages rather than reading the whole index.
- [Julia Evans: DNS in a weekend](https://implement-dns.wizardzines.com/) — A small Python resolver project that makes recursion and packet formats concrete.
- [The Illustrated TLS 1.3 Connection](https://tls13.xargs.org/) — An interactive annotated handshake for connecting certificate and key-exchange concepts to wire data.
- [Shopify: Toxiproxy](https://github.com/Shopify/toxiproxy#readme) — A local fault-injection tool for latency, bandwidth limits, resets, and recovery exercises.

## Track readiness

- [ ] Trace a cold and warm browser request through caches, DNS, transport, TLS, intermediaries, application code, and dependencies.
- [ ] Explain HTTP semantics separately from HTTP versions, and distinguish transport delivery from successful application processing.
- [ ] Choose safe cache and session policies, including shared-cache privacy, browser credential rules, and trust boundaries.
- [ ] Defend routing, pool limits, deadlines, and retry budgets under ordinary load, deployments, and partial failure.
- [ ] Diagnose a slow or failing request with evidence from DevTools, client metrics, proxy logs, and service traces.
- [ ] For realtime work, implement reconnect and recovery behavior and bound resources for slow consumers.

Keep a request-path diagram, a measured waterfall or trace, and one failure investigation as evidence. Aim to explain decisions and demonstrate behavior rather than memorize protocol trivia.

