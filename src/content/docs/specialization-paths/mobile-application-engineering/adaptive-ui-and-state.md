---
title: "Adaptive interfaces, rendering, and UI state"
description: "Mobile UI has changing window sizes, input types and lifecycle events, not a single fixed screen."
sidebar:
  order: 3
---

## What it is

Declarative views describe UI from state; rendering systems reconcile changes. Keep state close to its owner, separate semantic state from layout decisions, respect platform safe areas and account for changing window dimensions, text scaling and input methods.

## Why it matters

Mobile UI has changing window sizes, input types and lifecycle events, not a single fixed screen.

## What to know

- [ ] Declarative versus imperative UI
- [ ] State-driven rendering and stable identity
- [ ] Window size, safe areas and orientation
- [ ] Preserving state across layout changes
- [ ] Lists, responsive layouts and input accessibility

## Depth and priority

**Depth:** Implement. **Priority:** Core for this track. **Prerequisites:** App architecture and basic UI design.

## Learn

Start with the highlighted pick, then use the other resources to close specific gaps in **What to know**. You do not need to finish them all.

- **Start with this · Read · guide:** [State and Jetpack Compose](https://developer.android.com/develop/ui/compose/state) — State and recomposition.
- **Read · article or guide:** [Adaptive layouts](https://developer.android.com/develop/ui/compose/layouts/adaptive) — Window size and layouts.
- **Read · article or guide:** [Apple layout guidelines](https://developer.apple.com/design/human-interface-guidelines/layout) — Safe areas and changing layouts.
- **Read · article or guide:** [UI layer](https://developer.android.com/topic/architecture/ui-layer) — Unidirectional state flow.
- **Read · article or guide:** [Managing model data in your app](https://developer.apple.com/documentation/swiftui/managing-model-data-in-your-app) — Model ownership.
- **Read · article or guide:** [Apple accessibility guidelines](https://developer.apple.com/design/human-interface-guidelines/accessibility) — Inclusive interaction.
- **Watch · YouTube:** [Adaptive layouts for Android](https://www.youtube.com/watch?v=naeaYcV18wc) — Responsive layouts across devices.
- **Watch · YouTube:** [Apple layout concepts](https://www.youtube.com/watch?v=d3JQBEw8jhM) — Layout and UI constraints.

## Practice

- Build a list-detail layout for compact and expanded windows.
- Rotate a device during entry and verify draft state survives.
- Inspect layout with large font and keyboard visible.

## Readiness check

Explain why changing geometry must not reset domain state and demonstrate two device sizes.

## Related topics

- [Mobile app architecture and state ownership](/specialization-paths/mobile-application-engineering/mobile-app-architecture/)
- [Mobile accessibility, localization, and inclusive design](/specialization-paths/mobile-application-engineering/accessibility-and-localization/)
- [Startup, rendering, memory, and mobile performance](/specialization-paths/mobile-application-engineering/mobile-performance/)

[Back to Mobile application engineering](/specialization-paths/mobile-application-engineering/)
