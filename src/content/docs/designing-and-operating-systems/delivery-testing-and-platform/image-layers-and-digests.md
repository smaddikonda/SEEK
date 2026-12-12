---
title: "Image layers, caching, multi-stage builds, tags, and digests"
description: "A field guide to Image layers, caching, multi-stage builds, tags, and digests."
sidebar:
  order: 4
---

## Definition

Container images are assembled from content-addressed layers plus configuration and manifest metadata. Build caching can reuse unchanged work, while multi-stage builds separate compilation tools from runtime contents. Cache reuse is an optimization, not evidence that a dependency is current or trusted.

A tag is a reference that may move; a digest identifies particular content. Multi-platform indexes can point to platform-specific manifests, so record the relevant identity and architecture. Removing a secret in a later layer does not erase it from earlier layers. Verify contents, reproducibility, and provenance alongside image size.

## Why it matters

Artifact identity and layer behavior affect release traceability, build speed, and accidental disclosure.

## What to know

- [ ] Layers, manifests/indexes, configuration, tags, digests, and platforms
- [ ] Cache keys/invalidation, instruction order, lockfiles, and remote caches
- [ ] Multi-stage builds, runtime contents, base-image updates, and size
- [ ] Secrets in layers/history versus ephemeral build-secret mechanisms
- [ ] Digest-based promotion, provenance, registry retention, and rollback

## Depth and priority

**Depth:** Implement. **Priority:** Core for this track. **Prerequisites:** Docker builds; reproducible inputs.

## Learn

- **Primary:** [Docker: Build cache](https://docs.docker.com/build/cache/) — Study cache reuse, invalidation, ordering, and mounts; cache hits do not prove dependency freshness or trust. <a class="resource-details" href="/start-here/resource-catalog/#dpe-docker-cache" aria-label="Resource details for Docker: Build cache">Resource details</a>
- **Complementary:** [Docker: Multi-stage builds](https://docs.docker.com/build/building/multi-stage/) — Study build/runtime separation and copying artifacts between stages; verify required runtime libraries and permissions. <a class="resource-details" href="/start-here/resource-catalog/#dpe-docker-multistage" aria-label="Resource details for Docker: Multi-stage builds">Resource details</a>
- **Complementary:** [OCI: Image Format Specification](https://github.com/opencontainers/image-spec) — Select image configuration, manifests, indexes, and layers; a format specification is not a full runtime or trust policy. <a class="resource-details" href="/start-here/resource-catalog/#dpe-oci-image" aria-label="Resource details for OCI: Image Format Specification">Resource details</a>

## Practice

- Compare cache behavior after changing application code versus a dependency lockfile.
- Build a multi-stage image and inspect runtime tools, libraries, size, and compatibility.
- Publish two contents under one tag and show why promotion and rollback should record immutable artifact identity.

## Readiness check

Produce a small, traceable image and explain cache invalidation, platform identity, and why deleted layer content may remain exposed.

## Related topics

[Reproducible builds and dependency management](/designing-and-operating-systems/delivery-testing-and-platform/reproducible-builds/) · [OCI image/runtime concepts and container registries](/designing-and-operating-systems/delivery-testing-and-platform/oci-and-registries/) · [Rootless execution and container supply-chain controls](/designing-and-operating-systems/delivery-testing-and-platform/container-supply-chain/)

[Back to Delivery, testing, and platform engineering](/designing-and-operating-systems/delivery-testing-and-platform/)

_Resources reviewed: December 12, 2026._
