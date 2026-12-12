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

Start with an explanation or demo, then use the focused guides to close gaps in **What to know**. These are alternatives and complements; you do not need to finish every resource. Videos drawn from longer courses are for the indicated section, not the entire course.

- **Guide:** [Docker: Writing a Dockerfile](https://docs.docker.com/get-started/docker-concepts/building-images/writing-a-dockerfile/) — Build a small image before reading the full reference.
- **Guide:** [Docker: Build context](https://docs.docker.com/build/concepts/context/) — Local inputs, COPY scope, and ignore rules.
- **Guide:** [Docker: What is an image?](https://docs.docker.com/get-started/docker-concepts/the-basics/what-is-an-image/) — Immutable image versus running process.
- **Guide:** [Docker: Publishing and exposing ports](https://docs.docker.com/engine/network/port-publishing/) — Bind addresses and host/container port boundaries.
- **Guide:** [Docker: Build, tag, and publish an image](https://docs.docker.com/get-started/docker-concepts/building-images/build-tag-and-publish-an-image/) — Artifact names, publication, and registry workflow.
- **Guide:** [Docker: Compose quickstart](https://docs.docker.com/compose/gettingstarted/) — Build a small multi-service development environment.
- **YouTube video:** [TechWorld with Nana: Docker tutorial](https://www.youtube.com/watch?v=3c-iBn73dDE&t=6122s) — Watch 1:42:02–2:04:36: build a Dockerfile and image; use current build-secret practices.
- **YouTube video:** [TechWorld with Nana: Kubernetes tutorial](https://www.youtube.com/watch?v=X48VuDVv0do&t=320s) — Watch 5:20–22:29: Pod, Service, configuration, and workload components as a visual foundation for this topic.
- **Further reading:** [Docker: Build overview](https://docs.docker.com/build/concepts/overview/) — Study Dockerfile, context, builder, and artifact responsibilities; follow linked context and Dockerfile references. <a class="resource-details" href="/start-here/resource-catalog/#dpe-docker-build" aria-label="Resource details for Docker: Build overview">Resource details</a>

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

