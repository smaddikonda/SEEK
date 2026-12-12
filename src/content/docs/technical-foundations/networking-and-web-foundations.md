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
| [DNS](/technical-foundations/networking-and-web-foundations/dns/) | Recursive versus authoritative DNS; delegation, zones, and resolvers | Apply | Core |
| [TCP and UDP](/technical-foundations/networking-and-web-foundations/tcp-and-udp/) | IP addresses, IPv4/IPv6, CIDR/subnets, routing, ports, NAT, and firewall boundaries | Apply | Core |
| [TLS](/technical-foundations/networking-and-web-foundations/tls/) | Certificate chains, trust stores, hostname validation, expiration, and renewal | Apply | Core |
| [HTTP semantics and versions](/technical-foundations/networking-and-web-foundations/http-semantics-and-versions/) | Methods; safe versus idempotent operations; GET/HEAD/POST/PUT/PATCH/DELETE | Apply | Core |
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
| [Browser-to-backend request lifecycle](/technical-foundations/networking-and-web-foundations/browser-to-backend-request-lifecycle/) | URL/origin/site, service workers, browser caches, redirects, and CORS preflights | Defend | Core |

Core means a foundation for this track. WebSockets and server-sent events are role-dependent at implementation depth; every reader should understand when each fits. The [topic format](/start-here/topic-format/) explains the depth and priority labels.

## Suggested routes

- **Build the foundation:** [TCP and UDP](/technical-foundations/networking-and-web-foundations/tcp-and-udp/) → [DNS](/technical-foundations/networking-and-web-foundations/dns/) → [TLS](/technical-foundations/networking-and-web-foundations/tls/) → [HTTP semantics and versions](/technical-foundations/networking-and-web-foundations/http-semantics-and-versions/). Cover IP addressing, routing, ports, NAT, and firewalls within TCP and UDP.
- **Build browser-facing services:** Foundation → [Caching semantics](/technical-foundations/networking-and-web-foundations/caching-semantics/) → [Cookies and sessions](/technical-foundations/networking-and-web-foundations/cookies-and-sessions/) → [CDNs](/technical-foundations/networking-and-web-foundations/cdns/) → [Browser-to-backend request lifecycle](/technical-foundations/networking-and-web-foundations/browser-to-backend-request-lifecycle/). Include origin, CORS, and preflight behavior in HTTP.
- **Operate backend services:** Foundation → [Connection management](/technical-foundations/networking-and-web-foundations/connection-management/) → [Proxies](/technical-foundations/networking-and-web-foundations/proxies/) → [Load balancing](/technical-foundations/networking-and-web-foundations/load-balancing/) → [Connection pooling](/technical-foundations/networking-and-web-foundations/connection-pooling/) → [Timeouts](/technical-foundations/networking-and-web-foundations/timeouts/) → [Network failures](/technical-foundations/networking-and-web-foundations/network-failures/).
- **Design service contracts:** Foundation → [Serialization](/technical-foundations/networking-and-web-foundations/serialization/) → [Timeouts](/technical-foundations/networking-and-web-foundations/timeouts/) → [RPC](/technical-foundations/networking-and-web-foundations/rpc/). Use those prerequisites before evaluating a framework.
- **Add realtime delivery:** Foundation → [Connection management](/technical-foundations/networking-and-web-foundations/connection-management/) → [WebSockets](/technical-foundations/networking-and-web-foundations/websockets/) and [Server-sent events](/technical-foundations/networking-and-web-foundations/server-sent-events/). Compare delivery, recovery, slow consumers, and intermediary behavior.

These are suggested study sequences, not prerequisites enforced by navigation. Return to the request lifecycle after studying individual layers.

## Learning resources

Every topic starts with primary documentation or an original engineering source. Relevant topics also include short YouTube explainers from ByteByteGo or PowerCert Animated Videos. Videos provide a visual introduction; use the linked documentation for precise behavior, configuration, and current security guidance.

The [resource catalog](/start-here/resource-catalog/) records format, prerequisites, scope, and suggested study time. Audience metrics change, so they are not used as a readiness measure.

## Track readiness

- [ ] Trace a cold and warm browser request through caches, DNS, transport, TLS, intermediaries, application code, and dependencies.
- [ ] Explain HTTP semantics separately from HTTP versions, and distinguish transport delivery from successful application processing.
- [ ] Choose safe cache and session policies, including shared-cache privacy, browser credential rules, and trust boundaries.
- [ ] Defend routing, pool limits, deadlines, and retry budgets under ordinary load, deployments, and partial failure.
- [ ] Diagnose a slow or failing request with evidence from DevTools, client metrics, proxy logs, and service traces.
- [ ] For realtime work, implement reconnect and recovery behavior and bound resources for slow consumers.

Keep a request-path diagram, a measured waterfall or trace, and one failure investigation as evidence. Aim to explain decisions and demonstrate behavior rather than memorize protocol trivia.
