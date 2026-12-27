---
title: "Network failures"
description: "Partial failure is a normal property of distributed services, and careless recovery can make the original outage larger."
sidebar:
  order: 17
---

## What it is

A network failure can prevent communication, delay it, or make only some paths work. Failures include resolution errors, refused connections, resets, packet loss, blackholed traffic, and partitions. A system can also be reachable but too slow to provide a useful response.

Distributed observations are incomplete. A timeout tells the caller that a result was not received within its budget; it does not prove that the request never arrived or that the server stopped. Likewise, a healthy local process says little about whether a remote caller can reach it through DNS, proxies, and firewalls.

Robust behavior combines bounded work, clear retry contracts, jitter, failure isolation, and recovery. Diagnosis separates layers and uses evidence from both sides of a boundary. Failure injection is useful when it reproduces specific hypotheses in a controlled environment.

## Why it matters

Partial failure is a normal property of distributed services, and careless recovery can make the original outage larger.

## What to know

- [ ] Name resolution, routing, firewall, connect, TLS, protocol, and application failures
- [ ] Packet loss, latency, resets, blackholes, asymmetric paths, and partitions
- [ ] Timeouts versus confirmed failure; unknown outcomes and idempotency
- [ ] Retry amplification, circuit breakers, bulkheads, budgets, and load shedding
- [ ] Failure injection, per-hop telemetry, correlation IDs, and recovery verification

## Depth and priority

**Depth:** Defend. **Priority:** Core for this track. **Prerequisites:** DNS; TCP and UDP; timeouts.

Use the checklist to find gaps, then practice at the stated depth. Protocol internals beyond the checklist are optional unless your role needs them.

## Learn

Start with the highlighted pick, then use the other resources to close specific gaps in **What to know**. You do not need to finish them all.
- **Start with this · Engineering article:** [AWS Builders' Library: Challenges with distributed systems](https://aws.amazon.com/builders-library/challenges-with-distributed-systems/) — Read independent failures, uncertain outcomes, and why local reasoning breaks down.
- **YouTube video:** [PowerCert: TCP vs UDP comparison](https://www.youtube.com/watch?v=uwoD5YsGACg) — Use the animation for transport intuition, then read framing and congestion details.
- **YouTube video:** [ByteByteGo: How does a browser load a URL?](https://www.youtube.com/watch?v=AlkDbnbv7dk) — Watch the DNS, transport, TLS, and HTTP sequence before tracing it in DevTools.
- **Engineering article:** [AWS Builders' Library: Timeouts, retries, and backoff with jitter](https://aws.amazon.com/builders-library/timeouts-retries-and-backoff-with-jitter/) — Focus on timeout selection, retry multiplication, retry budgets, and jitter.
- **Hands-on reference:** [Linux netem manual](https://man7.org/linux/man-pages/man8/tc-netem.8.html) — Use delay/loss/reordering examples in an isolated local test environment.
- **Hands-on tutorial:** [Shopify: Toxiproxy](https://github.com/Shopify/toxiproxy#readme) — Inject latency, resets, and bandwidth limits into a disposable local client/server.
- **Open book section:** [Everything curl: Timeouts](https://everything.curl.dev/usingcurl/timeouts.html) — Compare connect timeout, total time, low-speed limits, and retry behavior with local commands.
- **Engineering article:** [AWS Builders' Library: Making retries safe with idempotent APIs](https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/) — Study stable caller intent, concurrent duplicates, atomic result tracking, and late requests.

## Practice

- Build a failure matrix for a local two-service system: refused connection, stalled response, reset, and lost response after commit. Record expected client behavior.
- Calculate retry amplification across three layers allowing three total attempts each. Redesign ownership and budgets to limit extra load.
- Run a controlled latency/loss experiment in a disposable environment. State a hypothesis, observe queue and error metrics, and verify recovery after removal.

## Readiness check

Investigate an intermittent timeout with a layer-by-layer evidence plan and propose recovery that bounds load and preserves operation semantics.

## Related topics

- [Network diagnostics and troubleshooting tools](/technical-foundations/networking-and-web-foundations/network-diagnostics/)
- [Firewalls, stateful filtering, and network segmentation](/technical-foundations/networking-and-web-foundations/firewalls-and-network-segmentation/)
- [Timeouts](/technical-foundations/networking-and-web-foundations/timeouts/)
- [Load balancing](/technical-foundations/networking-and-web-foundations/load-balancing/)
- [Browser-to-backend request lifecycle](/technical-foundations/networking-and-web-foundations/browser-to-backend-request-lifecycle/)

[Back to Networking and web foundations](/technical-foundations/networking-and-web-foundations/)
