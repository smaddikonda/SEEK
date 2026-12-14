---
title: "Typography, tokens, and themes"
description: "Styling consistency must survive long text, font failure, theme changes, and shared components."
sidebar:
  order: 10
---

## What it is

Typography determines readable text hierarchy and rhythm. Design tokens name reusable visual decisions; custom properties and theme boundaries apply those decisions consistently across components and user preferences.

## Why it matters

Styling consistency must survive long text, font failure, theme changes, and shared components.

## What to know

- [ ] Font fallback, line length, line height, and text scaling
- [ ] Semantic tokens versus raw color/spacing values
- [ ] Custom-property inheritance and scoped themes
- [ ] Light/dark preferences, contrast, and persisted choices

## Depth and priority

**Depth:** Implement. **Priority:** Core. **Prerequisites:** Basic HTML, CSS, JavaScript, and HTTP; use the linked topics to fill gaps.

## Learn

Start with the highlighted pick, then use the other resources to close specific gaps in **What to know**. You do not need to finish them all.
- **Start with this · Short lesson:** [web.dev: Text and typography](https://web.dev/learn/css/typography) — Read font choice, wrapping, and readable text.
- **Short lesson:** [web.dev: Custom properties](https://web.dev/learn/css/custom-properties) — Build reusable tokens and scoped themes.
- **Short lesson:** [web.dev: Color](https://web.dev/learn/css/color) — Choose color representations and theme values.
- **Short lesson:** [web.dev: Font best practices](https://web.dev/articles/font-best-practices) — Select loading, subsets, and fallback metrics.
- **Selected guide:** [MDN: prefers-color-scheme](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/prefers-color-scheme) — Respect user theme preferences.
- **Short lesson:** [web.dev: Color and contrast](https://web.dev/learn/accessibility/color-contrast) — Avoid color-only meaning and test contrast.
- **YouTube video:** [Kevin Powell: Self-hosting fonts](https://www.youtube.com/watch?v=zK-yy6C2Nck) — Follow font delivery and fallback choices.
- **YouTube video:** [Chrome: Accessible colors](https://www.youtube.com/watch?v=LBmLspdAtxM) — Inspect contrast and color-related accessibility checks.

## Practice

- Build a small semantic token set for two themes.
- Test fallback fonts and a long translated label.
- Keep text readable when the user changes contrast or font size.

## Readiness check

Show a themeable interface with readable fallback typography and consistent semantic tokens across components.

## Related topics

- [Design systems and component contracts](/specialization-paths/frontend-engineering-and-ux/design-systems-and-governance/)
- [Contrast, zoom, and reflow](/specialization-paths/frontend-engineering-and-ux/contrast-zoom-and-reflow/)
- [Bundle, image, and font optimization](/specialization-paths/frontend-engineering-and-ux/bundle-images-and-fonts/)

[Back to Frontend engineering and user experience](/specialization-paths/frontend-engineering-and-ux/)
