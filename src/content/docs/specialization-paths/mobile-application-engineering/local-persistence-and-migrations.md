---
title: "Local persistence and schema migrations"
description: "Mobile data must survive restart, limited storage and app upgrades without losing drafts or exposing sensitive information."
sidebar:
  order: 6
---

## What it is

Choose storage by access pattern: settings, files, relational data or secure credentials. Distinguish cache from source-of-truth data, use transactions for invariants, version schemas with forward migrations, and define behavior for low space, corruption and logout.

## Why it matters

Mobile data must survive restart, limited storage and app upgrades without losing drafts or exposing sensitive information.

## What to know

- [ ] Cache, durable records, files and preferences
- [ ] Atomic writes, transactions and indexing
- [ ] Versioned schema migrations and upgrade tests
- [ ] Storage quotas, eviction and backup choices
- [ ] Sensitive data separation and account cleanup

## Depth and priority

**Depth:** Implement. **Priority:** Core for this track. **Prerequisites:** Data modeling and app lifecycle.

## Learn

Start with the highlighted pick, then use the other resources to close specific gaps in **What to know**. You do not need to finish them all.

- **Start with this · Read · guide:** [Room persistence](https://developer.android.com/training/data-storage/room) — Relational local storage.
- **Read · article or guide:** [Room database migrations](https://developer.android.com/training/data-storage/room/migrating-db-versions) — Versioned schema changes.
- **Read · article or guide:** [DataStore](https://developer.android.com/topic/libraries/architecture/datastore) — Small persistent settings.
- **Read · article or guide:** [Preserving model data across launches](https://developer.apple.com/documentation/swiftdata/preserving-your-apps-model-data-across-launches) — Persistence lifecycle.
- **Read · article or guide:** [Data and file storage overview](https://developer.android.com/training/data-storage) — Storage categories and access.
- **Read · article or guide:** [MASVS storage control](https://mas.owasp.org/MASVS/controls/MASVS-STORAGE-1/) — Sensitive data at rest.
- **Watch · YouTube:** [Room database](https://www.youtube.com/watch?v=0nUomLghk3s) — Local persistence.
- **Watch · YouTube:** [SwiftData](https://www.youtube.com/watch?v=q2ZcfYApexQ) — Persistent model data.

## Practice

- Migrate a local schema while preserving existing drafts.
- Simulate low disk space and design an error recovery path.
- Classify stored fields by durability and privacy requirements.

## Readiness check

Explain how to upgrade while retaining user data and test migration from a real prior schema.

## Related topics

- [Offline-first apps, synchronization, and conflicts](/specialization-paths/mobile-application-engineering/offline-first-and-sync/)
- [Mobile identity, sessions, and secure storage](/specialization-paths/mobile-application-engineering/identity-and-secure-storage/)
- [Transactions](/technical-foundations/databases-and-storage/transactions/)

[Back to Mobile application engineering](/specialization-paths/mobile-application-engineering/)
