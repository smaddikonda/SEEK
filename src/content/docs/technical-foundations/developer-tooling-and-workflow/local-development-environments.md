---
title: "Local development environments and debugging tools"
description: "Make a project runnable by teammates and diagnose failures with evidence."
sidebar:
  order: 13
---

## What it is

A development environment includes toolchain versions, dependencies, configuration, backing services, editor integration, and debugging facilities. Repeatable local setup reduces onboarding and hard-to-reproduce failures. Containers and managed development environments can isolate dependencies, but cannot reproduce every production constraint.

Debugging tools help observe execution: inspect logs, breakpoints, stack traces, and process state. Start with a minimal reproduction and choose the tool that tests a concrete hypothesis.

## Why it matters

Make a project runnable by teammates and diagnose failures with evidence.

## What to know

- [ ] Versioned setup, prerequisites, and one-command startup
- [ ] Local services, containers, mocks, and dev/prod parity
- [ ] Editor or IDE tooling, linters, formatters, and language servers
- [ ] Breakpoints, stack traces, logs, and minimal reproductions
- [ ] Sample data, cleanup, resource limits, and safe credentials

## Depth and priority

**Depth:** Implement. **Priority:** Core for this track. **Prerequisites:** Command-line; dependencies; configuration.

## Learn

Start with the highlighted pick, then use the other resources to close specific gaps in **What to know**. You do not need to finish them all.

- **Start with this · Read · guide:** [Development Containers: Overview](https://containers.dev/overview) — Compare versioned toolchains and machine-specific configuration.
- **Watch · YouTube:** [MIT Missing Semester: Development Environment and Tools](https://www.youtube.com/watch?v=QnM1nVzrkx8) — Select editor, tooling, and development workflow examples.
- **Watch · YouTube:** [MIT Missing Semester: Debugging and Profiling](https://www.youtube.com/watch?v=l812pUnKxME) — Select debugger and inspection examples; use the accompanying exercises.
- **Practice · tutorial:** [Docker Compose: Quickstart](https://docs.docker.com/compose/gettingstarted/) — Run a local multi-service stack and tear it down safely.
- **Read · guide:** [The Twelve-Factor App: Dev/prod parity](https://12factor.net/dev-prod-parity) — Minimize differences in backing services and tooling.
- **Read · guide:** [Python Packaging User Guide: Installing packages](https://packaging.python.org/en/latest/tutorials/installing-packages/) — Work through virtual environments and dependency installation.
- **Read · guide:** [MIT Missing Semester: Debugging and Profiling](https://missing.csail.mit.edu/2020/debugging-profiling/) — Practice debugging a minimal failure rather than guessing.
- **Read · guide:** [Stack Overflow: Minimal, reproducible example](https://stackoverflow.com/help/minimal-reproducible-example) — Reduce a bug while preserving the failure.

## Practice

- Write setup instructions and a one-command start for a sample project; have another environment follow them.
- Introduce a small initialization fault and use a breakpoint or logged state to isolate it; record reproduction steps.

## Readiness check

Demonstrate repeatable setup and explain how to isolate a machine-specific failure without sharing secrets.

## Related topics

- [Environment variables and application configuration](/technical-foundations/developer-tooling-and-workflow/environment-configuration/)
- [Build systems and task runners](/technical-foundations/developer-tooling-and-workflow/build-systems-and-task-runners/)
- [Debugging](/technical-foundations/cs-and-runtime-fundamentals/debugging/)

[Back to Developer tooling and engineering workflow](/technical-foundations/developer-tooling-and-workflow/)
