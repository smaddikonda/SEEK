---
title: "Progressive enhancement"
description: "Slow networks, blocked scripts, and unsupported features should have deliberate outcomes."
sidebar:
  order: 5
---

## Definition

Progressive enhancement starts with an essential usable experience and adds capabilities when the environment supports them. Feature detection and resilient boundaries keep optional improvements from becoming hidden prerequisites.

## Why it matters

Slow networks, blocked scripts, and unsupported features should have deliberate outcomes.

## What to know

- [ ] Semantic HTML baseline and native forms
- [ ] Feature detection versus browser-name checks
- [ ] Enhancement failure, loading order, and fallback behavior
- [ ] Support targets, graceful degradation, and measured tradeoffs

## Depth and priority

**Depth:** Apply. **Priority:** Core. **Prerequisites:** Basic browser use and HTTP requests.

## Learn

Free reading and videos. Allow roughly 10–20 minutes per selected reading (editorial estimate). Use the named sections of longer resources; older videos explain concepts, while current documentation governs APIs and support.

- **Selected guide:** [MDN: Progressive enhancement](https://developer.mozilla.org/en-US/docs/Glossary/Progressive_Enhancement) — Start from essential usable functionality.
- **Selected guide:** [MDN: Feature detection](https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Testing/Feature_detection) — Detect capabilities before enabling an enhancement.
- **Short lesson:** [web.dev: Baseline and web features](https://web.dev/baseline) — Use support evidence when choosing enhancements.
- **Open book chapter:** [Jeremy Keith: Resilient Web Design](https://resilientwebdesign.com/chapter5/) — Read the chapter’s layered approach to capability.
- **Short lesson:** [web.dev: Semantic HTML](https://web.dev/learn/html/semantic-html) — Compare native elements and document meaning.
- **Short lesson:** [web.dev: Form element](https://web.dev/learn/forms/form-element) — Follow action, method, and submission.
- **YouTube video:** [Jeremy Keith: Progressive enhancement](https://www.youtube.com/watch?v=Uyw1m2t2RJw) — Follow the layers of resilient web functionality.
- **YouTube video:** [Chrome: Why semantics matter](https://www.youtube.com/watch?v=g2tzEil5TL0) — Watch native meaning and accessibility-tree consequences.

## Practice

- Build a useful search form before adding asynchronous results.
- Disable scripts and identify the required baseline.
- Simulate a failed optional bundle and preserve essential actions.

## Readiness check

Demonstrate an explicit usable baseline and enhancements that fail without corrupting the underlying task.

## Related topics

[Semantic HTML and document structure](/specialization-paths/frontend-engineering-and-ux/semantic-html/) · [Forms and native validation](/specialization-paths/frontend-engineering-and-ux/forms-and-validation/) · [Framework evaluation and migration](/specialization-paths/frontend-engineering-and-ux/framework-evaluation-and-migration/)

[Back to Frontend engineering and user experience](/specialization-paths/frontend-engineering-and-ux/)

_Resources reviewed: December 12, 2026._
