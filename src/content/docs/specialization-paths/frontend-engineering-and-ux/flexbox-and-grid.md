---
title: "Flexbox and Grid"
description: "A sound layout model reduces brittle pixel calculations and unnecessary breakpoints."
sidebar:
  order: 8
---

## Definition

Flexbox and Grid lay out related boxes using different sizing and placement models. Use intrinsic constraints, alignment, wrapping, and track definitions to express how content should adapt.

## Why it matters

A sound layout model reduces brittle pixel calculations and unnecessary breakpoints.

## What to know

- [ ] One-dimensional versus track-based layout
- [ ] Flex basis, growth, shrinking, and min-content constraints
- [ ] Grid tracks, minmax, auto-placement, and alignment
- [ ] Gap, source order, and accessibility implications

## Depth and priority

**Depth:** Implement. **Priority:** Core. **Prerequisites:** Basic HTML, CSS, JavaScript, and HTTP; use the linked topics to fill gaps.

## Learn

Free reading and videos. Allow roughly 10–20 minutes per selected reading (editorial estimate). Use the named sections of longer resources; older videos explain concepts, while current documentation governs APIs and support.

- **Short lesson:** [web.dev: Flexbox](https://web.dev/learn/css/flexbox) — Select alignment, wrapping, and intrinsic sizing.
- **Short lesson:** [web.dev: Grid](https://web.dev/learn/css/grid) — Build tracks, placement, and responsive layouts.
- **Short lesson:** [web.dev: Layout](https://web.dev/learn/css/layout) — Compare normal flow and layout modes.
- **Selected guide:** [MDN: minmax()](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/minmax) — Use intrinsic constraints in grid tracks.
- **Selected guide:** [MDN: gap](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/gap) — Apply spacing without fragile child margins.
- **Short lesson:** [web.dev: Sizing units](https://web.dev/learn/css/sizing) — Compare viewport, relative, and intrinsic units.
- **YouTube video:** [Kevin Powell: Learn CSS Grid](https://www.youtube.com/watch?v=rg7Fvvl3taU) — Select track sizing and placement examples.
- **YouTube video:** [Kevin Powell: Flexbox or Grid?](https://www.youtube.com/watch?v=3elGSZSWTbM) — Compare layout behavior using concrete examples.

## Practice

- Build the same card layout using both layout modes.
- Fix overflow caused by an intrinsic minimum size.
- Preserve meaningful DOM order while adapting the layout.

## Readiness check

Choose and implement a layout whose behavior remains correct with long text, missing items, and narrow space.

## Related topics

[Responsive layouts and queries](/specialization-paths/frontend-engineering-and-ux/responsive-layouts/) · [Contrast, zoom, and reflow](/specialization-paths/frontend-engineering-and-ux/contrast-zoom-and-reflow/) · [Cascade, specificity, and box model](/specialization-paths/frontend-engineering-and-ux/cascade-and-box-model/)

[Back to Frontend engineering and user experience](/specialization-paths/frontend-engineering-and-ux/)

_Resources reviewed: December 12, 2026._
