---
title: "Practical coding and debugging rounds"
description: "Algorithm fluency alone does not establish repository navigation, diagnosis, or safe implementation."
sidebar:
  order: 5
---

## Definition

Practical rounds assess changing an existing codebase, integrating an API, or diagnosing a defect with runnable evidence.

## Why it matters

Algorithm fluency alone does not establish repository navigation, diagnosis, or safe implementation.

## What to know

- [ ] Reproduce the task and inspect tests, contracts, and environment before editing
- [ ] Narrow hypotheses with logs, a debugger, or a minimal failing test
- [ ] Deliver a small coherent change; test regressions and error paths
- [ ] Explain unfamiliar code, dependency boundaries, and unfinished work

## Depth and priority

**Depth:** Implement. **Priority:** Role-dependent. **Prerequisites:** Basic fluency in the round’s subject; a target role and practice partner.

## Learn

Free readings and videos; optional services may be paid. Choose the stated sections. Reading times vary; allow about 5–20 minutes per guide. Older demonstrations teach methods, not current employer policy.

- **Employer explanation:** [Monzo: Backend engineering interviews](https://monzo.com/blog/demystifying-the-backend-engineering-interview-process) — Read practical exercise and system-design sections.
- **Scoped documentation:** [CoderPad: Interview preparation guide](https://coderpad.io/resources/docs/for-candidates/interview-preparation-guide/) — Rehearse the shared editor and runtime controls.
- **Worked lesson:** [MIT Missing Semester: Debugging and profiling](https://missing.csail.mit.edu/2020/debugging-profiling/) — Read debugging and logging; reproduce one defect.
- **Open book section:** [Git: Debugging with Git](https://git-scm.com/book/en/v2/Git-Tools-Debugging-with-Git) — Use bisect to narrow a reproducible regression.
- **Scoped documentation:** [pytest: Good integration practices](https://docs.pytest.org/en/stable/explanation/goodpractices.html) — Use test discovery and a reproducible project layout.
- **Guide:** [Hello Interview: Low-level design delivery](https://www.hellointerview.com/learn/low-level-design/in-a-hurry/delivery) — Translate requirements into objects and executable behavior.
- **YouTube lecture:** [MIT: Testing, debugging, exceptions, and assertions](https://www.youtube.com/watch?v=9H6muyZjms0) — Choose testing and debugging sections; build a counterexample.
- **YouTube demonstration:** [Greg Law: Give me 15 minutes and I will change your view of GDB](https://www.youtube.com/watch?v=PorfLSr3DDI) — Follow state inspection on a C/C++ defect.

## Practice

- Use a small service with a seeded pagination bug. Reproduce, localize, fix, and add a regression test in 45 minutes.
- Implement one endpoint against a stub dependency; handle timeout and malformed input.
- Give a five-minute handoff explaining the evidence and remaining risks.

## Readiness check

Show the failing case before the fix, a passing regression test afterward, and the observation that ruled out an alternative hypothesis.

## Related topics

[Take-home assignments](/practice-and-job-search/interview-practice-and-calibration/take-homes/) · [Allowed tools and AI policies](/practice-and-job-search/interview-practice-and-calibration/allowed-tool-policies/) · [Error logs and targeted repair](/practice-and-job-search/interview-practice-and-calibration/error-logs/)

[Back to Interview practice and calibration](/practice-and-job-search/interview-practice-and-calibration/)

_Resources reviewed: December 12, 2026._
