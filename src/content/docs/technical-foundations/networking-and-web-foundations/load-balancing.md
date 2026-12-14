---
title: "Load balancing"
description: "Routing choices determine availability, hotspot behavior, failover speed, and whether added capacity helps."
sidebar:
  order: 7
---

## What it is

Load balancing distributes work across eligible backends. A layer-4 balancer makes decisions using transport-level information; a layer-7 balancer can route using application information such as HTTP paths, hosts, or headers. Eligibility and selection are separate: a backend must first be considered healthy, then chosen by an algorithm.

Round-robin, least-connections, weighted routing, and hashing optimize different assumptions. An equal request count does not imply equal resource use when requests vary in duration or cost. Long-lived streams and multiplexed connections can concentrate load in ways that request-level averages hide.

Health checks approximate readiness. A reachable process may still lack capacity or a required dependency. Draining, slow start, and failure-domain awareness help keep routing decisions stable during deployments and incidents.

## Why it matters

Routing choices determine availability, hotspot behavior, failover speed, and whether added capacity helps.

## What to know

- [ ] L4 versus L7; connection-level versus request-level balancing
- [ ] Round-robin, least-connections, weights, hashing, and affinity
- [ ] Active/passive health checks; readiness versus liveness
- [ ] Connection draining, slow start, retries, and backend ejection
- [ ] Zones/regions, failover capacity, skew, and load-balancer observability

## Depth and priority

**Depth:** Defend. **Priority:** Core for this track. **Prerequisites:** Proxies; connection management.

Use the checklist to find gaps, then practice at the stated depth. Protocol internals beyond the checklist are optional unless your role needs them.

## Learn

Start with the highlighted pick, then use the other resources to close specific gaps in **What to know**. You do not need to finish them all.
- **Start with this · YouTube video:** [PowerCert: Load Balancer Explained](https://www.youtube.com/watch?v=1fN2UDbtGDQ) — Compare balancing strategies visually before examining health and draining.
- **YouTube video:** [ByteByteGo: Reverse Proxy vs API Gateway vs Load Balancer](https://www.youtube.com/watch?v=RqfaTIWc3LQ) — Separate routing, traffic distribution, and API policy responsibilities.
- **Tutorial:** [NGINX: HTTP load balancing](https://nginx.org/en/docs/http/load_balancing.html) — Compare round-robin, least-connections, affinity, weights, and passive failure detection.
- **Scoped documentation:** [Envoy: Health checking](https://www.envoyproxy.io/docs/envoy/latest/intro/arch_overview/upstream/health_checking) — Compare active checks with traffic-derived failure signals.
- **Scoped documentation:** [Envoy: Outlier detection](https://www.envoyproxy.io/docs/envoy/latest/intro/arch_overview/upstream/outlier) — Study backend ejection, thresholds, recovery, and cluster-wide limits.
- **Conceptual guide:** [Envoy: Load balancing](https://www.envoyproxy.io/docs/envoy/latest/intro/arch_overview/upstream/load_balancing/load_balancing) — Compare algorithms and explain how long-lived connections can produce skew.
- **Scoped documentation:** [Envoy: Draining](https://www.envoyproxy.io/docs/envoy/latest/intro/arch_overview/operations/draining) — Read graceful draining and shutdown behavior for HTTP connections.
- **Open book chapter:** [Ilya Grigorik: HTTP/2](https://hpbn.co/http2/) — Focus on binary framing, multiplexing, flow control, and connection reuse.

## Practice

- Compare round-robin and least-connections for requests lasting 10 ms and 10 seconds. Explain what your chosen metric misses.
- Design removal and reintroduction of an unhealthy backend without dropping active requests or overwhelming the recovered instance.
- Analyze a healthy dashboard with one overloaded backend and several idle ones. Investigate session affinity, long-lived connections, and uneven request cost.

## Readiness check

Defend a routing and health-check design for a mixed HTTP and streaming service, including deployment and zone-failure behavior.

## Related topics

- [Proxies](/technical-foundations/networking-and-web-foundations/proxies/)
- [Connection management](/technical-foundations/networking-and-web-foundations/connection-management/)
- [Network failures](/technical-foundations/networking-and-web-foundations/network-failures/)

[Back to Networking and web foundations](/technical-foundations/networking-and-web-foundations/)
