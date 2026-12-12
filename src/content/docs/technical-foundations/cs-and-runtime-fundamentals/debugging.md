---
title: "Debugging"
description: "A field guide to debugging."
sidebar:
  order: 15
---

## Definition

Debugging is the process of identifying why observed behavior differs from expected behavior. It combines reproduction, hypotheses, targeted observations, and experiments that distinguish competing explanations.

A debugger can inspect execution state using breakpoints, stepping, variable inspection, and stack traces. Logs, dumps, traces, and reduced test cases complement interactive inspection when a failure is intermittent or cannot be reproduced locally.

Observation can change timing, especially in concurrent programs. A successful run after adding a log or breakpoint is evidence about the experiment, not proof that the defect is fixed. A strong diagnosis connects the triggering conditions to a mechanism, explains the symptoms, and produces a regression check that fails before the correction.

## Why it matters

Resolving unfamiliar failures systematically and communicating the limits of a diagnosis.

## What to know

- [ ] Expected versus actual behavior; minimal reproductions
- [ ] Hypotheses and experiments that can disprove them
- [ ] Breakpoints, conditional breakpoints, stepping, and stack inspection
- [ ] Thread dumps, crash dumps, and asynchronous stacks
- [ ] Timing-sensitive bugs and observer effects
- [ ] Regression tests; sensitive data and controlled debugger access

## Depth and priority

**Depth:** Implement. **Priority:** Core for this track. **Prerequisites:** Language fluency; processes and threads.

Explain the general model first; implementation details depend on the language, runtime, and operating system. Specialist internals are optional unless relevant to your work.

## Learn

Start with the shortest explanation that addresses your gap. The videos and readings offer complementary routes; advanced talks and full API references are optional after the introductory examples. Java, Node.js, Go, and Linux illustrate particular implementations.

- **Watch · YouTube:** [Greg Law: Give me 15 minutes & I’ll change your view of GDB](https://www.youtube.com/watch?v=PorfLSr3DDI) — Try source layout, inspection, and reverse-debugging demonstrations on a small local program.
- **Watch · YouTube:** [MIT Missing Semester: Debugging and Profiling](https://www.youtube.com/watch?v=l812pUnKxME) — Choose debugging or profiling sections for your current gap, then attempt the corresponding exercise.
- **Explore · university tutorial:** [MIT Missing Semester: Debugging and Profiling — notes](https://missing.csail.mit.edu/2020/debugging-profiling/) — Choose one debugger, CPU profiler, or memory exercise; explanations include practical commands.
- **Read · guide:** [Python: pdb debugger](https://docs.python.org/3/library/pdb.html) — Use the introductory session to practice breakpoints, stepping, stack navigation, and variable inspection.
- **Read · guide:** [Stack Overflow: How to create a Minimal, Reproducible Example](https://stackoverflow.com/help/minimal-reproducible-example) — Reduce a failure while keeping the triggering condition; this is a debugging exercise as well as a reporting guide.
- **Read · guide:** [Clang: AddressSanitizer](https://clang.llvm.org/docs/AddressSanitizer.html) — Run the small use-after-free example and read the first error report; requires a local C/C++ toolchain.
- **Read · guide:** [Clang: ThreadSanitizer](https://clang.llvm.org/docs/ThreadSanitizer.html) — Run the short data-race example and understand overhead and coverage limits; timing-sensitive bugs may change under instrumentation.
- **Further reading:** [Node.js: Debugging](https://nodejs.org/learn/getting-started/debugging) — Inspector-based debugging and access considerations. <a class="resource-details" href="/start-here/resource-catalog/#node-debug" aria-label="Resource details for Node.js: Debugging">Resource details</a>
- **Further reading:** [GDB: A Sample Session](https://sourceware.org/gdb/current/onlinedocs/gdb.html/Sample-Session.html) — Following a failure using breakpoints and inspection. <a class="resource-details" href="/start-here/resource-catalog/#gdb-session" aria-label="Resource details for GDB: A Sample Session">Resource details</a>

## Practice

- Choose a failing local program. Write two plausible causes, select observations to distinguish them, and use a debugger or targeted logs. Produce a minimal reproduction and regression check.
- Investigate an intermittent failure that disappears under a breakpoint; choose less intrusive evidence to narrow the cause.
- Use a thread dump or asynchronous stack trace to distinguish waiting from active computation before changing code.

## Readiness check

Explain the causal mechanism, rejected hypotheses, and why the fix addresses the trigger. Distinguish local evidence from conclusions about production behavior.

## Related topics

[Deadlocks](/technical-foundations/cs-and-runtime-fundamentals/deadlocks/) · [Profiling](/technical-foundations/cs-and-runtime-fundamentals/profiling/) · [Compilation and runtime behavior](/technical-foundations/cs-and-runtime-fundamentals/compilation-and-runtime-behavior/)

[Back to Computer science and runtime fundamentals](/technical-foundations/cs-and-runtime-fundamentals/)

_Resources reviewed: December 12, 2026._

