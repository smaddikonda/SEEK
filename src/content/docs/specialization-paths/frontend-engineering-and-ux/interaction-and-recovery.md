---
title: "Interaction design, feedback, and recovery"
description: "Ambiguous states cause duplicate submissions, abandoned tasks, and avoidable data loss."
sidebar:
  order: 33
---

## Definition

Interaction design makes available actions, system state, and recovery paths understandable. Good feedback distinguishes loading, empty, error, partial success, and completion while preserving user control and work.

## Why it matters

Ambiguous states cause duplicate submissions, abandoned tasks, and avoidable data loss.

## What to know

- [ ] Visual hierarchy, discoverability, and meaningful action labels
- [ ] Loading/empty/error/success and partial results
- [ ] Form feedback, undo, confirmation, and preserved work
- [ ] Touch targets, pointer/keyboard parity, and timing

## Depth and priority

**Depth:** Apply. **Priority:** Core. **Prerequisites:** Basic HTML, CSS, JavaScript, and HTTP; use the linked topics to fill gaps.

## Learn

Free reading and videos. Allow roughly 10–20 minutes per selected reading (editorial estimate). Use the named sections of longer resources; older videos explain concepts, while current documentation governs APIs and support.

- **Illustrated article:** [Nielsen Norman Group: Ten usability heuristics](https://www.nngroup.com/articles/ten-usability-heuristics/) — Select status visibility, error prevention, and user control.
- **Worked pattern:** [GOV.UK: Error messages](https://design-system.service.gov.uk/components/error-message/) — Write errors that explain how to recover.
- **Worked pattern:** [GOV.UK: Buttons](https://design-system.service.gov.uk/components/button/) — Compare primary actions and destructive-action safeguards.
- **Practical tutorial:** [WAI: User notifications in forms](https://www.w3.org/WAI/tutorials/forms/notifications/) — Show and associate actionable validation errors.
- **Practical tutorial:** [WAI: Target size](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html) — Inspect touch targets and spacing.
- **Worked tutorial:** [XState: State machines](https://stately.ai/docs/xstate/v5/machines) — Model events, transitions, and explicit states.
- **YouTube video:** [Chrome: Find form issues with DevTools](https://www.youtube.com/watch?v=Rb-LALxgsfY) — Watch autofill, validation, and inspection.
- **YouTube video:** [Chrome: What is focus?](https://www.youtube.com/watch?v=EFv9ubbZLKw) — Watch keyboard focus and navigation behavior.

## Practice

- Design empty and partial-failure states for a search page.
- Add undo to a reversible destructive action.
- Preserve a multi-step draft after validation or network failure.

## Readiness check

Demonstrate a clear task flow in which users can understand status, correct errors, and recover without losing valid work.

## Related topics

[Forms and native validation](/specialization-paths/frontend-engineering-and-ux/forms-and-validation/) · [Optimistic updates and recovery](/specialization-paths/frontend-engineering-and-ux/optimistic-updates-and-recovery/) · [Complex workflows and data-heavy tables](/specialization-paths/frontend-engineering-and-ux/workflows-and-data-heavy-tables/)

[Back to Frontend engineering and user experience](/specialization-paths/frontend-engineering-and-ux/)

_Resources reviewed: December 12, 2026._
