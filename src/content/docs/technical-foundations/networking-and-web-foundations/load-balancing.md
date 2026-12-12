---
title: "Load balancing"
description: "A field guide to Load balancing."
sidebar:
  order: 7
---

## Definition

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

- **Primary:** [NGINX: HTTP load balancing](https://nginx.org/en/docs/http/load_balancing.html) — Balancing methods, persistence, and backend behavior. <a class="resource-details" href="/start-here/resource-catalog/#net-lb-doc" aria-label="Resource details for NGINX: HTTP load balancing">Resource details</a>
- **Complementary:** [PowerCert Animated Videos: Load Balancer Explained](https://www.youtube.com/watch?v=1fN2UDbtGDQ) — Animated load-balancing methods and use cases. <a class="resource-details" href="/start-here/resource-catalog/#net-lb-video" aria-label="Resource details for PowerCert Animated Videos: Load Balancer Explained">Resource details</a>

## Practice

- Compare round-robin and least-connections for requests lasting 10 ms and 10 seconds. Explain what your chosen metric misses.
- Design removal and reintroduction of an unhealthy backend without dropping active requests or overwhelming the recovered instance.
- Analyze a healthy dashboard with one overloaded backend and several idle ones. Investigate session affinity, long-lived connections, and uneven request cost.

## Readiness check

Defend a routing and health-check design for a mixed HTTP and streaming service, including deployment and zone-failure behavior.

## Related topics

[Proxies](/technical-foundations/networking-and-web-foundations/proxies/) · [Connection management](/technical-foundations/networking-and-web-foundations/connection-management/) · [Network failures](/technical-foundations/networking-and-web-foundations/network-failures/)

[Back to Networking and web foundations](/technical-foundations/networking-and-web-foundations/)

_Resources reviewed: December 12, 2026._
