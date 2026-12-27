---
title: "Push notifications and device messaging"
description: "Notifications are asynchronous hints, not a guaranteed transport or authoritative record."
sidebar:
  order: 10
---

## What it is

A provider sends messages to platform push services using registered device tokens. Tokens rotate, permissions change, and delivery may be delayed or dropped. Fetch authoritative data when needed, deduplicate events, scope subscriptions and avoid putting sensitive data in visible payloads.

## Why it matters

Notifications are asynchronous hints, not a guaranteed transport or authoritative record.

## What to know

- [ ] Registration, token rotation and account association
- [ ] Permission, channels and delivery policies
- [ ] Visible versus background notification semantics
- [ ] TTL, collapse, duplicates and unreliable delivery
- [ ] Privacy-aware payloads and safe route handling

## Depth and priority

**Depth:** Apply. **Priority:** Core for this track. **Prerequisites:** HTTP, app lifecycle and background work.

## Learn

Start with the highlighted pick, then use the other resources to close specific gaps in **What to know**. You do not need to finish them all.

- **Start with this · Read · guide:** [Notifications overview](https://developer.android.com/develop/ui/views/notifications) — Channels and presentation.
- **Read · article or guide:** [Notification runtime permission](https://developer.android.com/develop/ui/views/notifications/notification-permission) — User permission.
- **Read · article or guide:** [Message lifespan](https://firebase.google.com/docs/cloud-messaging/customize-messages/setting-message-lifespan) — Lifespan, delays and collapse.
- **Read · article or guide:** [Registering your app with APNs](https://developer.apple.com/documentation/usernotifications/registering-your-app-with-apns) — Token registration.
- **Read · article or guide:** [Sending notification requests](https://developer.apple.com/documentation/usernotifications/sending-notification-requests-to-apns) — Provider delivery contract.
- **Read · article or guide:** [Notification design](https://developer.apple.com/design/human-interface-guidelines/notifications) — Useful, respectful notifications.
- **Watch · YouTube:** [Apple push notifications](https://www.youtube.com/watch?v=gFyaOUvML7w) — Notification delivery.
- **Watch · YouTube:** [Firebase Cloud Messaging](https://www.youtube.com/watch?v=m8vUFO5mFIM) — Mobile messaging setup.

## Practice

- Design token registration across logout and reinstall.
- Simulate late and duplicate messages.
- Route a notification to an authorized destination after sign-in.

## Readiness check

Explain why push cannot be the only mechanism that keeps app state correct.

## Related topics

- [Navigation, deep links, and app routing](/specialization-paths/mobile-application-engineering/navigation-and-deep-links/)
- [Permissions, consent, and mobile privacy](/specialization-paths/mobile-application-engineering/permissions-and-privacy/)
- [Offline-first apps, synchronization, and conflicts](/specialization-paths/mobile-application-engineering/offline-first-and-sync/)

[Back to Mobile application engineering](/specialization-paths/mobile-application-engineering/)
