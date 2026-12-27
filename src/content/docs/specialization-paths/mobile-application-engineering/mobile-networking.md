---
title: "Mobile networking and API resilience"
description: "Radio transitions, captive portals, metered networks and changing IP addresses undermine assumptions of stable connectivity."
sidebar:
  order: 8
---

## What it is

Treat reachability as a hint, not proof a request will succeed. Budget request size and duration, manage connections, use caching and conditional requests, retry only safe operations with backoff and jitter, and cancel stale work. Design UX for partial or degraded service.

## Why it matters

Radio transitions, captive portals, metered networks and changing IP addresses undermine assumptions of stable connectivity.

## What to know

- [ ] Network handoffs, latency and failure modes
- [ ] Timeouts, cancellation and idempotent retries
- [ ] Caching, compression and transfer size
- [ ] Metered connections and background transfers
- [ ] Authentication errors versus transient failure

## Depth and priority

**Depth:** Defend. **Priority:** Core for this track. **Prerequisites:** HTTP and basic networking.

## Learn

Start with the highlighted pick, then use the other resources to close specific gaps in **What to know**. You do not need to finish them all.

- **Start with this · Read · guide:** [Connect to the network](https://developer.android.com/training/basics/network-ops/connecting) — Network requests.
- **Read · article or guide:** [Monitor connectivity status](https://developer.android.com/training/monitoring-device-state/connectivity-status-type) — Changing network availability.
- **Read · article or guide:** [URLSession](https://developer.apple.com/documentation/foundation/urlsession) — Transfers and sessions.
- **Read · article or guide:** [NWPathMonitor](https://developer.apple.com/documentation/network/nwpathmonitor) — Network path changes.
- **Read · article or guide:** [HTTP caching](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Caching) — Freshness and validation.
- **Read · article or guide:** [Build an offline-first app](https://developer.android.com/topic/architecture/data-layer/offline-first) — Local source of truth and sync.
- **Watch · YouTube:** [Android network performance](https://www.youtube.com/watch?v=l5mE3Tpjejs) — Network optimization.
- **Watch · YouTube:** [Apple networking](https://www.youtube.com/watch?v=9mJ-mqiyhVU) — Network conditions and performance.

## Practice

- Test a download across airplane-mode transitions.
- Compare conditional fetch with polling a full response.
- Specify retry behavior for read and non-idempotent write requests.

## Readiness check

Defend a connectivity strategy with explicit timeout, retry and offline behavior.

## Related topics

- [Offline-first apps, synchronization, and conflicts](/specialization-paths/mobile-application-engineering/offline-first-and-sync/)
- [Main thread, concurrency, and cancellation](/specialization-paths/mobile-application-engineering/main-thread-and-concurrency/)
- [Battery, energy, and thermal constraints](/specialization-paths/mobile-application-engineering/battery-and-energy/)

[Back to Mobile application engineering](/specialization-paths/mobile-application-engineering/)
