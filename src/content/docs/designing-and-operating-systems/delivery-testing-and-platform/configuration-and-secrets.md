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

- **Primary:** [Kubernetes: ConfigMaps](https://kubernetes.io/docs/concepts/configuration/configmap/) — Study configuration delivery and update behavior; environment and mounted data do not refresh identically. <a class="resource-details" href="/start-here/resource-catalog/#dpe-k8s-config" aria-label="Resource details for Kubernetes: ConfigMaps">Resource details</a>
- **Complementary:** [Kubernetes: Secrets](https://kubernetes.io/docs/concepts/configuration/secret/) — Study delivery, access, and protection; encoding is not encryption and effective protection depends on cluster configuration. <a class="resource-details" href="/start-here/resource-catalog/#dpe-k8s-secrets" aria-label="Resource details for Kubernetes: Secrets">Resource details</a>
- **Complementary:** [Google SRE Workbook: Configuration Design and Best Practices](https://sre.google/workbook/configuration-design/) — Study configuration interfaces, validation, change safety, and ownership; treat configuration as a release surface. <a class="resource-details" href="/start-here/resource-catalog/#dpe-config-design" aria-label="Resource details for Google SRE Workbook: Configuration Design and Best Practices">Resource details</a>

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
