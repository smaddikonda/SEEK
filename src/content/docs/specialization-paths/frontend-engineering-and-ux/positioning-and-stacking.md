---
title: "Positioning and stacking contexts"
description: "Overlays and sticky controls fail when local positioning rules are mistaken for global ordering."
sidebar:
  order: 7
---

## Definition

Positioning determines how a box participates in flow and which containing block anchors offsets. Stacking contexts group painting order, so a large z-index cannot escape an ancestor’s stacking boundary.

## Why it matters

Overlays and sticky controls fail when local positioning rules are mistaken for global ordering.

## What to know

- [ ] Static, relative, absolute, fixed, and sticky positioning
- [ ] Containing blocks, scroll containers, and overflow
- [ ] Stacking-context creation and isolation
- [ ] Top-layer dialogs versus z-index escalation

## Depth and priority

**Depth:** Implement. **Priority:** Core. **Prerequisites:** Basic HTML, CSS, JavaScript, and HTTP; use the linked topics to fill gaps.

## Learn

Free reading and videos. Allow roughly 10–20 minutes per selected reading (editorial estimate). Use the named sections of longer resources; older videos explain concepts, while current documentation governs APIs and support.

- **Selected guide:** [MDN: Positioning](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/position) — Compare flow, containing blocks, sticky, and fixed positioning.
- **Selected guide:** [MDN: Stacking contexts](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Positioned_layout/Stacking_context) — Explain local stacking and context creation.
- **Selected guide:** [MDN: Containing block](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Display/Containing_block) — Find the box used for offsets and percentages.
- **Selected guide:** [MDN: Isolation](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/isolation) — Create a deliberate stacking context.
- **Short lesson:** [web.dev: Z-index and stacking contexts](https://web.dev/learn/css/z-index) — Follow overlap examples and stacking order.
- **Selected guide:** [MDN: dialog element](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/dialog) — Use showModal and native dismissal semantics.
- **YouTube video:** [Kevin Powell: CSS position deep dive](https://www.youtube.com/watch?v=fF_NVrd1s14) — Watch containing blocks and positioning examples.
- **YouTube video:** [Kevin Powell: Better stacking control](https://www.youtube.com/watch?v=cNS0qWHEq58) — Use deliberate stacking contexts and isolation.

## Practice

- Fix an overlay trapped beneath a neighboring context.
- Explain a sticky element that never sticks.
- Compare an absolutely positioned panel with a native modal dialog.

## Readiness check

Diagnose overlap and anchoring problems by identifying containing blocks, scrolling boundaries, and stacking contexts.

## Related topics

[Keyboard navigation, focus, and dialogs](/specialization-paths/frontend-engineering-and-ux/keyboard-focus-and-dialogs/) · [Cascade, specificity, and box model](/specialization-paths/frontend-engineering-and-ux/cascade-and-box-model/) · [Responsive layouts and queries](/specialization-paths/frontend-engineering-and-ux/responsive-layouts/)

[Back to Frontend engineering and user experience](/specialization-paths/frontend-engineering-and-ux/)

_Resources reviewed: December 12, 2026._
