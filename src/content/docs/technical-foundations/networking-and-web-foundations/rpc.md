---
title: "RPC"
description: "Service boundaries need contracts that remain understandable under failures, version skew, and changing client populations."
sidebar:
  order: 13
---

## What it is

Remote procedure call lets a program invoke an operation exposed by another process through a request/response interface. Frameworks can provide interface definitions, generated clients, serialization, transport, and error handling. gRPC is one implementation, commonly using Protocol Buffers and HTTP/2 with unary and streaming call patterns.

A remote call is not a local function call. It can fail before reaching the server, complete after the caller's deadline, or succeed while its response is lost. A client-visible error may leave the operation's outcome unknown. Retries therefore need an explicit contract for idempotency and duplicate handling.

Interface evolution, deadlines, cancellation, authentication, and observability are part of the RPC contract. Generated types help with representation and compatibility, but do not establish business correctness or eliminate partial failures.

## Why it matters

Service boundaries need contracts that remain understandable under failures, version skew, and changing client populations.

## What to know

- [ ] IDLs, generated stubs, unary/client-streaming/server-streaming/bidirectional calls
- [ ] Deadlines, cancellation, status codes, and error metadata
- [ ] Idempotency, ambiguous outcomes, retry policy, and duplicate suppression
- [ ] Schema and API evolution; compatibility across deployed versions
- [ ] Authentication, tracing, transport limits, and REST versus RPC tradeoffs

## Depth and priority

**Depth:** Apply. **Priority:** Core for this track. **Prerequisites:** HTTP semantics and versions; serialization; timeouts.

Use the checklist to find gaps, then practice at the stated depth. Protocol internals beyond the checklist are optional unless your role needs them.

## Learn

Start with the highlighted pick, then use the other resources to close specific gaps in **What to know**. You do not need to finish them all.
- **Start with this · YouTube video:** [ByteByteGo: What is RPC? gRPC Introduction](https://www.youtube.com/watch?v=gnchfOojMk4) — Follow generated stubs and remote-call flow; remote errors still require explicit handling.
- **YouTube video:** [ByteByteGo: HTTP/1 to HTTP/2 to HTTP/3](https://www.youtube.com/watch?v=a-sBfyiXysI) — Compare connection reuse and multiplexing; distinguish HTTP versions from application semantics.
- **Guide:** [gRPC: Core concepts, architecture and lifecycle](https://grpc.io/docs/what-is-grpc/core-concepts/) — Compare all four call shapes, metadata, statuses, deadlines, and cancellation.
- **Hands-on tutorial:** [gRPC: Node quick start](https://grpc.io/docs/languages/node/quickstart/) — Run a generated client/server locally, modify the service, and regenerate stubs.
- **Short guide:** [gRPC: Deadlines](https://grpc.io/docs/guides/deadlines/) — Set a deadline and trace propagation, expiry, and cancellation.
- **Scoped guide:** [gRPC: Retry](https://grpc.io/docs/guides/retry/) — Read retryable statuses, backoff, throttling, and policy limits; retries need business-level safety.
- **Short guide:** [gRPC: Flow Control](https://grpc.io/docs/guides/flow-control/) — Understand write buffering and slow receivers in streaming RPCs.
- **Scoped guide:** [gRPC: Authentication](https://grpc.io/docs/guides/auth/) — Compare channel credentials, call credentials, and TLS examples.
- **Scoped tutorial:** [Protocol Buffers: Proto3 language guide](https://protobuf.dev/programming-guides/proto3/) — Read field numbers, defaults, reserved fields, and updating a message type.

## Practice

- Define a small RPC service with a unary read and a streaming operation. Set a deadline and observe cancellation handling.
- Model a payment RPC whose server commits before the response is lost. Design the request identity, retry, and reconciliation behavior.
- Evolve an interface while an old client remains deployed. Identify wire-compatible changes that still alter business semantics.

## Readiness check

Defend an RPC contract, including deadline propagation, version compatibility, and the meaning of a client-visible timeout.

## Related topics

- [Serialization](/technical-foundations/networking-and-web-foundations/serialization/)
- [Timeouts](/technical-foundations/networking-and-web-foundations/timeouts/)
- [Network failures](/technical-foundations/networking-and-web-foundations/network-failures/)

[Back to Networking and web foundations](/technical-foundations/networking-and-web-foundations/)
