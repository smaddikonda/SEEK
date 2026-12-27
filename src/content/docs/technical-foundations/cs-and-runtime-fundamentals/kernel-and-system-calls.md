---
title: "Kernel, user space, and system calls"
description: "Understand privileged OS services and the boundary crossed when applications request them."
sidebar:
  order: 18
---

## What it is

Applications normally execute in user mode with restricted privileges. The kernel manages resources and enforces protection boundaries; system calls request services such as file I/O, process creation, memory mapping, and networking. A library function may invoke a system call, several, or none at all.

Interrupts and exceptions transfer control differently from ordinary function calls. A syscall can block or fail and may not entail a context switch to another process. The specific implementation differs across operating systems.

## Why it matters

Understand privileged OS services and the boundary crossed when applications request them.

## What to know

- [ ] User mode, kernel mode, and protection boundaries
- [ ] System calls, library APIs, traps, interrupts and exceptions
- [ ] Blocking I/O, return values, errors and cancellation
- [ ] File, process, networking and memory syscall families
- [ ] Tracing system calls on programs you own; evidence limitations

## Depth and priority

**Depth:** Apply. **Priority:** Core for this track. **Prerequisites:** Processes and threads; CPU architecture.

## Learn

Start with the highlighted pick, then use the other resources to close specific gaps in **What to know**. You do not need to finish them all.

- **Start with this · Read · book chapter:** [OSTEP: Limited Direct Execution](https://pages.cs.wisc.edu/~remzi/OSTEP/cpu-mechanisms.pdf) — Read user/kernel mode, traps, timer interrupts, and control transfer.
- **Watch · YouTube:** [MIT 6.S081: OS Organization and System Calls](https://www.youtube.com/watch?v=bKfeeIRWrbQ) — Select syscall and user/kernel transitions in the teaching operating system.
- **Watch · YouTube:** [Operating System Features, System Calls and the Kernel](https://www.youtube.com/watch?v=Bkxs6KvsUrA) — Follow the OS protected-service boundary.
- **Read · book chapter:** [OSTEP: Process API](https://pages.cs.wisc.edu/~remzi/OSTEP/cpu-api.pdf) — Follow fork, exec, wait, and the role of OS calls.
- **Read · focused reference:** [Linux manual: syscalls(2)](https://man7.org/linux/man-pages/man2/syscalls.2.html) — Read the list of system-call families to distinguish API libraries from kernel services.
- **Read · focused reference:** [Linux manual: open(2)](https://man7.org/linux/man-pages/man2/open.2.html) — Inspect descriptor return, flags, and error semantics.
- **Read · focused reference:** [Linux manual: read(2)](https://man7.org/linux/man-pages/man2/read.2.html) — Read partial returns, EOF, and interrupted operations.
- **Read · guide:** [Linux manual: strace(1)](https://man7.org/linux/man-pages/man1/strace.1.html) — Trace a small owned program's file and process system calls.

## Practice

- Trace file reads performed by a harmless local program and identify library calls versus observed syscalls.
- Explain why a failed file open and a context switch are different events; map each to OS responsibilities.

## Readiness check

Trace one application operation from library code to the kernel and back, including how permission or resource errors are reported.

## Related topics

- [Processes and threads](/technical-foundations/cs-and-runtime-fundamentals/processes-and-threads/)
- [File descriptors, filesystems, and durable I/O](/technical-foundations/cs-and-runtime-fundamentals/file-descriptors-and-filesystems/)
- [Synchronous and asynchronous I/O](/technical-foundations/cs-and-runtime-fundamentals/synchronous-and-asynchronous-io/)

[Back to Computer science and runtime fundamentals](/technical-foundations/cs-and-runtime-fundamentals/)
