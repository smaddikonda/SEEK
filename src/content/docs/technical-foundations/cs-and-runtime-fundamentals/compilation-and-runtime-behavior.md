---
title: "Compilation and runtime behavior"
description: "A field guide to compilation and runtime behavior."
sidebar:
  order: 12
---

## Definition

Compilation translates a program into another representation, such as bytecode or machine code. Interpretation executes a representation through a runtime. Ahead-of-time and just-in-time compilation place translation at different points in a program’s lifecycle, and systems can combine these approaches.

A runtime also supports activities such as loading code, allocating memory, handling exceptions, and scheduling work. Optimizing runtimes can use observed execution behavior to specialize hot code; if assumptions stop holding, they may fall back to less specialized execution.

Startup, warm-up, and steady-state performance can therefore differ. Measurements depend on code paths, inputs, runtime version, and optimization state. A benchmark should preserve useful work and representative inputs rather than accidentally measuring eliminated calculations or only startup overhead.

## Why it matters

Interpreting cold starts, warm-up, benchmark results, and runtime-dependent performance.

## What to know

- [ ] Source, bytecode, intermediate representations, and machine code
- [ ] AOT compilation, interpretation, and JIT compilation
- [ ] Loading, initialization, warm-up, and steady state
- [ ] Inlining, specialization, allocation elimination, and deoptimization
- [ ] Benchmark pitfalls: dead-code elimination, constant inputs, and startup bias

## Depth and priority

**Depth:** Explain. **Priority:** Core for this track. **Prerequisites:** Program execution; stack and heap.

Explain the general model first; implementation details depend on the language, runtime, and operating system. Specialist internals are optional unless relevant to your work.

## Learn

- **Primary:** [Dev.java: The Core JDK Tools](https://dev.java/learn/jvm/core-tools/) — Compilation and execution tools, including javac and javap. See [resource details](/start-here/resource-catalog/#jdk-tools) for format, prerequisites, and suggested time.
- **Complementary:** [V8: TurboFan](https://v8.dev/docs/turbofan) — A concrete optimizing compiler and further design material. See [resource details](/start-here/resource-catalog/#turbofan) for format, prerequisites, and suggested time.

## Practice

Time a repeated operation across startup and later iterations. Keep inputs and output validation explicit. Explain which observations suggest warm-up and which could instead be caching or external effects.

## Readiness check

Describe the execution pipeline of one runtime you use. Explain why one microbenchmark is insufficient evidence for a production optimization.

## Related topics

[Garbage collection](/technical-foundations/cs-and-runtime-fundamentals/garbage-collection/) · [Profiling](/technical-foundations/cs-and-runtime-fundamentals/profiling/) · [Memory visibility](/technical-foundations/cs-and-runtime-fundamentals/memory-visibility/)

[Back to track 05](/technical-foundations/cs-and-runtime-fundamentals/)

_Resources reviewed: December 12, 2026._
