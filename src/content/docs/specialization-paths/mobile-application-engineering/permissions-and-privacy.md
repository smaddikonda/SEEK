---
title: "Permissions, consent, and mobile privacy"
description: "Device data can be especially sensitive; permission grants do not imply that all uses are appropriate."
sidebar:
  order: 12
---

## What it is

Request the minimum capability at the moment it is necessary. Design for denial, revocation, limited grants and changes while an app runs. Explain collection and use, avoid collecting raw signals when derived data suffices, restrict retention and audit SDK data collection.

## Why it matters

Device data can be especially sensitive; permission grants do not imply that all uses are appropriate.

## What to know

- [ ] Just-in-time permission requests and denial paths
- [ ] Revocation, limited access and approximate location
- [ ] Data minimization and purpose limitation
- [ ] Third-party SDK collection and disclosures
- [ ] User controls, deletion and safe logging

## Depth and priority

**Depth:** Defend. **Priority:** Core for this track. **Prerequisites:** Privacy and device APIs.

## Learn

Start with the highlighted pick, then use the other resources to close specific gaps in **What to know**. You do not need to finish them all.

- **Start with this · Read · guide:** [Request runtime permissions](https://developer.android.com/training/permissions/requesting) — Just-in-time consent.
- **Read · article or guide:** [Apple privacy guidelines](https://developer.apple.com/design/human-interface-guidelines/privacy) — Explain access and respect consent.
- **Read · article or guide:** [Privacy best practices](https://developer.android.com/privacy-and-security/about) — Permission minimization.
- **Read · article or guide:** [MASVS privacy control](https://mas.owasp.org/MASVS/controls/MASVS-PRIVACY-1/) — Data minimization.
- **Read · article or guide:** [Location access](https://developer.android.com/training/location) — Location and accuracy.
- **Read · article or guide:** [Notification design](https://developer.apple.com/design/human-interface-guidelines/notifications) — Useful, respectful notifications.
- **Watch · YouTube:** [Android privacy](https://www.youtube.com/watch?v=zCAx4WZ98rs) — User privacy and permissions.
- **Watch · YouTube:** [Apple privacy](https://www.youtube.com/watch?v=uYBzcVClCe0) — Privacy-aware platform design.

## Practice

- Specify behavior when location permission is denied or revoked.
- Audit a mock app for needless data collection.
- Replace full photo library access with single-item selection.

## Readiness check

Produce a permission and data inventory with fallback UX and justified retention.

## Related topics

- [Privacy engineering and impact assessment](/designing-and-operating-systems/security-privacy-and-trust/privacy-engineering-and-assessment/)
- [Device APIs, sensors, and on-device inference](/specialization-paths/mobile-application-engineering/on-device-ml-and-device-capabilities/)
- [Mobile threat modeling and security assurance](/specialization-paths/mobile-application-engineering/mobile-security-assurance/)

[Back to Mobile application engineering](/specialization-paths/mobile-application-engineering/)
