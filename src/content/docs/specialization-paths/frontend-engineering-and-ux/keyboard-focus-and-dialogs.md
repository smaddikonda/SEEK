---
title: "Keyboard navigation, focus, and dialogs"
description: "An interface can look complete while trapping or losing users who do not use a pointer."
sidebar:
  order: 29
---

## Definition

Keyboard accessibility provides a predictable path through interactive content. Focus management must explain where interaction begins, how composite controls work, and where users return after a dialog or navigation change.

## Why it matters

An interface can look complete while trapping or losing users who do not use a pointer.

## What to know

- [ ] Tab order, visible focus, and native activation
- [ ] Composite widgets and roving tabindex
- [ ] Modal entry, containment, dismissal, and return focus
- [ ] DOM versus visual order and route changes

## Depth and priority

**Depth:** Implement. **Priority:** Core. **Prerequisites:** Basic HTML, CSS, JavaScript, and HTTP; use the linked topics to fill gaps.

## Learn

Free reading and videos. Allow roughly 10–20 minutes per selected reading (editorial estimate). Use the named sections of longer resources; older videos explain concepts, while current documentation governs APIs and support.

- **Practical tutorial:** [WAI: Keyboard interface](https://www.w3.org/WAI/ARIA/apg/practices/keyboard-interface/) — Read tab order and composite-widget arrow navigation.
- **Practical tutorial:** [WAI: Modal dialog pattern](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/) — Select initial focus, trapping, escape, and return focus.
- **Selected guide:** [MDN: dialog element](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/dialog) — Use showModal and native dismissal semantics.
- **Short lesson:** [web.dev: Keyboard focus](https://web.dev/learn/accessibility/focus) — Keep focus visible and predictably ordered.
- **Selected guide:** [MDN: Pointer events](https://developer.mozilla.org/en-US/docs/Web/API/Pointer_events) — Unify pointer interaction and capture.
- **Selected guide:** [MDN: Button](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/button) — Read button types and native interaction behavior.
- **YouTube video:** [Chrome: What is focus?](https://www.youtube.com/watch?v=EFv9ubbZLKw) — Watch keyboard focus and navigation behavior.
- **YouTube video:** [Chrome: Accessible modal dialogs](https://www.youtube.com/watch?v=JS68faEUduk) — Watch focus entry/return; compare with current native dialog guidance.

## Practice

- Operate the full page without a mouse.
- Open, close, and reopen a dialog from several triggers.
- Repair focus after a removed item or route transition.

## Readiness check

Demonstrate a keyboard-complete journey with visible focus and predictable return behavior under dismissal, deletion, and navigation.

## Related topics

[Screen readers and dynamic status](/specialization-paths/frontend-engineering-and-ux/screen-readers-and-status/) · [Interaction design, feedback, and recovery](/specialization-paths/frontend-engineering-and-ux/interaction-and-recovery/) · [Accessibility testing and audit](/specialization-paths/frontend-engineering-and-ux/accessibility-testing/)

[Back to Frontend engineering and user experience](/specialization-paths/frontend-engineering-and-ux/)

_Resources reviewed: December 12, 2026._
