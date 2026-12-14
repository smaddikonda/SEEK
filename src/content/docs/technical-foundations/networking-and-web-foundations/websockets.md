---
title: "WebSockets"
description: "Chat, collaborative editing, and interactive dashboards need explicit decisions about duplex traffic, state, recovery, and backpressure."
sidebar:
  order: 11
---

## What it is

WebSocket provides a persistent, bidirectional channel between a client and server. After establishing the connection, both peers can exchange framed messages without issuing a new HTTP request for every application message. Browser clients use a WebSocket API; secure connections normally use the wss scheme.

A live connection provides transport ordering for messages on that connection. It does not automatically persist events, recover messages after a disconnect, or guarantee business-level exactly-once processing. Applications must define acknowledgements, replay, deduplication, and recovery where needed.

Connection state also creates operational work: heartbeats, authentication expiry, bounded queues for slow consumers, load balancing, and graceful draining. A large connection count is a different capacity problem from a large request rate.

## Why it matters

Chat, collaborative editing, and interactive dashboards need explicit decisions about duplex traffic, state, recovery, and backpressure.

## What to know

- [ ] Handshake and origin validation; ws versus wss; proxy support
- [ ] Frames/messages, binary versus text, message sizes, and ordering scope
- [ ] Authentication, authorization changes, token expiry, and connection lifetime
- [ ] Heartbeats, reconnect backoff, replay cursors, and deduplication
- [ ] Slow consumers, bounded buffers, fan-out, routing, and graceful draining

## Depth and priority

**Depth:** Implement. **Priority:** Role-dependent. **Prerequisites:** HTTP semantics and versions; connection management.

Everyone should explain the tradeoffs; implement this topic when building streaming or realtime applications.

## Learn

Start with the highlighted pick, then use the other resources to close specific gaps in **What to know**. You do not need to finish them all.
- **Start with this · YouTube tutorial:** [Hussein Nasser: WebSockets Crash Course](https://www.youtube.com/watch?v=2Nt-ZrNP22A) — Watch 5:40–14:30 for handshake and use cases, then 14:30–36:40 for the local code example.
- **YouTube selected chapters:** [Hussein Nasser: Scaling and Securing WebSockets](https://www.youtube.com/watch?v=XgFzHXOk8IQ&t=7993s) — Watch Scaling WebSockets at 2:13:13 and Securing WebSockets at 2:33:30; skip the earlier HTTP introduction.
- **Hands-on tutorial:** [MDN: Writing WebSocket client applications](https://developer.mozilla.org/en-US/docs/Web/API/WebSockets_API/Writing_WebSocket_client_applications) — Build a client with open/message/error/close handlers and inspect bufferedAmount.
- **Implementation tutorial:** [MDN: Writing WebSocket servers](https://developer.mozilla.org/en-US/docs/Web/API/WebSockets_API/Writing_WebSocket_servers) — Study handshakes, origin checks, framing, ping/pong, and connection closure.
- **Open book chapter:** [Ilya Grigorik: WebSocket](https://hpbn.co/websocket/) — Read framing, subprotocols, overhead, and performance considerations.
- **Runnable examples:** [ws: Node.js WebSocket library examples](https://github.com/websockets/ws#readme) — Use authentication, broadcast, heartbeat, and broken-connection examples; basic Node.js required.
- **Scoped security guide:** [OWASP: WebSocket Security Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/WebSocket_Security_Cheat_Sheet.html) — Read origin validation, session expiry, message limits, and denial-of-service defenses.
- **Short implementation guide:** [NGINX: WebSocket proxying](https://nginx.org/en/docs/http/websocket.html) — Follow Upgrade/Connection header handling and idle timeout behavior.
- **Short guide:** [gRPC: Flow Control](https://grpc.io/docs/guides/flow-control/) — Understand write buffering and slow receivers in streaming RPCs.

For precise details after the introductions:

- **Optional reference:** [MDN: The WebSocket API](https://developer.mozilla.org/en-US/docs/Web/API/WebSockets_API) — Browser WebSocket behavior and implementation starting points. <a class="resource-details" href="/start-here/resource-catalog/#net-ws-doc" aria-label="Resource details for MDN: The WebSocket API">Resource details</a>

## Practice

- Build a local two-client chat. Add application message IDs and reconnect behavior, then demonstrate which messages can be lost or duplicated.
- Simulate a slow recipient and bound its outgoing queue. Choose whether to disconnect, drop replaceable updates, or apply backpressure.
- Design a rolling deployment for thousands of active connections. Specify draining, reconnect jitter, reauthentication, and recovery.

## Readiness check

Choose WebSocket or SSE for a scenario and demonstrate a reconnect protocol with explicit ordering and delivery guarantees.

## Related topics

- [Server-sent events](/technical-foundations/networking-and-web-foundations/server-sent-events/)
- [Connection management](/technical-foundations/networking-and-web-foundations/connection-management/)
- [Load balancing](/technical-foundations/networking-and-web-foundations/load-balancing/)

[Back to Networking and web foundations](/technical-foundations/networking-and-web-foundations/)
