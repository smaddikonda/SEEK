---
title: "Offline-first apps, synchronization, and conflicts"
description: "Intermittent network access must not silently lose user actions or present stale data as current."
sidebar:
  order: 7
---

## What it is

Make local data observable and use a durable outbox for pending mutations when offline work is required. Synchronize with retries and idempotency; track versions, conflict policy and acknowledgement. Separate user-visible freshness from local edit state.

## Why it matters

Intermittent network access must not silently lose user actions or present stale data as current.

## What to know

- [ ] Local source of truth and stale content
- [ ] Durable pending operations and idempotency
- [ ] Pull, push and incremental synchronization
- [ ] Conflict resolution, versions and deletion markers
- [ ] Retry, reconciliation and user-visible pending state

## Depth and priority

**Depth:** Defend. **Priority:** Core for this track. **Prerequisites:** Local storage, APIs and consistency.

## Learn

Start with the highlighted pick, then use the other resources to close specific gaps in **What to know**. You do not need to finish them all.

- **Start with this · Read · guide:** [Build an offline-first app](https://developer.android.com/topic/architecture/data-layer/offline-first) — Local source of truth and sync.
- **Read · article or guide:** [Data layer](https://developer.android.com/topic/architecture/data-layer) — Repositories and data sources.
- **Read · article or guide:** [Room persistence](https://developer.android.com/training/data-storage/room) — Relational local storage.
- **Read · article or guide:** [Persistent work](https://developer.android.com/develop/background-work/background-tasks/persistent) — Durable work and constraints.
- **Read · article or guide:** [Monitor connectivity status](https://developer.android.com/training/monitoring-device-state/connectivity-status-type) — Changing network availability.
- **Read · article or guide:** [HTTP caching](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Caching) — Freshness and validation.
- **Watch · YouTube:** [Offline-first Android](https://www.youtube.com/watch?v=vpJIH1vSv0g) — Offline-first architecture.
- **Watch · YouTube:** [Offline-first apps](https://www.youtube.com/watch?v=jaZ2gLMGUsM) — Local data and reconciliation.

## Practice

- Edit the same record on two disconnected devices and choose a merge rule.
- Simulate a lost acknowledgement after the server commits.
- Design a pending, synced and failed indicator.

## Readiness check

Explain recovery from two offline edits and duplicate delivery without silently discarding data.

## Related topics

- [Local persistence and schema migrations](/specialization-paths/mobile-application-engineering/local-persistence-and-migrations/)
- [Mobile networking and API resilience](/specialization-paths/mobile-application-engineering/mobile-networking/)
- [Background execution and reliable work scheduling](/specialization-paths/mobile-application-engineering/background-execution/)

[Back to Mobile application engineering](/specialization-paths/mobile-application-engineering/)
