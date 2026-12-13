---
title: "Accessible names and ARIA"
description: "Adding an ARIA attribute does not by itself create an accessible control."
sidebar:
  order: 28
---

## Definition

Accessible names, roles, and states expose an interface’s meaning to assistive technologies. Native elements provide many semantics automatically; custom ARIA widgets require matching keyboard behavior and state synchronization.

## Why it matters

Adding an ARIA attribute does not by itself create an accessible control.

## What to know

- [ ] Native semantics and accessible-name computation
- [ ] Visible labels, descriptions, roles, states, and properties
- [ ] ARIA obligations and avoiding redundant/conflicting attributes
- [ ] Accessibility-tree inspection and dynamic synchronization

## Depth and priority

**Depth:** Implement. **Priority:** Core. **Prerequisites:** Basic HTML, CSS, JavaScript, and HTTP; use the linked topics to fill gaps.

## Learn

Free reading and videos. Allow roughly 10–20 minutes per selected reading (editorial estimate). Use the named sections of longer resources; older videos explain concepts, while current documentation governs APIs and support.

- **Practical tutorial:** [WAI: ARIA introduction](https://www.w3.org/WAI/ARIA/apg/practices/read-me-first/) — Prefer native semantics and understand ARIA obligations.
- **Practical tutorial:** [WAI: Accessible names](https://www.w3.org/WAI/ARIA/apg/practices/names-and-descriptions/) — Distinguish a visible label, name, and description.
- **Short lesson:** [web.dev: ARIA and HTML](https://web.dev/learn/accessibility/aria-html) — Compare native HTML with custom widget semantics.
- **Practical tutorial:** [WAI: Labeling controls](https://www.w3.org/WAI/tutorials/forms/labels/) — Associate labels, descriptions, and groups.
- **Selected guide:** [MDN: Button](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/button) — Read button types and native interaction behavior.
- **Practical tutorial:** [WAI: Page structure](https://www.w3.org/WAI/tutorials/page-structure/) — Select headings, regions, and bypass links.
- **YouTube video:** [Chrome: Why semantics matter](https://www.youtube.com/watch?v=g2tzEil5TL0) — Watch native meaning and accessibility-tree consequences.
- **YouTube video:** [Chrome: The art of labeling](https://www.youtube.com/watch?v=8dCUzOiMRy4) — Follow accessible-name computation examples.

## Practice

- Inspect a custom control’s computed name and role.
- Repair an icon-only button without duplicating its label.
- Replace an unnecessary ARIA widget with a native element.

## Readiness check

Demonstrate correctly named controls whose exposed role, state, and keyboard behavior agree.

## Related topics

[Semantic HTML and document structure](/specialization-paths/frontend-engineering-and-ux/semantic-html/) · [Keyboard navigation, focus, and dialogs](/specialization-paths/frontend-engineering-and-ux/keyboard-focus-and-dialogs/) · [Screen readers and dynamic status](/specialization-paths/frontend-engineering-and-ux/screen-readers-and-status/)

[Back to Frontend engineering and user experience](/specialization-paths/frontend-engineering-and-ux/)

_Resources reviewed: December 12, 2026._
