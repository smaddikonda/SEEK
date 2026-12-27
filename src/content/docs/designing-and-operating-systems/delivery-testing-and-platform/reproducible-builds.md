---
title: "Reproducible builds and dependency management"
description: "Known inputs and artifact identity make releases diagnosable, verifiable, and repeatable."
sidebar:
  order: 1
---

## What it is

A reproducible build produces the same defined artifact from the same declared inputs. Source, dependencies, toolchain, platform, configuration, and build metadata all contribute. Pinning versions helps, but does not by itself eliminate network variability, mutable inputs, timestamps, or untrusted build steps.

Hermetic builds constrain undeclared dependencies; reproducibility and provenance answer different questions about repeatability and origin. Dependency updates still need ownership, verification, and a safe release path. Promote an identified artifact through environments rather than rebuilding an assumed equivalent one for each stage.

## Why it matters

Known inputs and artifact identity make releases diagnosable, verifiable, and repeatable.

## What to know

- [ ] Declared inputs, toolchain/platform identity, lockfiles, and transitive dependencies
- [ ] Determinism versus hermeticity versus provenance; timestamps and mutable inputs
- [ ] Dependency resolution, checksums, caches, availability, and update ownership
- [ ] Build once/promote, artifact digests, attestations, and trusted builders
- [ ] Rebuild comparison, supply-chain controls, rollback, and environment differences

## Depth and priority

**Depth:** Apply. **Priority:** Core for this track. **Prerequisites:** Build tools; version control; dependency basics.

## Learn

Start with the highlighted pick, then use the other resources to close specific gaps in **What to know**. You do not need to finish them all.
- **Start with this · Guide:** [Reproducible Builds: How to achieve deterministic builds](https://reproducible-builds.org/docs/) — Select timestamps, environment, and build-path guides.
- **Guide:** [Bazel: Hermeticity](https://bazel.build/basics/hermeticity) — Declared inputs and isolated reproducible execution.
- **Project tutorial:** [SLSA: Container provenance with GitHub Actions](https://slsa.dev/blog/2023/02/slsa-github-workflows-container-ga) — Follow the generation and verification flow; use current generator releases for commands.
- **Guide:** [Docker: Build attestations](https://docs.docker.com/build/metadata/attestations/) — Provenance and SBOM attachment to artifacts.
- **Guide:** [Docker: Build secrets](https://docs.docker.com/build/building/secrets/) — Secret mounts rather than ARG or copied secret files.
- **Guide:** [Docker: Build cache](https://docs.docker.com/get-started/docker-concepts/building-images/using-the-build-cache/) — Observe cache reuse and invalidation.
- **Guide:** [Docker: Multi-stage builds](https://docs.docker.com/build/building/multi-stage/) — Separate build tools from runtime contents.
- **YouTube video:** [ByteByteGo: CI/CD in 5 minutes](https://www.youtube.com/watch?v=42UP1fxi2SY) — Short visual introduction to pipeline stages and release flow.
- **YouTube video:** [Holger Levsen: Reproducible Builds, the first eleven years](https://www.youtube.com/watch?v=afJEjSf1m2Q) — A project-level overview of reproducibility, verification, and remaining gaps.
- **Further reading:** [Reproducible Builds: Definitions](https://reproducible-builds.org/docs/definition/) — Study reproducibility and declared inputs; repeatable output is distinct from trusted provenance. <a class="resource-details" href="/start-here/resource-catalog/#dpe-reproducible" aria-label="Resource details for Reproducible Builds: Definitions">Resource details</a>
- **Further reading:** [SLSA: Specification](https://slsa.dev/spec/) — Study provenance, builder trust, and verification policy; an attestation must match an expected origin and threat model. <a class="resource-details" href="/start-here/resource-catalog/#pse-slsa" aria-label="Resource details for SLSA: Specification">Resource details</a>

## Practice

- Rebuild a small application twice from declared inputs and explain any byte differences.
- Replace a mutable dependency or toolchain reference with a reviewed, verifiable input and test an update.
- Promote one artifact through test and staging while recording source, toolchain, dependency, and configuration identities.

## Readiness check

Explain every material build input and demonstrate artifact identity and a controlled dependency-update path.

## Related topics

- [Package managers and dependency resolution](/technical-foundations/developer-tooling-and-workflow/package-managers-and-dependencies/)
- [Build systems and task runners](/technical-foundations/developer-tooling-and-workflow/build-systems-and-task-runners/)
- [Image layers, caching, multi-stage builds, tags, and digests](/designing-and-operating-systems/delivery-testing-and-platform/image-layers-and-digests/)
- [CI/CD and infrastructure as code](/designing-and-operating-systems/delivery-testing-and-platform/ci-cd-and-iac/)
- [Rootless execution and container supply-chain controls](/designing-and-operating-systems/delivery-testing-and-platform/container-supply-chain/)
- [Supply-chain risks](/designing-and-operating-systems/security-privacy-and-trust/dependency-and-supply-chain-risks/)

[Back to Delivery, testing, and platform engineering](/designing-and-operating-systems/delivery-testing-and-platform/)
