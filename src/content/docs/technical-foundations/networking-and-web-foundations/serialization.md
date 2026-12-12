---
title: "Serialization"
description: "A field guide to Serialization."
sidebar:
  order: 14
---

## Definition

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

- **Primary:** [Protocol Buffers: Encoding](https://protobuf.dev/programming-guides/encoding/) — Wire types, field tags, and binary representation. <a class="resource-details" href="/start-here/resource-catalog/#net-serialization-doc" aria-label="Resource details for Protocol Buffers: Encoding">Resource details</a>
- **Complementary:** [Protocol Buffers: Proto3 language guide](https://protobuf.dev/programming-guides/proto3/) — Field presence, reserved tags, and message evolution. <a class="resource-details" href="/start-here/resource-catalog/#net-proto-evolution-doc" aria-label="Resource details for Protocol Buffers: Proto3 language guide">Resource details</a>

## Practice

- Round-trip a large integer, timestamp, optional field, and Unicode string through two languages. Document precision and missing-value behavior.
- Evolve a protobuf message by adding and removing fields. Test old/new producer-consumer combinations and reserve removed field numbers.
- Benchmark JSON and protobuf on representative data, measuring CPU, allocation, and compressed size. Include malformed and oversized inputs.

## Readiness check

Demonstrate a compatible schema migration and explain why parsing successfully is not equivalent to accepting a valid business request.

## Related topics

[RPC](/technical-foundations/networking-and-web-foundations/rpc/) · [HTTP semantics and versions](/technical-foundations/networking-and-web-foundations/http-semantics-and-versions/) · [Network failures](/technical-foundations/networking-and-web-foundations/network-failures/)

[Back to Networking and web foundations](/technical-foundations/networking-and-web-foundations/)

_Resources reviewed: December 12, 2026._
