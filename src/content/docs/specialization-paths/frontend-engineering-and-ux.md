---
title: "20. Frontend engineering and user experience"
description: "Building interfaces that are accessible, reliable, responsive, and maintainable."
sidebar:
  order: 2
---

Build an understanding of how interfaces behave, how applications are structured, and how people experience them. Frameworks can illustrate these concepts; the learning goals apply across frameworks.

:::note[Status]
Concept inventory only. Per-topic priorities, depth, and curated learning resources are pending. The exercises and self-assessment below provide starting points for practice.
:::

## Choose your depth

| Reader | Emphasis |
|---|---|
| Backend engineer seeking breadth | Web platform, browser lifecycle, rendering strategies, accessibility basics, security, performance |
| Full-stack engineer | Add components, state and data management, testing, tooling, and interaction design |
| Frontend specialist or technical lead | Deepen browser internals, design systems, application architecture, migrations, and organizational adoption |

These are suggested paths, not requirements to master every concept. Topic pages will follow the [shared format](/start-here/topic-format/).

## Concept inventory

### Web platform foundations

- [ ] Semantic HTML and document structure
- [ ] Forms and native validation
- [ ] DOM, events, propagation, and delegation
- [ ] Browser storage and navigation
- [ ] Progressive enhancement

### CSS and interface layout

- [ ] Cascade, specificity, inheritance, and box model
- [ ] Positioning and stacking contexts
- [ ] Flexbox and Grid
- [ ] Responsive layouts, media queries, and container queries
- [ ] Typography, design tokens, and themes
- [ ] Animation and reduced-motion preferences

### JavaScript and TypeScript

- [ ] Scope, closures, objects, prototypes, and modules
- [ ] Equality, references, and immutability
- [ ] Promises, event loop, and microtasks
- [ ] Cancellation and error handling
- [ ] Type narrowing, generics, and discriminated unions
- [ ] Runtime validation at application boundaries

### Browser rendering and performance

- [ ] DOM and CSSOM; style calculation, layout, paint, and compositing
- [ ] Render-blocking resources and layout thrashing
- [ ] Main-thread blocking and long tasks
- [ ] Memory leaks and browser profiling
- [ ] Web Workers and off-main-thread work

### Components and application architecture

- [ ] Component boundaries, composition, rendering, and lifecycle
- [ ] State ownership and reusable behavior
- [ ] Dependency boundaries, routing, and feature organization
- [ ] Framework tradeoffs and incremental migration

### State and data management

- [ ] Local, shared, URL, server, and derived state
- [ ] Immutable updates and state machines
- [ ] Fetching, caching, and invalidation
- [ ] Optimistic updates and failure recovery
- [ ] Pagination, race conditions, stale responses, and request deduplication
- [ ] Real-time updates and reconnect behavior

### Rendering and delivery strategies

- [ ] Client-side rendering, server-side rendering, and static generation
- [ ] Streaming, hydration, and selective interactivity
- [ ] Routing, code splitting, and lazy loading
- [ ] Asset delivery, SEO, and metadata

### Accessibility and inclusive design

- [ ] Semantic structure, accessible names, and ARIA
- [ ] Keyboard navigation and focus management
- [ ] Screen readers and dynamic announcements
- [ ] Contrast, zoom, and reflow
- [ ] Accessible forms, errors, and dialogs
- [ ] Automated checks and manual accessibility testing

### Interaction and usability

- [ ] Visual hierarchy, navigation, and discoverability
- [ ] Loading, empty, error, and success states
- [ ] Form design, validation, and feedback
- [ ] Undo, recovery, and touch interactions
- [ ] Internationalization, localization, and right-to-left layouts

### Design systems

- [ ] Tokens, component APIs, variants, and interaction patterns
- [ ] Documentation and accessibility standards
- [ ] Consistency, versioning, and adoption
- [ ] Governance and collaboration with designers

### Frontend system design

- [ ] Large application boundaries and multi-tenant interfaces
- [ ] Complex workflows and data-heavy tables
- [ ] Virtualization, search, and autocomplete
- [ ] Collaborative interfaces and conflict resolution
- [ ] Offline behavior, service workers, and synchronization
- [ ] Micro-frontends and their tradeoffs

### Security and privacy in the browser

- [ ] XSS, CSRF, content security policies, and CORS
- [ ] Cookies, sessions, and token storage tradeoffs
- [ ] Untrusted HTML, third-party scripts, and iframe isolation
- [ ] Sensitive-data exposure, consent, and analytics

### Testing and quality

- [ ] Unit, component, integration, and end-to-end tests
- [ ] Testing user behavior and asynchronous interactions
- [ ] Network mocking and failure simulation
- [ ] Accessibility and visual regression testing
- [ ] Cross-browser testing, flaky tests, and testability

### Production performance and reliability

- [ ] User-centric performance metrics and performance budgets
- [ ] Bundle analysis, image optimization, and font optimization
- [ ] Caching and client-side error reporting
- [ ] Source maps and safe production access
- [ ] Real-user monitoring and synthetic checks
- [ ] Graceful degradation and release monitoring

### Tooling and engineering workflow

- [ ] Package and dependency management
- [ ] Bundlers, transpilation, linting, and formatting
- [ ] Development servers and environment configuration
- [ ] CI/CD, preview environments, and browser compatibility

### Frontend technical leadership

- [ ] Architecture decisions and framework evaluation
- [ ] Migration planning and shared-library adoption
- [ ] Performance and accessibility ownership
- [ ] Design–engineering collaboration
- [ ] Balancing consistency with team autonomy

## Practical exercises

- Build an accessible autocomplete with keyboard navigation and cancellation of stale requests.
- Diagnose a slow, data-heavy page with browser profiling. Measure the effect of your changes.
- Design a multi-step form that preserves progress and handles partial failure.
- Compare rendering strategies for a content site, dashboard, and collaborative editor.
- Plan a gradual migration of a large frontend, including compatibility, rollout, and rollback.

## Self-assessment

- **Conceptual understanding:** Explain how a user interaction becomes a rendered update, including asynchronous work and network boundaries.
- **Hands-on ability:** Build and test an accessible interface; diagnose a rendering or data race problem using evidence.
- **Experience evidence:** Describe decisions you made about usability, architecture, accessibility, or performance, with outcomes and limitations. If you lack production experience, identify what a practice project demonstrates and what remains untested.

## Related tracks

- [Programming language fluency](/technical-foundations/programming-language-fluency/)
- [Networking and web foundations](/technical-foundations/networking-and-web-foundations/)
- [High-level system design](/designing-and-operating-systems/high-level-system-design/)
- [Security, privacy, and trust](/designing-and-operating-systems/security-privacy-and-trust/)
- [Performance and efficiency](/designing-and-operating-systems/performance-and-efficiency/)
- [Delivery, testing, and platform engineering](/designing-and-operating-systems/delivery-testing-and-platform/)

Use those tracks for shared foundations and this one for their application in the browser.
