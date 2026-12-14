---
title: "Serialization"
description: "Wire contracts outlive implementations and affect cross-language correctness, rolling upgrades, performance, and security."
sidebar:
  order: 14
---

## What it is

Serialization converts structured in-memory data into a representation that can be stored or transmitted; deserialization reconstructs values from that representation. Formats such as JSON and Protocol Buffers make different choices about readability, size, schema, numeric types, and tooling.

A wire format is a contract between independently evolving producers and consumers. Field names or numbers, optional values, defaults, unknown fields, and numeric ranges affect compatibility. An apparently harmless source-code change can alter how another language interprets the same payload.

Binary formats are not universally faster for every workload. Useful comparisons include encoding and decoding CPU, payload size before and after compression, allocation, and operational inspectability. Deserialization is also a trust boundary: untrusted input needs validation and resource limits, even when it parses successfully.

## Why it matters

Wire contracts outlive implementations and affect cross-language correctness, rolling upgrades, performance, and security.

## What to know

- [ ] JSON versus schema-based binary formats; encoding versus compression
- [ ] Numeric precision, timestamps, null/absent/default values, and Unicode
- [ ] Protocol Buffers field numbers, wire types, unknown fields, and reserved tags
- [ ] Backward/forward compatibility, schema evolution, and semantic validation
- [ ] Payload/depth limits, safe parsing, deterministic representations, and benchmarking

## Depth and priority

**Depth:** Implement. **Priority:** Core for this track. **Prerequisites:** Basic data types; HTTP representations.

Use the checklist to find gaps, then practice at the stated depth. Protocol internals beyond the checklist are optional unless your role needs them.

## Learn

Start with the highlighted pick, then use the other resources to close specific gaps in **What to know**. You do not need to finish them all.
- **Start with this · Scoped tutorial:** [Protocol Buffers: Proto3 language guide](https://protobuf.dev/programming-guides/proto3/) — Read field numbers, defaults, reserved fields, and updating a message type.
- **YouTube video:** [ByteByteGo: What is RPC? gRPC Introduction](https://www.youtube.com/watch?v=gnchfOojMk4) — Follow generated stubs and remote-call flow; remote errors still require explicit handling.
- **YouTube video:** [ByteByteGo: HTTP/1 to HTTP/2 to HTTP/3](https://www.youtube.com/watch?v=a-sBfyiXysI) — Compare connection reuse and multiplexing; distinguish HTTP versions from application semantics.
- **Illustrated guide:** [Protocol Buffers: Encoding](https://protobuf.dev/programming-guides/encoding/) — Trace tags, varints, lengths, and unknown fields through one small message.
- **Hands-on tutorial:** [Protocol Buffers: Python tutorial](https://protobuf.dev/getting-started/pythontutorial/) — Define, generate, write, and read a small address-book message; basic Python helps.
- **Focused reference:** [Protocol Buffers: ProtoJSON Format](https://protobuf.dev/programming-guides/json/) — Compare numeric representation, null values, presence, and JSON compatibility hazards.
- **Focused guide:** [Protocol Buffers: Field Presence](https://protobuf.dev/programming-guides/field_presence/) — Distinguish absent fields, defaults, optional values, and merge behavior.
- **Example-led reference:** [MDN: JSON.parse](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON/parse) — Read reviver examples and large-number precision caveats.
- **Hands-on tutorial:** [JSON Schema: Getting Started Step-By-Step](https://json-schema.org/learn/getting-started-step-by-step) — Validate required properties, types, nested structures, and constraints separately from decoding.

## Practice

- Round-trip a large integer, timestamp, optional field, and Unicode string through two languages. Document precision and missing-value behavior.
- Evolve a protobuf message by adding and removing fields. Test old/new producer-consumer combinations and reserve removed field numbers.
- Benchmark JSON and protobuf on representative data, measuring CPU, allocation, and compressed size. Include malformed and oversized inputs.

## Readiness check

Demonstrate a compatible schema migration and explain why parsing successfully is not equivalent to accepting a valid business request.

## Related topics

- [RPC](/technical-foundations/networking-and-web-foundations/rpc/)
- [HTTP semantics and versions](/technical-foundations/networking-and-web-foundations/http-semantics-and-versions/)
- [Network failures](/technical-foundations/networking-and-web-foundations/network-failures/)

[Back to Networking and web foundations](/technical-foundations/networking-and-web-foundations/)
