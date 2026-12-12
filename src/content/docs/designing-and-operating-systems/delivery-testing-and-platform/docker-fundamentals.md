---
title: "Docker images, containers, Dockerfiles, and build contexts"
description: "A field guide to Docker images, containers, Dockerfiles, and build contexts."
sidebar:
  order: 3
---

## Definition

Docker tooling builds images and runs containers from them. A Dockerfile describes build steps; the build context provides files available to those steps. An image is a reusable artifact, while a container adds runtime state, configuration, and a writable layer.

Build and runtime concerns should be separated. Context selection and ignore rules affect speed and accidental inclusion of secrets. Copy order, dependency resolution, entrypoint behavior, user identity, and published ports influence both security and operation. Learn the lifecycle of build, inspect, run, stop, and remove with a small service before adding orchestration.

## Why it matters

Basic artifact and process literacy makes container failures much easier to diagnose.

## What to know

- [ ] Image/container/build context/Dockerfile and registry roles
- [ ] Build instructions, context paths, ignore rules, COPY, and dependency installation
- [ ] Entrypoint/command, runtime arguments, environment, users, and ports
- [ ] Inspect, logs, exec, stop, exit status, removal, and writable state
- [ ] Build versus runtime secrets and configuration; version/platform specificity

## Depth and priority

**Depth:** Implement. **Priority:** Core for this track. **Prerequisites:** Containers versus VMs; a small application.

## Learn

- **Primary:** [Docker: Build overview](https://docs.docker.com/build/concepts/overview/) — Study Dockerfile, context, builder, and artifact responsibilities; follow linked context and Dockerfile references. <a class="resource-details" href="/start-here/resource-catalog/#dpe-docker-build" aria-label="Resource details for Docker: Build overview">Resource details</a>
- **Complementary:** [TechWorld with Nana: Docker Tutorial for Beginners](https://www.youtube.com/watch?v=3c-iBn73dDE) — Select image, container, build, networking, and storage chapters; this older course requires current documentation for commands and security defaults. <a class="resource-details" href="/start-here/resource-catalog/#dpe-docker-video" aria-label="Resource details for TechWorld with Nana: Docker Tutorial for Beginners">Resource details</a>

## Practice

- Containerize a small HTTP service with a minimal build context and an explicit runtime command.
- Inspect image metadata and a running container, then explain which configuration is baked in and which is supplied at startup.
- Exclude unnecessary files and secrets from the context and verify the built artifact does not contain them.

## Readiness check

Build and run an inspectable service image with deliberate context, configuration, identity, and lifecycle choices.

## Related topics

[Image layers, caching, multi-stage builds, tags, and digests](/designing-and-operating-systems/delivery-testing-and-platform/image-layers-and-digests/) · [Container networking, ports, volumes, and persistent data](/designing-and-operating-systems/delivery-testing-and-platform/container-networking-and-storage/) · [Resource limits, signals, and graceful shutdown](/designing-and-operating-systems/delivery-testing-and-platform/container-lifecycle/)

[Back to Delivery, testing, and platform engineering](/designing-and-operating-systems/delivery-testing-and-platform/)

_Resources reviewed: December 12, 2026._
