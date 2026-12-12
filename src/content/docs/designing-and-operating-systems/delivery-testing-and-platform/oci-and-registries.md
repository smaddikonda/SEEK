---
title: "OCI image/runtime concepts and container registries"
description: "A field guide to OCI image/runtime concepts and container registries."
sidebar:
  order: 5
---

## Definition

Open Container Initiative specifications describe interoperable image, runtime, and distribution interfaces. Image format, process execution, and artifact distribution are separate responsibilities. Compatible tooling can use common artifacts without implying identical runtime, security, or operating behavior.

Registries store and distribute manifests, configuration, and layers. Authentication, authorization, digest verification, retention, mirrors, and availability become delivery dependencies. Tags are convenient names, while content identity supports verification and reproducible promotion. Signatures and attestations need a policy that checks the expected origin or builder rather than merely accepting that some signature exists.

## Why it matters

Packaging standards reduce coupling while registry policy determines whether artifacts can be trusted and retrieved.

## What to know

- [ ] OCI image/runtime/distribution scopes and runtime interoperability
- [ ] Manifests, indexes, layers, configuration, content digests, and platforms
- [ ] Registry authentication, namespaces, access, retention, mirrors, and availability
- [ ] Signature/provenance verification, trusted identities, and admission policy
- [ ] Artifact promotion, pull failures, caching, compatibility, and recovery

## Depth and priority

**Depth:** Apply. **Priority:** Role-dependent. **Prerequisites:** Images, tags, digests; supply-chain basics.

Explain the purpose and tradeoffs broadly; take this to the stated depth when you build or operate the relevant platform capability.

## Learn

- **Primary:** [Open Container Initiative: Specifications](https://opencontainers.org/) — Compare image, runtime, and distribution responsibilities through linked specifications. <a class="resource-details" href="/start-here/resource-catalog/#dpe-oci" aria-label="Resource details for Open Container Initiative: Specifications">Resource details</a>
- **Complementary:** [CNCF Distribution: Documentation](https://distribution.github.io/distribution/) — Study registry operation and distribution interfaces; authentication, retention, availability, and promotion need explicit policy. <a class="resource-details" href="/start-here/resource-catalog/#dpe-registry" aria-label="Resource details for CNCF Distribution: Documentation">Resource details</a>

## Practice

- Trace an image pull from reference resolution through manifest and layer retrieval.
- Design registry access for builders, deployers, and runtime nodes with least privilege.
- Verify a promoted artifact's digest and expected provenance, then plan behavior when the registry is unavailable.

## Readiness check

Separate artifact, runtime, and distribution contracts and defend trusted promotion plus registry recovery.

## Related topics

[Image layers, caching, multi-stage builds, tags, and digests](/designing-and-operating-systems/delivery-testing-and-platform/image-layers-and-digests/) · [Rootless execution and container supply-chain controls](/designing-and-operating-systems/delivery-testing-and-platform/container-supply-chain/) · [CI/CD and infrastructure as code](/designing-and-operating-systems/delivery-testing-and-platform/ci-cd-and-iac/)

[Back to Delivery, testing, and platform engineering](/designing-and-operating-systems/delivery-testing-and-platform/)

_Resources reviewed: December 12, 2026._
