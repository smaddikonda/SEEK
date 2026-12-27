---
title: "Network diagnostics and troubleshooting tools"
description: "Identify whether DNS, routing, transport, TLS, or application behavior causes a request failure."
sidebar:
  order: 24
---

## What it is

Network diagnosis tests hypotheses layer by layer. DNS queries inspect resolution; route and interface tools expose path selection; socket tools reveal connections; HTTP clients show protocol exchanges; packet captures reveal observed packet behavior.

No tool proves end-to-end reachability. ICMP may be filtered, traceroutes may vary by path, and a packet capture can contain secrets or third-party data. Inspect only authorized traffic and redact sensitive output.

## Why it matters

Identify whether DNS, routing, transport, TLS, or application behavior causes a request failure.

## What to know

- [ ] dig/nslookup, resolver responses, and cache evidence
- [ ] ping, traceroute, interfaces and route lookups
- [ ] Socket states, connection refusals, retransmissions and resets
- [ ] curl verbose/timing output, TLS errors and HTTP responses
- [ ] Authorized packet captures, filters, correlation and redaction

## Depth and priority

**Depth:** Implement. **Priority:** Core for this track. **Prerequisites:** Network layers, DNS, TCP/UDP, TLS.

## Learn

Start with the highlighted pick, then use the other resources to close specific gaps in **What to know**. You do not need to finish them all.

- **Start with this · Read · guide:** [Everything curl: Verbose](https://everything.curl.dev/usingcurl/verbose/index.html) — Inspect DNS, TCP, TLS and HTTP output while redacting sensitive headers.
- **Watch · YouTube:** [Chris Greer: Troubleshooting with Wireshark — Analyzing TCP Resets](https://www.youtube.com/watch?v=t5OJephyw8I) — Trace connection reset evidence and distinguish endpoints from intermediate failures.
- **Watch · YouTube:** [Chris Greer: Troubleshooting with Wireshark — Find Delays in TCP Conversations](https://www.youtube.com/watch?v=PLvrvfHPvWI) — Follow timing evidence for retransmissions and delays; capture only authorized traffic.
- **Read · guide:** [Cloudflare: What is DNS?](https://www.cloudflare.com/learning/dns/what-is-dns/) — Trace resolution and distinguish a lookup from connectivity.
- **Read · focused reference:** [Linux manual: ping(8)](https://www.man7.org/linux/man-pages/man8/ping.8.html) — Understand ICMP reachability, timing, and filtering limitations.
- **Read · focused reference:** [Linux manual: ip-route(8)](https://man7.org/linux/man-pages/man8/ip-route.8.html) — Use local route lookups and inspect next hops.
- **Read · focused reference:** [Linux manual: ss(8)](https://man7.org/linux/man-pages/man8/ss.8.html) — Inspect local socket state and listening endpoints.
- **Read · guide:** [Wireshark: Filtering packets while viewing](https://www.wireshark.org/docs/wsug_html_chunked/ChWorkDisplayFilterSection.html) — Use display filters on an authorized test capture.
- **Read · guide:** [Wireshark: Filtering while capturing](https://www.wireshark.org/docs/wsug_html_chunked/ChCapCaptureFilterSection) — Compare capture versus display filters and collect only the traffic needed.
- **Read · guide:** [Everything curl: Timeouts](https://everything.curl.dev/usingcurl/timeouts.html) — Separate connect, total, and low-speed limits.

## Practice

- On a local test service, compare a wrong DNS name, wrong port, and application error; capture the smallest useful diagnostic outputs.
- Inspect authorized loopback traffic using a display filter and explain what the capture can and cannot establish.

## Readiness check

Given three different connection symptoms, produce a layer-by-layer hypothesis and choose the next noninvasive diagnostic command.

## Related topics

- [Network layering and the TCP/IP model](/technical-foundations/networking-and-web-foundations/network-layering/)
- [Routing, gateways, and network address translation](/technical-foundations/networking-and-web-foundations/routing-and-nat/)
- [Network failures](/technical-foundations/networking-and-web-foundations/network-failures/)

[Back to Networking and web foundations](/technical-foundations/networking-and-web-foundations/)
