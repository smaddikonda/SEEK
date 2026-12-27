---
title: "Device APIs, sensors, and on-device inference"
description: "Device features vary by hardware, platform and permission; local processing can improve latency and privacy at the cost of memory and energy."
sidebar:
  order: 11
---

## What it is

Discover capabilities rather than assume availability. Model input streams, sampling, accuracy, lifecycle and power. Use camera, motion or location only when needed; optionally run a small model locally and measure accuracy, latency and memory under real device constraints. Provide fallback behavior.

## Why it matters

Device features vary by hardware, platform and permission; local processing can improve latency and privacy at the cost of memory and energy.

## What to know

- [ ] Capability discovery and hardware variation
- [ ] Sensor sampling, coordinate systems and calibration
- [ ] Camera and location session lifecycles
- [ ] On-device versus remote inference trade-offs
- [ ] Model size, accelerators, privacy and fallback

## Depth and priority

**Depth:** Defend. **Priority:** Role-dependent for this track. **Prerequisites:** Mobile lifecycle and basic model inference.

## Learn

Start with the highlighted pick, then use the other resources to close specific gaps in **What to know**. You do not need to finish them all.

- **Start with this · Read · guide:** [Sensors overview](https://developer.android.com/develop/sensors-and-location/sensors/sensors_overview) — Sensor availability and sampling.
- **Read · article or guide:** [Location access](https://developer.android.com/training/location) — Location and accuracy.
- **Read · article or guide:** [CameraX overview](https://developer.android.com/media/camera/camerax) — Camera selection and lifecycle.
- **Read · article or guide:** [Core ML](https://developer.apple.com/documentation/coreml) — On-device inference.
- **Read · article or guide:** [Core Motion](https://developer.apple.com/documentation/coremotion) — Motion sensor capabilities.
- **Read · article or guide:** [LiteRT overview](https://ai.google.dev/edge/litert) — On-device inference runtime.
- **Watch · YouTube:** [Mobile camera capabilities](https://www.youtube.com/watch?v=OEvycEMoLUg) — Device integration.
- **Watch · YouTube:** [On-device intelligence](https://www.youtube.com/watch?v=mr-9hwgo10Q) — On-device capabilities.

## Practice

- Design behavior when motion sensing is unavailable.
- Compare local image classification with uploading frames using a privacy and latency budget.
- Profile a sensor stream at two sampling rates.

## Readiness check

Defend hardware fallback and local versus remote processing with measured device constraints.

## Related topics

- [Model serving: batch, online, streaming, and edge](/specialization-paths/machine-learning-engineering-and-mlops/model-serving-patterns/)
- [Model optimization, quantization, pruning, and distillation](/specialization-paths/machine-learning-engineering-and-mlops/model-optimization-and-compression/)
- [Permissions, consent, and mobile privacy](/specialization-paths/mobile-application-engineering/permissions-and-privacy/)
- [Battery, energy, and thermal constraints](/specialization-paths/mobile-application-engineering/battery-and-energy/)

[Back to Mobile application engineering](/specialization-paths/mobile-application-engineering/)
