---
title: "Navigation, deep links, and app routing"
description: "External links can enter an app at unexpected destinations; routing must restore context without bypassing security."
sidebar:
  order: 5
---

## What it is

Represent navigation as a route plus validated parameters. Treat external links as untrusted input, verify domain associations for web links, check authorization at the destination, and construct a sensible back stack. Preserve pending destinations across sign-in without creating open redirects.

## Why it matters

External links can enter an app at unexpected destinations; routing must restore context without bypassing security.

## What to know

- [ ] Stack navigation, tabs and modal flows
- [ ] Verified links versus custom schemes
- [ ] Parameter validation and destination authorization
- [ ] Cold start, sign-in and back-stack reconstruction
- [ ] Routing state restoration and link testing

## Depth and priority

**Depth:** Implement. **Priority:** Core for this track. **Prerequisites:** UI state and HTTP URLs.

## Learn

Start with the highlighted pick, then use the other resources to close specific gaps in **What to know**. You do not need to finish them all.

- **Start with this · Read · guide:** [Create a deep link](https://developer.android.com/guide/navigation/design/deep-link) — Route matching and back stack.
- **Read · article or guide:** [Android App Links](https://developer.android.com/training/app-links) — Verified web links.
- **Read · article or guide:** [Supporting associated domains](https://developer.apple.com/documentation/xcode/supporting-associated-domains) — Domain association.
- **Read · article or guide:** [Universal links](https://developer.apple.com/documentation/xcode/allowing-apps-and-websites-to-link-to-your-content) — Web-to-app routing.
- **Read · article or guide:** [SwiftUI NavigationStack](https://developer.apple.com/documentation/swiftui/navigationstack) — Stateful navigation.
- **Read · article or guide:** [MASVS platform control](https://mas.owasp.org/MASVS/controls/MASVS-PLATFORM-1/) — IPC and exported interfaces.
- **Watch · YouTube:** [Deep links on Android](https://www.youtube.com/watch?v=XJgPIeolJu8) — Link destinations.
- **Watch · YouTube:** [Android app links](https://www.youtube.com/watch?v=1qFIg-lz4Ys) — Verified links.

## Practice

- Map a product URL to a route and specify bad input handling.
- Test the same link from cold, warm and signed-out states.
- Reject a route containing another user’s private identifier.

## Readiness check

Demonstrate predictable back navigation and safe deep-link handling from a cold start.

## Related topics

- [Mobile identity, sessions, and secure storage](/specialization-paths/mobile-application-engineering/identity-and-secure-storage/)
- [App lifecycle, process death, and state restoration](/specialization-paths/mobile-application-engineering/app-lifecycle-and-process-death/)
- [Mobile testing, device matrices, and automation](/specialization-paths/mobile-application-engineering/mobile-testing/)

[Back to Mobile application engineering](/specialization-paths/mobile-application-engineering/)
