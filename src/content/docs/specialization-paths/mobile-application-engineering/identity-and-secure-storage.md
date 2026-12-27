---
title: "Mobile identity, sessions, and secure storage"
description: "Embedding credentials in an app or saving tokens in ordinary preferences can compromise users and backend services."
sidebar:
  order: 14
---

## What it is

Native OAuth clients are public clients: use system-browser authorization with PKCE and validated redirect handling, not embedded secrets. Store credentials using protected platform facilities, scope and rotate sessions, distinguish device unlock from server authentication, and define logout and recovery.

## Why it matters

Embedding credentials in an app or saving tokens in ordinary preferences can compromise users and backend services.

## What to know

- [ ] Public OAuth clients, external browser and PKCE
- [ ] Session expiry, refresh and token rotation
- [ ] Keychain, Keystore and hardware-backed key properties
- [ ] Biometric local authentication versus server identity
- [ ] Logout, account switching and revocation

## Depth and priority

**Depth:** Implement. **Priority:** Core for this track. **Prerequisites:** Authentication, authorization and cryptography basics.

## Learn

Start with the highlighted pick, then use the other resources to close specific gaps in **What to know**. You do not need to finish them all.

- **Start with this · Read · guide:** [OAuth 2.0 for native apps](https://www.rfc-editor.org/rfc/rfc8252.html) — External agents and PKCE.
- **Read · article or guide:** [Android Keystore](https://developer.android.com/privacy-and-security/keystore) — Protected key material.
- **Read · article or guide:** [Keychain services](https://developer.apple.com/documentation/security/keychain-services) — Secure credential storage.
- **Read · article or guide:** [Protect keys with Secure Enclave](https://developer.apple.com/documentation/security/protecting-keys-with-the-secure-enclave) — Hardware-bound keys.
- **Read · article or guide:** [Local Authentication](https://developer.apple.com/documentation/localauthentication) — Biometric and passcode policies.
- **Read · article or guide:** [Android Credential Manager](https://developer.android.com/identity/sign-in/credential-manager) — Credential mediation.
- **Watch · YouTube:** [Aaron Parecki: Introduction to OAuth and OpenID Connect](https://www.youtube.com/watch?v=Udrrz00PD3k) — Follow the authorization code flow with PKCE.
- **Watch · YouTube:** [OWASP Mobile security](https://www.youtube.com/watch?v=fuLo64WH3SU) — Focus on insecure storage and authentication.

## Practice

- Design a sign-in flow without a client secret.
- Test simultaneous token refresh and account switching.
- Inventory stored secrets and define logout cleanup.

## Readiness check

Explain how native sign-in, session renewal and key storage protect different trust boundaries.

## Related topics

- [Mobile threat modeling and security assurance](/specialization-paths/mobile-application-engineering/mobile-security-assurance/)
- [Navigation, deep links, and app routing](/specialization-paths/mobile-application-engineering/navigation-and-deep-links/)
- [Threat modeling](/designing-and-operating-systems/security-privacy-and-trust/threat-modeling/)

[Back to Mobile application engineering](/specialization-paths/mobile-application-engineering/)
