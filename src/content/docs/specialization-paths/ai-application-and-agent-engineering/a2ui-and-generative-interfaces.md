---
title: "A2UI and generative interfaces"
description: "A useful agent interface must preserve application security, accessibility, and predictable user control."
sidebar:
  order: 35
---

## Definition

A2UI describes agent-generated interfaces as structured data that a host renders using supported components. The UI description, transport, and application action handlers are separate concerns. Rendering trusted components does not authorize a consequential action.

## Why it matters

A useful agent interface must preserve application security, accessibility, and predictable user control.

## What to know

- [ ] Declarative UI intent versus executable HTML or code
- [ ] Component catalogs, schema versions, and native renderers
- [ ] Data binding, streamed updates, and user actions
- [ ] Accessibility, validation, consent, and unsupported components

## Depth and priority

**Depth:** Implement. **Priority:** Role-dependent. **Prerequisites:** Structured outputs and frontend accessibility basics.

## Learn

Free reading and videos; hosted exercises can incur charges. Allow roughly 10–20 minutes per selected reading (editorial estimate). Older videos teach concepts; use compatible current documentation for APIs.

- **Worked guide:** [A2UI: How it works](https://a2ui.org/concepts/overview/) — Follow agent output through a native renderer.
- **Worked guide:** [A2UI: Step-by-step walkthrough](https://a2ui.org/quickstart/step-by-step/) — Run the minimal app and inspect UI surfaces.
- **Worked guide:** [A2UI: Catalogs](https://a2ui.org/concepts/catalogs/) — Read how supported components are declared.
- **Worked guide:** [A2UI: Data binding](https://a2ui.org/concepts/data-binding/) — Trace updates between data and component properties.
- **Worked guide:** [A2UI: Actions and functions](https://a2ui.org/concepts/actions-and-functions/) — Follow user input back to application handlers.
- **Worked guide:** [A2UI: Client integration](https://a2ui.org/guides/client-integration/) — Read renderer integration and compatibility boundaries.
- **YouTube video:** [Google: A2UIAgent, expressive agents with generative UI](https://www.youtube.com/watch?v=ps-gn4j3_g8) — Watch declarative UI intent and native rendering; compare with current docs.
- **YouTube video:** [Google Cloud: A2UI integration demo](https://www.youtube.com/watch?v=_5AaYwyqVio) — Follow the agent response through a native interface.

## Practice

- Render a form using a small approved component catalog.
- Reject an unknown component and invalid property values.
- Show an exact action preview and revalidate submitted data server-side.

## Readiness check

Demonstrate a compatible UI payload and native rendering with safe action handling, accessible interaction, and a fallback for invalid output.

## Related topics

[Agent–UI streaming (AG-UI)](/specialization-paths/ai-application-and-agent-engineering/agent-ui-streaming/) · [Structured outputs](/specialization-paths/ai-application-and-agent-engineering/structured-outputs/) · [Human oversight](/specialization-paths/ai-application-and-agent-engineering/human-oversight/)

[Back to AI application and agent engineering](/specialization-paths/ai-application-and-agent-engineering/)

_Resources reviewed: December 12, 2026._
