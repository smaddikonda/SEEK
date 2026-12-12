---
title: "WebSockets"
description: "A field guide to WebSockets."
sidebar:
  order: 11
---

## Definition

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

- **Primary:** [MDN: The WebSocket API](https://developer.mozilla.org/en-US/docs/Web/API/WebSockets_API) — Browser WebSocket behavior and implementation starting points. <a class="resource-details" href="/start-here/resource-catalog/#net-ws-doc" aria-label="Resource details for MDN: The WebSocket API">Resource details</a>

## Practice

- Build a local two-client chat. Add application message IDs and reconnect behavior, then demonstrate which messages can be lost or duplicated.
- Simulate a slow recipient and bound its outgoing queue. Choose whether to disconnect, drop replaceable updates, or apply backpressure.
- Design a rolling deployment for thousands of active connections. Specify draining, reconnect jitter, reauthentication, and recovery.

## Readiness check

Choose WebSocket or SSE for a scenario and demonstrate a reconnect protocol with explicit ordering and delivery guarantees.

## Related topics

[Server-sent events](/technical-foundations/networking-and-web-foundations/server-sent-events/) · [Connection management](/technical-foundations/networking-and-web-foundations/connection-management/) · [Load balancing](/technical-foundations/networking-and-web-foundations/load-balancing/)

[Back to Networking and web foundations](/technical-foundations/networking-and-web-foundations/)

_Resources reviewed: December 12, 2026._
