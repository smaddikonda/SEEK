---
title: "File descriptors, filesystems, and durable I/O"
description: "Reason about open handles, filesystem metadata, and when writes become durable."
sidebar:
  order: 19
---

## What it is

A file descriptor is a per-process handle to an open file, pipe, socket, or related resource. A filesystem maps paths and metadata to underlying storage; on Unix-like systems, multiple directory entries or descriptors may refer to the same underlying file data. Closing a handle does not necessarily delete a file.

Buffering separates write acceptance from persistence. Durability across crashes depends on filesystem behavior, flush operations, device guarantees, and application ordering. A successful write is not necessarily a durable transaction.

## Why it matters

Reason about open handles, filesystem metadata, and when writes become durable.

## What to know

- [ ] File descriptors, open-file descriptions, offsets, and resource limits
- [ ] Paths, inodes or equivalent metadata, hard links and symlinks
- [ ] Buffers, partial reads/writes, EOF, and close
- [ ] Filesystem page cache, fsync and crash consistency
- [ ] Descriptor leaks, deleted-but-open files, diagnostics and cleanup

## Depth and priority

**Depth:** Apply. **Priority:** Core for this track. **Prerequisites:** Kernel and system calls; basic files.

## Learn

Start with the highlighted pick, then use the other resources to close specific gaps in **What to know**. You do not need to finish them all.

- **Start with this · Read · book chapter:** [OSTEP: Files and Directories](https://pages.cs.wisc.edu/~remzi/OSTEP/file-intro.pdf) — Read descriptors, open/read/write, shared references, and fsync.
- **Watch · YouTube:** [OS5: File Descriptors, File Descriptor Table](https://www.youtube.com/watch?v=crd2hgzBVTo) — Trace descriptor references and open-file tables.
- **Watch · YouTube:** [MIT 6.S081: File System Performance and Fast Crash Recovery](https://www.youtube.com/watch?v=8NCvK6p9xd4) — Select the filesystem buffering and crash-recovery discussion.
- **Read · book chapter:** [OSTEP: File System Implementation](https://pages.cs.wisc.edu/~remzi/OSTEP/file-implementation.pdf) — Follow inodes, data blocks, and path lookup.
- **Read · book chapter:** [OSTEP: Crash Consistency: FSCK and Journaling](https://pages.cs.wisc.edu/~remzi/OSTEP/file-journaling.pdf) — Trace a crash between metadata writes and journal recovery.
- **Read · focused reference:** [Linux manual: open(2)](https://man7.org/linux/man-pages/man2/open.2.html) — Inspect descriptor return, flags, and error semantics.
- **Read · focused reference:** [Linux manual: read(2)](https://man7.org/linux/man-pages/man2/read.2.html) — Read partial returns, EOF, and interrupted operations.
- **Read · focused reference:** [Linux manual: fsync(2)](https://man7.org/linux/man-pages/man2/fsync.2.html) — Compare stored bytes and durability of metadata; read directory caveats.
- **Read · focused reference:** [Linux manual: proc_pid_fdinfo(5)](https://man7.org/linux/man-pages/man5/proc_pid_fdinfo.5.html) — Inspect descriptor metadata on a local process you own.

## Practice

- Open a temporary local file twice; compare handles and offsets, then observe the behavior of closing and renaming it.
- Sketch how to publish a complete new file using a temporary file and an atomic rename; identify the extra durability assumptions.

## Readiness check

Distinguish a path from an already-open descriptor and explain why an application may report success before data survives a crash.

## Related topics

- [Kernel, user space, and system calls](/technical-foundations/cs-and-runtime-fundamentals/kernel-and-system-calls/)
- [Synchronous and asynchronous I/O](/technical-foundations/cs-and-runtime-fundamentals/synchronous-and-asynchronous-io/)
- [Pipes, redirection, and text-processing utilities](/technical-foundations/developer-tooling-and-workflow/streams-and-text-processing/)

[Back to Computer science and runtime fundamentals](/technical-foundations/cs-and-runtime-fundamentals/)
