---
title: "Routing, code splitting, and metadata"
description: "Fast route transitions are incomplete if reload, back navigation, or discoverability fails."
sidebar:
  order: 27
---

## Definition

Routing maps navigation to application content and state. Code splitting controls what executable code a route loads; metadata and discoverable links help both people and crawlers understand the resulting page.

## Why it matters

Fast route transitions are incomplete if reload, back navigation, or discoverability fails.

## What to know

- [ ] Nested routes, URL state, and direct deep links
- [ ] Lazy chunks, preloading, loading, and chunk-load errors
- [ ] Titles, canonical URLs, metadata, and crawlable links
- [ ] Scroll/focus restoration and navigation cancellation

## Depth and priority

**Depth:** Implement. **Priority:** Core. **Prerequisites:** Basic HTML, CSS, JavaScript, and HTTP; use the linked topics to fill gaps.

## Learn

Free reading and videos. Allow roughly 10–20 minutes per selected reading (editorial estimate). Use the named sections of longer resources; older videos explain concepts, while current documentation governs APIs and support.

- **Worked tutorial:** [React Router: Routing](https://reactrouter.com/start/data/routing) — Compare nested routes, loaders, and navigation states.
- **Worked tutorial:** [React: Lazy loading](https://react.dev/reference/react/lazy) — Split a component and handle loading failure.
- **Short lesson:** [web.dev: Code splitting](https://web.dev/articles/reduce-javascript-payloads-with-code-splitting) — Ship only the code needed for the current path.
- **Selected guide:** [MDN: History API](https://developer.mozilla.org/en-US/docs/Web/API/History_API/Working_with_the_History_API) — Test pushState, popstate, and navigation restoration.
- **Selected guide:** [Google Search: JavaScript SEO basics](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics) — Read rendering, discoverable links, and metadata.
- **Selected guide:** [MDN: Preload](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/rel/preload) — Use resource hints only for measured critical resources.
- **YouTube video:** [Rendering architecture and performance](https://www.youtube.com/watch?v=k-A2VfuUROg) — Compare server/client rendering costs; use current docs for metrics.
- **YouTube video:** [Google: Expanding to more languages](https://www.youtube.com/watch?v=8ce9jv91beQ) — Focus on language/country URLs and discoverability.

## Practice

- Deep-link into a lazy route and test reload/back behavior.
- Fail a chunk download and provide a recoverable state.
- Inspect rendered titles, canonical links, and navigable anchors.

## Readiness check

Demonstrate discoverable deep links and correct navigation state while loading only necessary code and handling failed chunks.

## Related topics

[Browser storage and navigation](/specialization-paths/frontend-engineering-and-ux/storage-and-navigation/) · [Keyboard navigation, focus, and dialogs](/specialization-paths/frontend-engineering-and-ux/keyboard-focus-and-dialogs/) · [Frontend observability and safe releases](/specialization-paths/frontend-engineering-and-ux/frontend-observability-and-releases/)

[Back to Frontend engineering and user experience](/specialization-paths/frontend-engineering-and-ux/)

_Resources reviewed: December 12, 2026._
