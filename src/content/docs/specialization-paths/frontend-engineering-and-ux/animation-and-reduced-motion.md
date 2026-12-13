---
title: "Animation and reduced motion"
description: "Motion can create discomfort, obscure task status, or introduce dropped frames."
sidebar:
  order: 11
---

## Definition

Animation communicates change through time. Useful motion explains state or continuity while respecting user preferences and avoiding expensive rendering work or blocking interaction.

## Why it matters

Motion can create discomfort, obscure task status, or introduce dropped frames.

## What to know

- [ ] Transitions versus keyframes and Web Animations
- [ ] Transform/opacity versus layout and paint costs
- [ ] Cancellation, interruption, and component lifecycle
- [ ] Reduced motion and equivalent nonanimated feedback

## Depth and priority

**Depth:** Implement. **Priority:** Core. **Prerequisites:** Basic HTML, CSS, JavaScript, and HTTP; use the linked topics to fill gaps.

## Learn

Free reading and videos. Allow roughly 10–20 minutes per selected reading (editorial estimate). Use the named sections of longer resources; older videos explain concepts, while current documentation governs APIs and support.

- **Short lesson:** [web.dev: Animations](https://web.dev/learn/css/animations) — Use keyframes, timing, and lifecycle controls.
- **Short lesson:** [web.dev: Transitions](https://web.dev/learn/css/transitions) — Choose useful property changes and timings.
- **Short lesson:** [web.dev: High-performance animations](https://web.dev/articles/animations-guide) — Avoid layout-triggering animation and inspect compositing.
- **Selected guide:** [MDN: prefers-reduced-motion](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/prefers-reduced-motion) — Provide a reduced-motion alternative.
- **Selected guide:** [MDN: Web Animations API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Animations_API/Using_the_Web_Animations_API) — Control cancellation and animation state.
- **Short lesson:** [web.dev: Rendering performance](https://web.dev/articles/rendering-performance) — Trace style, layout, paint, and compositing.
- **YouTube video:** [Kevin Powell: Small CSS improvements](https://www.youtube.com/watch?v=zT9Ftmw0-uc) — Select the reduced-motion change; test the preference in your own component.
- **YouTube video:** [Kevin Powell: CSS animations](https://www.youtube.com/watch?v=ZSNiSdB8Ens) — Follow transitions and component-state animation.

## Practice

- Animate an expanding panel without delaying its controls.
- Cancel an animation when the component disappears.
- Provide a reduced-motion path that preserves state feedback.

## Readiness check

Demonstrate an interruptible animation with acceptable frame behavior and a meaningful reduced-motion alternative.

## Related topics

[Browser rendering pipeline](/specialization-paths/frontend-engineering-and-ux/browser-rendering-pipeline/) · [Contrast, zoom, and reflow](/specialization-paths/frontend-engineering-and-ux/contrast-zoom-and-reflow/) · [Interaction design, feedback, and recovery](/specialization-paths/frontend-engineering-and-ux/interaction-and-recovery/)

[Back to Frontend engineering and user experience](/specialization-paths/frontend-engineering-and-ux/)

_Resources reviewed: December 12, 2026._
