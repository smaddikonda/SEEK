---
title: "DOM, events, and delegation"
description: "Incorrect event assumptions create broken controls, duplicate work, and leaked listeners."
sidebar:
  order: 3
---

## Definition

The DOM represents a document as mutable nodes. Event listeners observe interaction through propagation and default actions; delegation handles related descendants from a stable ancestor.

## Why it matters

Incorrect event assumptions create broken controls, duplicate work, and leaked listeners.

## What to know

- [ ] Capture, target, bubbling, and default actions
- [ ] Delegation, closest targets, and dynamic descendants
- [ ] Pointer versus keyboard activation and passive listeners
- [ ] Listener cleanup, stale closures, and abort signals

## Depth and priority

**Depth:** Implement. **Priority:** Core. **Prerequisites:** Basic browser use and HTTP requests.

## Learn

Free reading and videos. Allow roughly 10–20 minutes per selected reading (editorial estimate). Use the named sections of longer resources; older videos explain concepts, while current documentation governs APIs and support.

- **Selected guide:** [MDN: Events](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/Events) — Follow listeners, event objects, and default actions.
- **Selected guide:** [MDN: Event bubbling](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/Event_bubbling) — Implement delegation and inspect propagation.
- **Selected guide:** [MDN: DOM manipulation](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/DOM_scripting) — Create, update, and remove nodes safely.
- **Selected guide:** [MDN: Pointer events](https://developer.mozilla.org/en-US/docs/Web/API/Pointer_events) — Unify pointer interaction and capture.
- **Selected guide:** [MDN: Button](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/button) — Read button types and native interaction behavior.
- **Selected guide:** [MDN: Closures](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Closures) — Read captured state and listener lifetimes.
- **YouTube video:** [Jake Archibald: In the loop](https://www.youtube.com/watch?v=cCOL7MC4Pl0) — Select tasks, microtasks, and rendering order.
- **YouTube video:** [Philip Roberts: What is the event loop?](https://www.youtube.com/watch?v=8aGhZQkoFbQ) — Trace stack, callbacks, and scheduling.

## Practice

- Delegate actions for dynamically inserted list items.
- Explain preventDefault versus stopPropagation with a trace.
- Remove a view and verify its subscriptions are cleaned up.

## Readiness check

Demonstrate predictable event handling for nested and dynamically created controls without blocking native keyboard behavior.

## Related topics

[JavaScript and TypeScript in the browser](/specialization-paths/frontend-engineering-and-ux/browser-javascript-and-typescript/) · [Keyboard navigation, focus, and dialogs](/specialization-paths/frontend-engineering-and-ux/keyboard-focus-and-dialogs/) · [Profiling and memory leaks](/specialization-paths/frontend-engineering-and-ux/profiling-and-memory-leaks/)

[Back to Frontend engineering and user experience](/specialization-paths/frontend-engineering-and-ux/)

_Resources reviewed: December 12, 2026._
