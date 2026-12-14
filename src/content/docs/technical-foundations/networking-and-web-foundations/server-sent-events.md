---
title: "Server-sent events"
description: "Notifications, progress updates, and token streaming often need a simpler server-to-browser channel with explicit recovery."
sidebar:
  order: 12
---

## What it is

Server-sent events deliver a stream of text events from a server to a client over HTTP, conventionally using the text/event-stream media type. In browsers, EventSource consumes the stream and supports reconnection behavior. The channel is server-to-client; clients can still send commands through separate HTTP requests.

Events may contain a type, data, identifier, and retry hint. An identifier can support recovery through Last-Event-ID, but the application must retain or reconstruct events to replay them. Reconnection by itself does not guarantee lossless delivery.

HTTP intermediaries can buffer output, close idle connections, or impose limits. Heartbeat comments, prompt flushing, appropriate proxy settings, and bounded per-client state matter. Native browser EventSource also constrains how requests are configured, including custom authorization headers; fetch-based streaming requires implementing equivalent parsing and recovery behavior.

## Why it matters

Notifications, progress updates, and token streaming often need a simpler server-to-browser channel with explicit recovery.

## What to know

- [ ] Event-stream framing, data/event/id/retry fields, UTF-8, and comments
- [ ] EventSource lifecycle, reconnect behavior, Last-Event-ID, and replay
- [ ] Native EventSource credential/header constraints versus fetch streaming
- [ ] Proxy buffering, idle timeouts, flushing, and HTTP connection limits
- [ ] Cancellation, authorization expiry, slow consumers, and retention windows

## Depth and priority

**Depth:** Implement. **Priority:** Role-dependent. **Prerequisites:** HTTP semantics and versions; connection management.

Everyone should explain the tradeoffs; implement this topic when building streaming or realtime applications.

## Learn

Start with the highlighted pick, then use the other resources to close specific gaps in **What to know**. You do not need to finish them all.
- **Start with this · Hands-on guide:** [MDN: Using server-sent events](https://developer.mozilla.org/en-US/docs/Web/API/Server-sent_events/Using_server-sent_events) — Implement data/event/id/retry framing and inspect reconnection behavior.
- **YouTube tutorial:** [Hussein Nasser: Server-Sent Events Crash Course](https://www.youtube.com/watch?v=4HlNv1qpZFY) — Follow the protocol and local client/server demonstration; basic HTTP and JavaScript help.
- **YouTube demonstration:** [Hussein Nasser: Wiresharking Server-Sent Events](https://www.youtube.com/watch?v=FUL_Buud7jY) — Inspect event-stream responses on the wire and connect framing to browser behavior.
- **Open book chapter:** [Ilya Grigorik: Server-Sent Events](https://hpbn.co/server-sent-events-sse/) — Study EventSource reconnects, IDs, and event-stream framing.
- **Author tutorial:** [Martin Fowler: Event Sourcing](https://martinfowler.com/eaaDev/EventSourcing.html) — Read reconstruction, temporal queries, external queries, and replay side effects.
- **Hands-on tutorial:** [MDN: Using readable streams](https://developer.mozilla.org/en-US/docs/Web/API/Streams_API/Using_readable_streams) — Read fetch response bodies incrementally and cancel a reader.
- **Scoped reference:** [NGINX: ngx_http_proxy_module](https://nginx.org/en/docs/http/ngx_http_proxy_module.html) — Read proxy_buffering, proxy_read_timeout, proxy_connect_timeout, and proxy_next_upstream only.
- **Optional precise reference:** [WHATWG: Server-sent events](https://html.spec.whatwg.org/multipage/server-sent-events.html) — Consult event-stream parsing and Last-Event-ID only after the MDN example.

## Practice

- Build a local progress stream with named events, IDs, and heartbeat comments. Verify that events arrive before the response closes.
- Disconnect a client, reconnect with its last event ID, and recover events from a bounded log. Define the response when the cursor is too old.
- Compare direct and reverse-proxied streaming. Diagnose buffering and idle closure, then verify cancellation releases server resources.

## Readiness check

Demonstrate a resumable stream and explain why automatic reconnection alone cannot guarantee that no events are missed.

## Related topics

- [WebSockets](/technical-foundations/networking-and-web-foundations/websockets/)
- [Proxies](/technical-foundations/networking-and-web-foundations/proxies/)
- [Timeouts](/technical-foundations/networking-and-web-foundations/timeouts/)

[Back to Networking and web foundations](/technical-foundations/networking-and-web-foundations/)
