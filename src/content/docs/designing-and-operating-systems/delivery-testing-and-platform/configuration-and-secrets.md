---
title: "Configuration, ConfigMaps, Secrets, and access controls"
description: "A field guide to Configuration, ConfigMaps, Secrets, and access controls."
sidebar:
  order: 19
---

## Definition

Configuration supplies environment-specific behavior without rebuilding the application artifact. Kubernetes ConfigMaps and Secrets expose different intended data classes, but a Secret object is not automatically encrypted simply because values are encoded. Protection depends on storage encryption, access policy, delivery path, and runtime use.

Changes may propagate differently through environment variables, mounted files, controllers, or application caches. Validation, versioning, safe defaults, rollout coordination, and rollback matter for all configuration. Keep secrets out of source and diagnostic output, prefer scoped identities, and verify rotation and revocation across old and new consumers.

## Why it matters

Configuration is a production change surface and an authority boundary, not merely a collection of startup values.

## What to know

- [ ] ConfigMaps/Secrets, encoding versus encryption, and identity/RBAC access
- [ ] Environment versus mounted updates, propagation, application reload, and versioning
- [ ] Validation, schema/defaults, sensitive values, and controlled rollout
- [ ] External secret systems, workload identity, rotation, revocation, and audit
- [ ] Least privilege, diagnostics/redaction, failure policy, and recovery

## Depth and priority

**Depth:** Implement. **Priority:** Core for this track. **Prerequisites:** Configuration; secrets; Kubernetes basics for concrete examples.

## Learn

Start with an explanation or demo, then use the focused guides to close gaps in **What to know**. These are alternatives and complements; you do not need to finish every resource. Videos drawn from longer courses are for the indicated section, not the entire course.

- **Guide:** [Kubernetes: ConfigMaps](https://kubernetes.io/docs/concepts/configuration/configmap/) — Compare environment variables and mounted-file refresh.
- **Guide:** [Kubernetes: Secrets](https://kubernetes.io/docs/concepts/configuration/secret/) — Delivery and access; base64 is not encryption.
- **Guide:** [Kubernetes: Good practices for Secrets](https://kubernetes.io/docs/concepts/security/secrets-good-practices/) — Least privilege, encryption, and secret exposure.
- **Guide:** [OWASP: Secrets Management Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html) — Rotation, lifecycle, logging, and exposure handling.
- **Open book chapter:** [Google SRE: Configuration Design](https://sre.google/workbook/configuration-design/) — Validation, interfaces, and change safety.
- **YouTube video:** [TechWorld with Nana: Kubernetes tutorial](https://www.youtube.com/watch?v=X48VuDVv0do&t=320s) — Watch 5:20–22:29: Pod, Service, configuration, and workload components as a visual foundation for this topic.
- **Guide:** [Docker: Build secrets](https://docs.docker.com/build/building/secrets/) — Secret mounts rather than ARG or copied secret files.
- **Guide:** [Istio: Security](https://istio.io/latest/docs/concepts/security/) — Identity, mTLS, and authorization boundaries.
- **YouTube video:** [TechWorld with Nana: Istio setup tutorial](https://www.youtube.com/watch?v=voAyroDb6xk) — Follow the demo selectively to see mesh components and request paths; check current installation instructions.

## Practice

- Deliver nonsensitive and sensitive configuration separately and verify effective access from runtime and support identities.
- Rotate a credential while old replicas run and prove adoption before revocation.
- Roll out an invalid configuration in a disposable environment and detect, contain, and recover it without relying on a code change.

## Readiness check

Explain configuration identity, propagation, access, validation, and recovery, including what a Secret object does not guarantee.

## Related topics

[Feature flags, deployment strategies, and compatibility](/designing-and-operating-systems/delivery-testing-and-platform/feature-flags-and-deployments/) · [Namespaces, RBAC, and workload isolation](/designing-and-operating-systems/delivery-testing-and-platform/workload-isolation/) · [Rootless execution and container supply-chain controls](/designing-and-operating-systems/delivery-testing-and-platform/container-supply-chain/) · [Secrets management](/designing-and-operating-systems/security-privacy-and-trust/secrets/)

[Back to Delivery, testing, and platform engineering](/designing-and-operating-systems/delivery-testing-and-platform/)

_Resources reviewed: December 12, 2026._

