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

Start with an explanation or demo, then use the focused guides to close gaps in **What to know**. These are alternatives and complements; you do not need to finish every resource. Videos drawn from longer courses are for the indicated section, not the entire course.

- **Guide:** [Docker: Understanding image layers](https://docs.docker.com/get-started/docker-concepts/building-images/understanding-image-layers/) — Visual introduction to layered filesystems.
- **Guide:** [Docker: Build cache](https://docs.docker.com/get-started/docker-concepts/building-images/using-the-build-cache/) — Observe cache reuse and invalidation.
- **Guide:** [Docker: Multi-stage builds](https://docs.docker.com/build/building/multi-stage/) — Separate build tools from runtime contents.
- **Guide:** [Docker: Build secrets](https://docs.docker.com/build/building/secrets/) — Secret mounts rather than ARG or copied secret files.
- **Guide:** [Docker: Image digests](https://docs.docker.com/dhi/core-concepts/digests/) — Content-addressed identity versus mutable names.
- **Guide:** [Docker: Build attestations](https://docs.docker.com/build/metadata/attestations/) — Provenance and SBOM attachment to artifacts.
- **YouTube video:** [TechWorld with Nana: Docker tutorial](https://www.youtube.com/watch?v=3c-iBn73dDE&t=6122s) — Watch 1:42:02–2:04:36: build a Dockerfile and image; use current build-secret practices.
- **Guide:** [Docker: Build, tag, and publish an image](https://docs.docker.com/get-started/docker-concepts/building-images/build-tag-and-publish-an-image/) — Artifact names, publication, and registry workflow.
- **YouTube video:** [Liz Rice: Containers from scratch](https://www.youtube.com/watch?v=8fi7uSYlOdc) — A live coding explanation of kernel isolation; prerequisites: basic Go and Linux.
- **Further reading:** [Docker: Build cache](https://docs.docker.com/build/cache/) — Study cache reuse, invalidation, ordering, and mounts; cache hits do not prove dependency freshness or trust. <a class="resource-details" href="/start-here/resource-catalog/#dpe-docker-cache" aria-label="Resource details for Docker: Build cache">Resource details</a>
- **Further reading:** [OCI: Image Format Specification](https://github.com/opencontainers/image-spec) — Select image configuration, manifests, indexes, and layers; a format specification is not a full runtime or trust policy. <a class="resource-details" href="/start-here/resource-catalog/#dpe-oci-image" aria-label="Resource details for OCI: Image Format Specification">Resource details</a>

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

