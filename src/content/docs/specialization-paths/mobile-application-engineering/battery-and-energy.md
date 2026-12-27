---
title: "Battery, energy, and thermal constraints"
description: "Energy and heat can reduce usable battery life, trigger throttling and degrade the whole device."
sidebar:
  order: 16
---

## What it is

Energy cost includes CPU, GPU, display, radios, location and repeated wakeups. Batch appropriate work, prefer OS scheduling, reduce unnecessary polling and sensor sampling, and adapt to thermal or low-power conditions. Measure under comparable device, network and workload conditions.

## Why it matters

Energy and heat can reduce usable battery life, trigger throttling and degrade the whole device.

## What to know

- [ ] Radio wakeups, sampling and background wake locks
- [ ] Batching, caching and schedule constraints
- [ ] Thermal throttling and power modes
- [ ] CPU, GPU, display and network trade-offs
- [ ] Controlled energy measurement and regression budgets

## Depth and priority

**Depth:** Defend. **Priority:** Role-dependent for this track. **Prerequisites:** Networking, sensors and background work.

## Learn

Start with the highlighted pick, then use the other resources to close specific gaps in **What to know**. You do not need to finish them all.

- **Start with this · Read · guide:** [Android power management](https://developer.android.com/topic/performance/power) — Battery optimization.
- **Read · article or guide:** [Energy efficiency guide](https://developer.apple.com/library/archive/documentation/Performance/Conceptual/EnergyGuide-iOS/) — Wakeups, networking and energy.
- **Read · article or guide:** [Background work overview](https://developer.android.com/develop/background-work) — Choose scheduling mechanism.
- **Read · article or guide:** [Persistent work](https://developer.android.com/develop/background-work/background-tasks/persistent) — Durable work and constraints.
- **Read · article or guide:** [Sensors overview](https://developer.android.com/develop/sensors-and-location/sensors/sensors_overview) — Sensor availability and sampling.
- **Read · article or guide:** [MetricKit](https://developer.apple.com/documentation/metrickit) — Aggregated field performance diagnostics.
- **Watch · YouTube:** [Android power optimization](https://www.youtube.com/watch?v=-6mEvkLOlno) — Energy consumption.
- **Watch · YouTube:** [Apple energy diagnostics](https://www.youtube.com/watch?v=ou3l_HpX4O4) — Observe battery impact.

## Practice

- Compare frequent polling with scheduled batch synchronization.
- Reduce location sampling while preserving a defined accuracy target.
- Measure energy during repeated use on the same device conditions.

## Readiness check

Defend an optimization using measured energy and user-facing trade-offs.

## Related topics

- [Background execution and reliable work scheduling](/specialization-paths/mobile-application-engineering/background-execution/)
- [Mobile networking and API resilience](/specialization-paths/mobile-application-engineering/mobile-networking/)
- [Startup, rendering, memory, and mobile performance](/specialization-paths/mobile-application-engineering/mobile-performance/)

[Back to Mobile application engineering](/specialization-paths/mobile-application-engineering/)
