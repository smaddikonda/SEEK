---
title: "Internationalization and localization"
description: "Replacing English strings is insufficient when layout and data formats assume one language."
sidebar:
  order: 34
---

## Definition

Internationalization makes interfaces adaptable to different languages and cultural conventions. Localization supplies the translated content and locale-specific behavior, including direction, formatting, plural rules, and search/discovery metadata.

## Why it matters

Replacing English strings is insufficient when layout and data formats assume one language.

## What to know

- [ ] Unicode, language declarations, and message extraction
- [ ] ICU plurals, interpolation, and sentence reordering
- [ ] Locale-aware dates/numbers and timezone decisions
- [ ] RTL, logical properties, expansion, and localized URLs

## Depth and priority

**Depth:** Implement. **Priority:** Role-dependent. **Prerequisites:** Basic HTML, CSS, JavaScript, and HTTP; use the linked topics to fill gaps.

## Learn

Free reading and videos. Allow roughly 10–20 minutes per selected reading (editorial estimate). Use the named sections of longer resources; older videos explain concepts, while current documentation governs APIs and support.

- **Practical guide:** [W3C: Internationalization quick tips](https://www.w3.org/International/quicktips/) — Start with encoding, language, and adaptable layout.
- **Worked article:** [W3C: Structural markup and RTL](https://www.w3.org/International/questions/qa-html-dir) — Read direction, isolation, and mixed-direction content.
- **Selected guide:** [MDN: Intl](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl) — Choose locale-aware number and date formatting.
- **Selected guide:** [MDN: Logical properties](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Logical_properties_and_values) — Use inline/block direction for spacing and sizing.
- **Worked guide:** [Unicode ICU: Plural rules](https://unicode-org.github.io/icu/userguide/format_parse/messages/) — Select plural and select message examples.
- **Worked guide:** [FormatJS: ICU syntax](https://formatjs.github.io/docs/core-concepts/icu-syntax/) — Write reorderable, plural-aware messages.
- **YouTube video:** [Google: Developing for a global audience](https://www.youtube.com/watch?v=54BSTOzbc_o) — Select localization and layout principles; tooling is historical.
- **YouTube video:** [Google: Expanding to more languages](https://www.youtube.com/watch?v=8ce9jv91beQ) — Focus on language/country URLs and discoverability.

## Practice

- Localize a form with plural-aware messages.
- Test mixed Telugu/English and RTL content without manual spacing hacks.
- Format one timestamp for two explicit locale/timezone pairs.

## Readiness check

Demonstrate translated, expanded, and RTL interfaces with correct formatting and no broken controls or string concatenation assumptions.

## Related topics

[Responsive layouts and queries](/specialization-paths/frontend-engineering-and-ux/responsive-layouts/) · [Typography, tokens, and themes](/specialization-paths/frontend-engineering-and-ux/typography-tokens-and-themes/) · [Routing, code splitting, and metadata](/specialization-paths/frontend-engineering-and-ux/routing-code-splitting-and-seo/)

[Back to Frontend engineering and user experience](/specialization-paths/frontend-engineering-and-ux/)

_Resources reviewed: December 12, 2026._
