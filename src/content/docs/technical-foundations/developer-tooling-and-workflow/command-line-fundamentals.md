---
title: "Linux and command-line fundamentals"
description: "Navigate files, inspect processes, and execute commands deliberately."
sidebar:
  order: 7
---

## What it is

A shell accepts commands and starts programs with arguments, a working directory, environment variables, and streams. Unix-like systems expose common interfaces for files and processes. Learn to inspect what a command will operate on before changing it, particularly with expansion, recursion, or permissions.

Commands and flags vary between Linux, macOS, and other environments; the underlying ideas are transferable. Use a disposable directory for exercises.

## Why it matters

Navigate files, inspect processes, and execute commands deliberately.

## What to know

- [ ] Absolute and relative paths; home, working directory, symlinks
- [ ] Commands, arguments, PATH, quoting, globbing, and man pages
- [ ] File ownership, read/write/execute permissions, and least privilege
- [ ] Inspecting processes, signals, exit status, and command history
- [ ] Safe file operations and differences between shells/platforms

## Depth and priority

**Depth:** Implement. **Priority:** Core for this track. **Prerequisites:** Basic file and directory concepts.

## Learn

Start with the highlighted pick, then use the other resources to close specific gaps in **What to know**. You do not need to finish them all.

- **Start with this · Read · guide:** [MIT Missing Semester: The Shell](https://missing.csail.mit.edu/2020/course-shell/) — Work through paths, command discovery, permissions, and streams.
- **Watch · YouTube:** [MIT Missing Semester: Course Overview + The Shell](https://www.youtube.com/watch?v=Z56Jmr9Z34Q) — Focus on command invocation, paths, streams, and shell basics.
- **Watch · YouTube:** [MIT Missing Semester: Shell Tools and Scripting](https://www.youtube.com/watch?v=kgII-YWo3Zw) — Select quoting, exit status, control flow, and file-search examples.
- **Read · guide:** [MIT Missing Semester: Shell Tools and Scripting](https://missing.csail.mit.edu/2020/shell-tools/) — Practice flags, quoting, control flow, search, and command composition.
- **Read · guide:** [MIT Missing Semester: Command-line Environment (2020)](https://missing.csail.mit.edu/2020/command-line/) — Focus on terminal jobs, dotfiles, and remote sessions.
- **Read · focused reference:** [GNU Coreutils: File permissions](https://www.gnu.org/software/coreutils/manual/html_node/File-permissions.html) — Read ownership and read/write/execute modes.
- **Read · focused reference:** [GNU Coreutils: pwd invocation](https://www.gnu.org/software/coreutils/manual/html_node/pwd-invocation.html) — Distinguish logical and physical working directories.
- **Read · focused reference:** [GNU Bash manual: Shell Expansions](https://www.gnu.org/software/bash/manual/html_node/Shell-Expansions.html) — Review expansion order, globbing and quoting interactions.

## Practice

- Create a temporary directory, inspect files and permissions, and use a symlink; compare logical and physical paths.
- Run a harmless command with spaces in an argument, observe exit status, and explain how PATH selects an executable.

## Readiness check

Navigate an unfamiliar project and run its documented setup command while explaining paths, quoting, permissions, and failures.

## Related topics

- [Pipes, redirection, and text-processing utilities](/technical-foundations/developer-tooling-and-workflow/streams-and-text-processing/)
- [Shell scripting and automation](/technical-foundations/developer-tooling-and-workflow/shell-scripting/)
- [Environment variables and application configuration](/technical-foundations/developer-tooling-and-workflow/environment-configuration/)

[Back to Developer tooling and engineering workflow](/technical-foundations/developer-tooling-and-workflow/)
