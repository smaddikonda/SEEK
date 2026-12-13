---
title: "Cascade, specificity, and box model"
description: "Understanding precedence avoids fragile overrides and layout fixes that fail in another context."
sidebar:
  order: 6
---

## Definition

The cascade resolves competing declarations before values become rendered boxes. Origin, importance, layers, specificity, inheritance, and sizing explain most apparently inconsistent CSS behavior.

## Why it matters

Understanding precedence avoids fragile overrides and layout fixes that fail in another context.

## What to know

- [ ] Origins, importance, layers, specificity, and source order
- [ ] Inheritance, custom properties, and resets
- [ ] Content/border box and intrinsic size constraints
- [ ] DevTools evidence and maintainable overrides

## Depth and priority

**Depth:** Implement. **Priority:** Core. **Prerequisites:** Basic HTML, CSS, JavaScript, and HTTP; use the linked topics to fill gaps.

## Learn

Free reading and videos. Allow roughly 10–20 minutes per selected reading (editorial estimate). Use the named sections of longer resources; older videos explain concepts, while current documentation governs APIs and support.

- **Short lesson:** [web.dev: Cascade](https://web.dev/learn/css/the-cascade) — Resolve origin, importance, layers, and order.
- **Short lesson:** [web.dev: Specificity](https://web.dev/learn/css/specificity) — Compare selector weights without escalating selectors.
- **Short lesson:** [web.dev: Box model](https://web.dev/learn/css/box-model) — Measure content, padding, borders, and sizing.
- **Short lesson:** [web.dev: Inheritance](https://web.dev/learn/css/inheritance) — Identify inherited values and explicit resets.
- **Short lesson:** [MDN: Cascade layers](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics/Cascade_layers) — Organize precedence across library and application styles.
- **Short lesson:** [web.dev: Custom properties](https://web.dev/learn/css/custom-properties) — Build reusable tokens and scoped themes.
- **YouTube video:** [Kevin Powell: Cascade layers](https://www.youtube.com/watch?v=NDNRGW-_1EE) — Compare layer order with selector specificity.
- **YouTube tutorial:** [Kevin Powell: Write CSS with confidence](https://www.youtube.com/watch?v=nYyFf-97Qqg) — Select box-model sizing and default layout behavior.

## Practice

- Explain which declaration wins in a layered example.
- Repair overflow caused by width plus padding.
- Replace escalating selectors with a deliberate layer boundary.

## Readiness check

Predict computed values and box dimensions, then justify a small maintainable correction using browser evidence.

## Related topics

[Positioning and stacking contexts](/specialization-paths/frontend-engineering-and-ux/positioning-and-stacking/) · [Flexbox and Grid](/specialization-paths/frontend-engineering-and-ux/flexbox-and-grid/) · [Typography, tokens, and themes](/specialization-paths/frontend-engineering-and-ux/typography-tokens-and-themes/)

[Back to Frontend engineering and user experience](/specialization-paths/frontend-engineering-and-ux/)

_Resources reviewed: December 12, 2026._
