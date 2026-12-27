---
title: "Fuzz testing"
description: "Generated malformed and unexpected inputs exercise robustness beyond normal use."
sidebar:
  order: 7
---

## What it is

Fuzzing repeatedly supplies generated or mutated inputs to an owned target, looking for crashes, resource misuse, timeouts or violated properties. Coverage-guided fuzzers retain inputs that expose new execution paths; sanitizers can detect failures without a visible crash. A corpus and reproducible minimal failing input are central to triage. Fuzz success is not a security guarantee.

## Why it matters

Generated malformed and unexpected inputs exercise robustness beyond normal use.

## What to know

- [ ] Black-box versus coverage-guided fuzzing
- [ ] Harness, seed corpus, input format and execution budget
- [ ] Crash, timeout, sanitizers and invariant oracles
- [ ] Minimization, deduplication, reproducibility and regression corpus
- [ ] Isolation, resource limits and explicitly authorized targets

## Depth and priority

**Depth:** Implement. **Priority:** Role-dependent. **Prerequisites:** Input validation and deterministic testing.

## Learn

Start with the highlighted pick, then use the other resources to close specific gaps in **What to know**. You do not need to finish them all.

- **Start with this · Read · guide:** [LLVM: libFuzzer](https://llvm.org/docs/LibFuzzer.html) — Focus on target, corpus and coverage feedback.
- **Read · article or guide:** [Google: libFuzzer tutorial](https://github.com/google/fuzzing/blob/master/tutorial/libFuzzerTutorial.md) — Try an owned toy target.
- **Read · article or guide:** [OSS-Fuzz: Getting started](https://google.github.io/oss-fuzz/getting-started/new-project-guide/) — Review harness and continuous fuzzing expectations.
- **Read · article or guide:** [Go: Fuzzing tutorial](https://go.dev/doc/tutorial/fuzz) — See seeds, failures and regression replay.
- **Read · article or guide:** [Google FuzzTest: Quickstart](https://github.com/google/fuzztest/blob/main/doc/quickstart-cmake.md) — Connect properties with generated inputs.
- **Read · article or guide:** [Hypothesis: Quickstart](https://hypothesis.readthedocs.io/en/latest/quickstart.html) — Follow generation and failure reproduction.
- **Watch · YouTube:** [GitLab: Finding bugs with coverage-guided fuzzing](https://www.youtube.com/watch?v=4ROYvNfRZVU) — Follow corpus feedback.
- **Watch · YouTube:** [GitLab: Coverage-guided fuzzing](https://www.youtube.com/watch?v=bbIenVVcjW0) — Review target and coverage.

## Practice

- Build a local toy parser harness with valid and malformed seed inputs.
- Introduce a controlled parsing defect and retain a minimized reproducer.
- Set resource limits and categorize failures without conflating expected rejection with defects.

## Readiness check

Show a bounded fuzz run on an owned target and turn a minimized failure into a regression check.

## Related topics

- [Property-based testing](/designing-and-operating-systems/software-testing-and-quality-engineering/property-based-testing/)
- [Deterministic testing](/designing-and-operating-systems/delivery-testing-and-platform/deterministic-testing/)
- [Input validation](/designing-and-operating-systems/security-privacy-and-trust/input-validation/)

[Back to Software testing and quality engineering](/designing-and-operating-systems/software-testing-and-quality-engineering/)
