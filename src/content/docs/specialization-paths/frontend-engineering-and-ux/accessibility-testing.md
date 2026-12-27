---
title: "Accessibility testing and audit"
description: "Many interaction and meaning failures cannot be inferred from markup checks alone."
sidebar:
  order: 32
---

## What it is

Accessibility testing combines automated rules with keyboard, screen-reader, visual, and task-based inspection. The purpose is to find barriers in actual journeys and verify repairs; a clean automated report is limited evidence.

## Why it matters

Many interaction and meaning failures cannot be inferred from markup checks alone.

## What to know

- [ ] Automated rules versus manual/task coverage
- [ ] Keyboard, focus, names, zoom, and screen readers
- [ ] Component tests, page audits, and regression checks
- [ ] Severity, reproducibility, ownership, and retesting

## Depth and priority

**Depth:** Implement. **Priority:** Core. **Prerequisites:** Basic HTML, CSS, JavaScript, and HTTP; use the linked topics to fill gaps.

## Learn

Start with the highlighted pick, then use the other resources to close specific gaps in **What to know**. You do not need to finish them all.
- **Start with this · Practical tutorial:** [WAI: Easy checks](https://www.w3.org/WAI/test-evaluate/preliminary/) — Try headings, keyboard, zoom, labels, and alternatives.
- **Practical tutorial:** [WAI: Evaluation tools overview](https://www.w3.org/WAI/test-evaluate/tools/) — Understand what automated tools can and cannot detect.
- **Worked tutorial:** [Playwright: Accessibility testing](https://playwright.dev/docs/accessibility-testing) — Combine axe checks with manual coverage.
- **Tool guide:** [axe-core: Rules and limitations](https://github.com/dequelabs/axe-core#supported-rules) — Inspect coverage and review needs.
- **Practical tutorial:** [WAI: Keyboard interface](https://www.w3.org/WAI/ARIA/apg/practices/keyboard-interface/) — Read tab order and composite-widget arrow navigation.
- **Short lesson:** [web.dev: Color and contrast](https://web.dev/learn/accessibility/color-contrast) — Avoid color-only meaning and test contrast.
- **YouTube video:** [Chrome: Accessibility check](https://www.youtube.com/watch?v=cOmehxAU_4s) — Follow a practical manual audit workflow.
- **YouTube video:** [Chrome: Screen reader basics, VoiceOver](https://www.youtube.com/watch?v=5R-6WvAihms) — Try heading, landmark, and form navigation.

## Practice

- Run automated checks and document their coverage limits.
- Audit one complete journey manually.
- Fix a barrier and add an appropriate regression check.

## Readiness check

Present a reproducible audit with automated and manual evidence, prioritized barriers, and verified fixes.

## Related topics

- [Usability and user testing](/specialization-paths/frontend-engineering-and-ux/usability-and-user-testing/)
- [Mobile accessibility, localization, and inclusive design](/specialization-paths/mobile-application-engineering/accessibility-and-localization/)
- [Visual and cross-browser testing](/specialization-paths/frontend-engineering-and-ux/visual-and-cross-browser-testing/)
- [Keyboard navigation, focus, and dialogs](/specialization-paths/frontend-engineering-and-ux/keyboard-focus-and-dialogs/)
- [Screen readers and dynamic status](/specialization-paths/frontend-engineering-and-ux/screen-readers-and-status/)

[Back to Frontend engineering and user experience](/specialization-paths/frontend-engineering-and-ux/)
